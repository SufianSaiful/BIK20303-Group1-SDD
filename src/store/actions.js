// Every function below maps to a row of SDD Table 4.2.2 and the pseudocode in section 5.0.
// Messages are the exact strings used in the pseudocode.
import { getState, mutate, replaceState } from './store.js';
import { buildSeed } from './seed.js';
import { canMove, RIDER_TASK } from '../lib/stateMachine.js';
import { haversine } from '../lib/geo.js';
import { isEmail, monthKey, monthLabel } from '../lib/format.js';
import { DELIVERY_FEE, round2 } from '../lib/pricing.js';

const ok = (message, extra = {}) => ({ ok: true, message, ...extra });
const fail = (message, extra = {}) => ({ ok: false, message, ...extra });
const uid = (p) => p + '-' + Math.random().toString(36).slice(2, 8);
const TOKEN_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const makeToken = () => Array.from({ length: 6 }, () => TOKEN_CHARS[Math.floor(Math.random() * TOKEN_CHARS.length)]).join('');
const normToken = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

function notify(d, toUserId, text, orderId) {
  d.notifications.push({ id: uid('n'), toUserId, text, orderId, at: Date.now() });
  if (d.notifications.length > 150) d.notifications.splice(0, d.notifications.length - 150);
}
function move(d, order, to) {
  if (!canMove(order.status, to)) return false;
  order.status = to;
  order.history.push({ status: to, at: Date.now() });
  return true;
}
const riderBusy = (d, id) => d.orders.some((o) => o.riderId === id && RIDER_TASK.includes(o.status));

/* ───────── F1 Register Account ───────── */
export function registerAccount({ name, email, password }) {
  name = (name || '').trim();
  email = (email || '').trim().toLowerCase();
  if (!name || !email || !password) return fail('Please complete all required fields');
  if (!isEmail(email)) return fail('Please enter a valid email address');
  if (password.length < 6) return fail('Password must be at least 6 characters');
  if (getState().users.some((u) => u.email === email)) return fail('Email already exists');
  mutate((d) => {
    d.users.push({ id: uid('u'), role: 'customer', name, email, password, phone: '', address: '', lat: 3.139, lng: 101.6869 });
  });
  return ok('Account registered successfully');
}

/* ───────── F2 Log In ───────── */
export function logIn(email, password) {
  const e = (email || '').trim().toLowerCase();
  const user = getState().users.find((u) => u.email === e && u.password === password);
  if (!e || !password || !user) return fail('Invalid login details');
  return ok('Logged in', { user });
}

/* ───────── F3 Manage Profile ───────── */
export function manageProfile(userId, { name, phone, address }) {
  const user = getState().users.find((u) => u.id === userId);
  const nameOk = (name || '').trim().length > 1;
  const phoneOk = !phone || /^[0-9+\-\s]{9,15}$/.test(phone.trim());
  const addrOk = user && user.role !== 'customer' ? true : (address || '').trim().length > 5;
  if (!user || !nameOk || !phoneOk || !addrOk) return fail('Invalid profile information');
  mutate((d) => {
    const u = d.users.find((x) => x.id === userId);
    u.name = name.trim(); u.phone = (phone || '').trim(); if (u.role === 'customer') u.address = address.trim();
  });
  return ok('Profile updated successfully');
}

/* ───────── F5 Place Order ───────── */
export function placeOrder({ customerId, vendorId, cartItems, deliveryAddress, note }) {
  const d0 = getState();
  const customer = d0.users.find((u) => u.id === customerId);
  if (!customer) return fail('Please log in first');
  if (!cartItems || !cartItems.length) return fail('Your cart is empty');
  const unavailable = [];
  const items = [];
  for (const { menuId, qty } of cartItems) {
    const m = d0.menu.find((x) => x.id === menuId && x.vendorId === vendorId);
    if (!m || !m.available) unavailable.push(m ? m.name : menuId);
    else items.push({ menuId, name: m.name, qty, price: m.price });
  }
  if (unavailable.length) return fail('Some food items are unavailable', { unavailable });
  if (!(deliveryAddress || '').trim()) return fail('Please enter a delivery address');
  const subtotal = round2(items.reduce((s, i) => s + i.qty * i.price, 0));
  return mutate((d) => {
    const maxNum = Math.max(100, ...d.orders.map((o) => parseInt(o.id.replace('KG-', ''), 10) || 0));
    const id = 'KG-' + (maxNum + 1);
    d.orders.push({
      id, customerId, vendorId, items, note: (note || '').trim(), address: deliveryAddress.trim(),
      dest: { lat: customer.lat || 3.139, lng: customer.lng || 101.6869 },
      subtotal, fee: DELIVERY_FEE, total: round2(subtotal + DELIVERY_FEE),
      status: 'PENDING_PAYMENT', paymentMethod: null, paymentStatus: 'Pending', paymentId: null, qrToken: null,
      riderId: null, awaitingRider: false, createdAt: Date.now(), paidAt: null, completedAt: null, outAt: null,
      history: [{ status: 'PENDING_PAYMENT', at: Date.now() }],
    });
    return ok('Order saved', { orderId: id });
  });
}

/* ───────── F7 Select Payment Method ───────── */
export const PAYMENT_METHODS = [
  ['ewallet', 'eWallet', "Touch 'n Go, GrabPay, Boost"],
  ['banking', 'Online banking', 'FPX - Maybank2u, CIMB Clicks, Public Bank'],
  ['card', 'Credit / debit card', 'Visa, Mastercard'],
];
export function selectPaymentMethod(method) {
  if (!PAYMENT_METHODS.some(([k]) => k === method)) return fail('Please select a valid payment method');
  return ok('Payment method selected');
}

/* ───────── F8 Process Payment ───────── */
export function processPayment(orderId, paymentMethod, paymentAmount) {
  return mutate((d) => {
    const o = d.orders.find((x) => x.id === orderId);
    if (!o || o.status !== 'PENDING_PAYMENT') return fail('Order not found');
    if (Math.abs(paymentAmount - o.total) > 0.001) return fail('Payment failed. Please try again');
    if (d.settings.failNextPayment) {
      d.settings.failNextPayment = false;
      o.paymentStatus = 'Failed';
      return fail('Payment failed. Please try again');
    }
    o.paymentMethod = paymentMethod;
    o.paymentStatus = 'Successful';
    o.paymentId = 'PAY-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    o.paidAt = Date.now();
    o.qrToken = makeToken(); // statechart: GeneratingQR after PaymentVerified
    move(d, o, 'PAID');
    const vendor = d.vendors.find((v) => v.id === o.vendorId);
    notify(d, vendor.userId, `New paid order ${o.id} · RM ${o.total.toFixed(2)}`, o.id);
    return ok('Payment successful', { paymentId: o.paymentId });
  });
}

/* ───────── F9 Generate Payment Receipt ───────── */
export function generateReceipt(orderId, paymentId) {
  const d = getState();
  const o = d.orders.find((x) => x.id === orderId);
  if (!o || o.paymentStatus !== 'Successful' || (paymentId && o.paymentId !== paymentId)) return fail('Receipt cannot be generated');
  const vendor = d.vendors.find((v) => v.id === o.vendorId);
  return ok('Receipt generated', { receipt: { no: 'RC-' + o.id.slice(3) + '-' + o.paymentId.slice(-4), order: o, vendor } });
}

/* ───────── F10 Receive Customer Order ───────── */
export function receiveOrder(orderId, accept) {
  return mutate((d) => {
    const o = d.orders.find((x) => x.id === orderId);
    if (!o) return fail('Order not found');
    if (o.paymentStatus !== 'Successful') return fail('Payment has not been confirmed');
    if (accept) {
      if (!move(d, o, 'RECEIVED')) return fail('Order is not waiting for confirmation');
      notify(d, o.customerId, `The vendor accepted order ${o.id}.`, o.id);
      return ok('Order Accepted');
    }
    if (!move(d, o, 'REJECTED')) return fail('Order is not waiting for confirmation');
    o.refundDue = true;
    notify(d, o.customerId, `The vendor could not accept order ${o.id}. A refund will be arranged.`, o.id);
    return ok('Order rejected. Customer notified');
  });
}

/* ───────── F11 Update Preparation Status ───────── */
export function updatePreparationStatus(orderId, preparationStatus) {
  return mutate((d) => {
    const o = d.orders.find((x) => x.id === orderId);
    if (!o) return fail('Order not found');
    if (preparationStatus === 'Preparing') {
      if (!move(d, o, 'PREPARING')) return fail('Order cannot be moved to Preparing');
      notify(d, o.customerId, `Your order ${o.id} is being prepared.`, o.id);
      return ok('Preparation status updated');
    }
    if (preparationStatus === 'Ready') {
      if (!move(d, o, 'READY_FOR_DELIVERY')) return fail('Order cannot be marked ready');
      notify(d, o.customerId, `Your order ${o.id} is ready and waiting for a rider.`, o.id);
      const r = assignInto(d, o); // F13 is triggered automatically
      return ok('Preparation status updated', { assignment: r });
    }
    return fail('Order cannot be moved to that status');
  });
}

/* ───────── F12 Manage Menu and Availability ───────── */
export function manageMenu({ vendorId, item }) {
  const d0 = getState();
  if (!d0.vendors.some((v) => v.id === vendorId)) return fail('Access denied');
  const price = Number(item.price);
  if (!(item.name || '').trim() || !(price > 0 && price <= 500) || !['Sets', 'Lauk', 'Sayur', 'Extras'].includes(item.category)) {
    return fail('Please enter a name, a category and a price above RM 0');
  }
  return mutate((d) => {
    const existing = item.id && d.menu.find((m) => m.id === item.id && m.vendorId === vendorId);
    if (existing) {
      Object.assign(existing, { name: item.name.trim(), category: item.category, price: round2(price), desc: (item.desc || '').trim(), available: !!item.available });
      return ok('Menu updated successfully');
    }
    d.menu.push({ id: uid('m'), vendorId, name: item.name.trim(), category: item.category, price: round2(price), desc: (item.desc || '').trim(), available: item.available !== false });
    return ok('New menu item added');
  });
}
export function setItemAvailability(menuId, available) {
  mutate((d) => { const m = d.menu.find((x) => x.id === menuId); if (m) m.available = available; });
  return ok('Menu updated successfully');
}

/* ───────── F13 Assign Delivery Task Automatically ───────── */
function assignInto(d, order) {
  if (order.status !== 'READY_FOR_DELIVERY') return fail('Order is not ready for delivery');
  const vendor = d.vendors.find((v) => v.id === order.vendorId);
  const free = d.riders.filter((r) => r.online && !riderBusy(d, r.userId));
  if (!free.length) {
    order.awaitingRider = true;
    return fail('No available rider at the moment');
  }
  free.sort((a, b) => haversine(a, vendor) - haversine(b, vendor)); // nearest to the vendor wins
  const rider = free[0];
  const riderUser = d.users.find((u) => u.id === rider.userId);
  order.riderId = rider.userId;
  order.awaitingRider = false;
  move(d, order, 'ASSIGNED');
  notify(d, rider.userId, `New delivery task ${order.id}: ${vendor.name} → ${order.address.split(',')[0]}`, order.id);
  notify(d, order.customerId, `${riderUser.name} will deliver your order ${order.id}.`, order.id);
  notify(d, vendor.userId, `${riderUser.name} was assigned to ${order.id}.`, order.id);
  return ok('Delivery task assigned', { riderName: riderUser.name });
}
export function assignDeliveryTask(orderId) {
  return mutate((d) => {
    const o = d.orders.find((x) => x.id === orderId);
    if (!o) return fail('Order not found');
    return assignInto(d, o);
  });
}

/* Rider availability toggle (Table 6.3.3) - also retries orders that were waiting for a rider */
export function setRiderAvailability(riderId, online) {
  return mutate((d) => {
    const r = d.riders.find((x) => x.userId === riderId);
    if (!r) return fail('Rider not found');
    if (!online && riderBusy(d, riderId)) return fail('Finish your current delivery before going offline');
    r.online = online;
    if (online) {
      d.orders.filter((o) => o.status === 'READY_FOR_DELIVERY' && o.awaitingRider).sort((a, b) => a.createdAt - b.createdAt)
        .forEach((o) => assignInto(d, o));
    }
    return ok(online ? 'You are online' : 'You are offline');
  });
}

/* ───────── F14 Update Delivery Status ───────── */
export function updateDeliveryStatus(orderId, riderId, deliveryStatus) {
  return mutate((d) => {
    const o = d.orders.find((x) => x.id === orderId);
    if (!o || o.riderId !== riderId) return fail('Access denied');
    if (deliveryStatus === 'OUT_FOR_DELIVERY') {
      if (!move(d, o, 'OUT_FOR_DELIVERY')) return fail('Task cannot be started');
      o.outAt = Date.now();
      notify(d, o.customerId, `Your order ${o.id} is out for delivery.`, o.id);
    } else if (deliveryStatus === 'ARRIVED') {
      if (!move(d, o, 'ARRIVED')) return fail('Task is not out for delivery');
      notify(d, o.customerId, `Your rider has arrived. Show the QR code for order ${o.id}.`, o.id);
    } else return fail('Unknown delivery status');
    return ok('Delivery status updated');
  });
}

/* ───────── F18 Verify Delivery (QR code) ───────── */
export function verifyDelivery(orderId, riderId, qrCode) {
  return mutate((d) => {
    const o = d.orders.find((x) => x.id === orderId);
    if (!o || o.riderId !== riderId) return fail('Access denied');
    if (o.status !== 'ARRIVED') return fail('Mark yourself as arrived before scanning');
    if (!normToken(qrCode) || normToken(qrCode) !== normToken(o.qrToken)) return fail('QR verification failed. Please retry.');
    move(d, o, 'COMPLETED');
    o.completedAt = Date.now();
    const r = d.riders.find((x) => x.userId === riderId);
    if (r) r.trips += 1;
    notify(d, o.customerId, `Delivery completed for ${o.id}. Enjoy your meal!`, o.id);
    return ok('Delivery Completed');
  });
}

/* ───────── F15 Submit Feedback / Rating ───────── */
export function submitFeedback({ customerId, orderId, rating, comments }) {
  const d0 = getState();
  const o = d0.orders.find((x) => x.id === orderId && x.customerId === customerId);
  if (!o || o.status !== 'COMPLETED') return fail('Feedback is available after order completion');
  if (!(Number.isInteger(rating) && rating >= 1 && rating <= 5)) return fail('Please select a valid rating');
  if (o.feedbackId) return fail('Feedback was already submitted for this order');
  return mutate((d) => {
    const order = d.orders.find((x) => x.id === orderId);
    const u = d.users.find((x) => x.id === customerId);
    const n = 1 + Math.max(0, ...d.feedback.map((f) => parseInt(f.id.replace('FB-', ''), 10) || 0));
    const id = 'FB-' + String(n).padStart(3, '0');
    d.feedback.push({ id, orderId, customerId, customerName: u.name, rating, comment: (comments || '').trim(), reply: '', createdAt: Date.now(), repliedAt: null });
    order.feedbackId = id;
    const admin = d.users.find((x) => x.role === 'admin');
    if (admin) notify(d, admin.id, `New ${rating}★ feedback from ${u.name} (${orderId}).`, orderId);
    return ok('Feedback submitted successfully');
  });
}

/* ───────── Admin: reply to feedback ───────── */
export function replyToFeedback(feedbackId, text) {
  if (!(text || '').trim()) return fail('Please write a reply before submitting');
  return mutate((d) => {
    const f = d.feedback.find((x) => x.id === feedbackId);
    if (!f) return fail('No feedback found');
    f.reply = text.trim();
    f.repliedAt = Date.now();
    notify(d, f.customerId, `The KandarGo team replied to your feedback on ${f.orderId}.`, f.orderId);
    return ok('Reply sent and feedback updated');
  });
}

/* ───────── F17 Generate Reports ───────── */
export function generateReports({ reportType, startDate, endDate }) {
  const s = new Date(startDate + 'T00:00:00').getTime();
  const e = new Date(endDate + 'T23:59:59').getTime();
  if (!startDate || !endDate || isNaN(s) || isNaN(e) || s > e) return fail('Invalid date range');
  const d = getState();
  const inRange = d.orders.filter((o) => o.createdAt >= s && o.createdAt <= e);
  const paid = inRange.filter((o) => o.paymentStatus === 'Successful' && o.status !== 'REJECTED');
  const done = paid.filter((o) => o.status === 'COMPLETED' && o.completedAt);
  const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
  const mm = {};
  paid.forEach((o) => { const k = monthKey(o.createdAt); (mm[k] = mm[k] || { orders: 0, revenue: 0 }); mm[k].orders++; mm[k].revenue = round2(mm[k].revenue + o.total); });
  const monthly = Object.keys(mm).sort().map((k) => ({ key: k, label: monthLabel(k), ...mm[k] }));
  const vendors = d.vendors.map((v) => {
    const mine = paid.filter((o) => o.vendorId === v.id);
    return { name: v.name, orders: mine.length, revenue: round2(mine.reduce((a, o) => a + o.total, 0)) };
  });
  const riderStats = d.riders.map((r) => {
    const mine = done.filter((o) => o.riderId === r.userId);
    return { name: d.users.find((u) => u.id === r.userId).name, deliveries: mine.length, avgMin: avg(mine.map((o) => (o.completedAt - o.paidAt) / 60000)) };
  });
  const fb = d.feedback.filter((f) => f.createdAt >= s && f.createdAt <= e);
  return ok('Report generated', {
    data: {
      reportType, startDate, endDate, generatedAt: Date.now(),
      totalRevenue: round2(paid.reduce((a, o) => a + o.total, 0)),
      orderCount: paid.length,
      activeOrders: paid.filter((o) => o.status !== 'COMPLETED').length,
      workers: { total: d.riders.length, online: d.riders.filter((r) => r.online).length },
      avgDeliveryMin: avg(done.map((o) => (o.completedAt - o.paidAt) / 60000)),
      monthly, vendors, riderStats,
      feedback: { count: fb.length, avg: avg(fb.map((f) => f.rating)), unreplied: fb.filter((f) => !f.reply).length },
    },
  });
}

/* ───────── Prototype helpers ───────── */
export function setFailNextPayment(v) { mutate((d) => { d.settings.failNextPayment = !!v; }); }
export function resetDemoData() { replaceState(buildSeed()); }
