import { DELIVERY_FEE, round2 } from '../lib/pricing.js';

const MIN = 60000, DAY = 86400000;
function rng(seed) { let s = seed; return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; }

const M = (vendorId, n, name, category, price, desc, available = true) =>
  ({ id: `m-${vendorId}-${n}`, vendorId, name, category, price, desc, available });

function buildMenu() {
  return [
    // Pelita
    M('pelita', 1, 'Nasi Kandar Ayam Bawang', 'Sets', 14, 'Rice, fried chicken in onion gravy, one vegetable'),
    M('pelita', 2, 'Nasi Kandar Daging Hitam', 'Sets', 17, 'Rice, black pepper beef, one vegetable'),
    M('pelita', 3, 'Nasi Briyani Ayam', 'Sets', 15, 'Briyani rice, tandoori chicken, dalca'),
    M('pelita', 4, 'Ayam Tandoori', 'Lauk', 8, 'Quarter chicken, charcoal grilled'),
    M('pelita', 5, 'Ikan Kari', 'Lauk', 8, 'Fish steak in mamak curry'),
    M('pelita', 6, 'Sotong Hitam', 'Lauk', 10, 'Squid in its ink, slow cooked'),
    M('pelita', 7, 'Kambing Kurma', 'Lauk', 13, 'Mutton in kurma gravy', false),
    M('pelita', 8, 'Dalca', 'Sayur', 3, 'Lentil and vegetable stew'),
    M('pelita', 9, 'Kari Campur', 'Sayur', 3, 'Mixed vegetable curry'),
    M('pelita', 10, 'Bendi Goreng', 'Sayur', 3.5, 'Okra stir fried with spices'),
    M('pelita', 11, 'Telur Masin', 'Extras', 2, 'Salted egg'),
    M('pelita', 12, 'Papadom', 'Extras', 1, 'Crisp lentil wafer'),
    M('pelita', 13, 'Acar', 'Extras', 1, 'Pickled vegetables'),
    // Line Clear
    M('lineclear', 1, 'Nasi Kandar Ayam Goreng', 'Sets', 13, 'Rice, fried chicken, kari dal'),
    M('lineclear', 2, 'Nasi Kandar Daging', 'Sets', 18, 'Rice, beef curry, vegetable'),
    M('lineclear', 3, 'Nasi Goreng Kampung', 'Sets', 11, 'Village style fried rice'),
    M('lineclear', 4, 'Ayam Goreng Berempah', 'Lauk', 7, 'Spiced fried chicken'),
    M('lineclear', 5, 'Udang Goreng', 'Lauk', 12, 'Fried prawns'),
    M('lineclear', 6, 'Sotong Goreng', 'Lauk', 9, 'Fried squid'),
    M('lineclear', 7, 'Ikan Selar', 'Lauk', 7, 'Fried scad'),
    M('lineclear', 8, 'Kari Dal', 'Sayur', 2.5, 'Lentil curry'),
    M('lineclear', 9, 'Sayur Campur', 'Sayur', 2.5, 'Mixed vegetables'),
    M('lineclear', 10, 'Peria Goreng', 'Sayur', 3, 'Fried bitter gourd'),
    M('lineclear', 11, 'Telur Separuh Masak', 'Extras', 1.5, 'Half boiled egg'),
    M('lineclear', 12, 'Papadom', 'Extras', 1, 'Crisp lentil wafer'),
    // Kassim Mustafa
    M('kassim', 1, 'Nasi Kandar Kambing Kurma', 'Sets', 19, 'Rice, mutton kurma, vegetable'),
    M('kassim', 2, 'Nasi Kandar Ayam Merah', 'Sets', 14, 'Rice, red chicken curry, vegetable'),
    M('kassim', 3, 'Ayam Merah', 'Lauk', 7, 'Red chilli chicken'),
    M('kassim', 4, 'Ikan Bawal', 'Lauk', 9, 'Pomfret in tamarind curry'),
    M('kassim', 5, 'Daging Kurma', 'Lauk', 13, 'Beef kurma'),
    M('kassim', 6, 'Kari Hijau', 'Sayur', 2.5, 'Green vegetable curry'),
    M('kassim', 7, 'Sayur Lodeh', 'Sayur', 3, 'Vegetables in coconut gravy'),
    M('kassim', 8, 'Sambal', 'Extras', 1, 'Extra sambal'),
    M('kassim', 9, 'Papadom', 'Extras', 1, 'Crisp lentil wafer'),
  ];
}

export function buildSeed(now = Date.now()) {
  const pw = 'pass1234';
  const users = [
    { id: 'u-ali', role: 'customer', name: 'Ali bin Abu', email: 'ali@kandargo.my', password: pw, phone: '012-3456789', address: 'No. 12, Jalan Melawati 3, Taman Melawati, 53100 Kuala Lumpur', lat: 3.2093, lng: 101.7514 },
    { id: 'u-nur', role: 'customer', name: 'Nurul Aina', email: 'nurul@kandargo.my', password: pw, phone: '013-9988776', address: '8, Jalan SS 15/4, Subang Jaya, 47500 Selangor', lat: 3.0733, lng: 101.5875 },
    { id: 'u-pelita', role: 'vendor', name: 'Pelita Kitchen', email: 'pelita@kandargo.my', password: pw, phone: '04-2615000' },
    { id: 'u-lineclear', role: 'vendor', name: 'Line Clear Kitchen', email: 'lineclear@kandargo.my', password: pw, phone: '04-2612000' },
    { id: 'u-kassim', role: 'vendor', name: 'Kassim Kitchen', email: 'kassim@kandargo.my', password: pw, phone: '04-2619000' },
    { id: 'u-zaki', role: 'rider', name: 'Ahmad Zaki', email: 'zaki@kandargo.my', password: pw, phone: '011-2233445' },
    { id: 'u-muthu', role: 'rider', name: 'Muthu Kumar', email: 'muthu@kandargo.my', password: pw, phone: '011-5566778' },
    { id: 'u-zul', role: 'rider', name: 'Zulkifli Hassan', email: 'zul@kandargo.my', password: pw, phone: '011-8899001' },
    { id: 'u-admin', role: 'admin', name: 'KandarGo Admin', email: 'admin@kandargo.my', password: pw, phone: '03-20001111' },
  ];
  const vendors = [
    { id: 'pelita', userId: 'u-pelita', name: 'Nasi Kandar Pelita', area: 'Jalan Masjid Kapitan Keling', city: 'George Town, Penang', lat: 5.4173, lng: 100.3376, rating: 4.6, reviews: 987, prep: '25–35 min', tag: 'North Indian style', blurb: 'Rich masala gravies and charcoal tandoori chicken.' },
    { id: 'lineclear', userId: 'u-lineclear', name: 'Nasi Kandar Line Clear', area: 'Penang Road', city: 'George Town, Penang', lat: 5.4194, lng: 100.3318, rating: 4.8, reviews: 1243, prep: '20–30 min', tag: 'Late-night legend', blurb: 'Famous for its banjir gravy poured over everything.' },
    { id: 'kassim', userId: 'u-kassim', name: 'Kassim Mustafa', area: 'Chulia Street', city: 'George Town, Penang', lat: 5.416, lng: 100.339, rating: 4.7, reviews: 2104, prep: '30–40 min', tag: 'Since the 1950s', blurb: 'Slow-cooked heritage curries with layered spice.' },
  ];
  const riders = [
    { userId: 'u-zaki', vehicle: 'Toyota Hilux', plate: 'VNE 4521', online: true, lat: 5.4164, lng: 100.3327, rating: 4.9, trips: 142 },
    { userId: 'u-muthu', vehicle: 'Isuzu D-Max', plate: 'PEN 5678', online: true, lat: 5.2945, lng: 100.2593, rating: 4.7, trips: 98 },
    { userId: 'u-zul', vehicle: 'Nissan Navara', plate: 'WA 9012', online: false, lat: 5.3991, lng: 100.3638, rating: 4.8, trips: 115 },
  ];
  const menu = buildMenu();
  const byId = Object.fromEntries(menu.map((m) => [m.id, m]));
  const cust = Object.fromEntries(users.map((u) => [u.id, u]));

  const lines = (pairs) => {
    const items = pairs.map(([id, q]) => ({ menuId: id, name: byId[id].name, qty: q, price: byId[id].price }));
    const subtotal = round2(items.reduce((s, i) => s + i.qty * i.price, 0));
    return { items, subtotal, fee: DELIVERY_FEE, total: round2(subtotal + DELIVERY_FEE) };
  };
  const mkOrder = (id, customerId, vendorId, pairs, createdAt, status, extra = {}) => {
    const u = cust[customerId];
    const paidAt = createdAt + 2 * MIN;
    return {
      id, customerId, vendorId, ...lines(pairs), note: '', address: u.address, dest: { lat: u.lat, lng: u.lng },
      status, paymentMethod: 'ewallet', paymentStatus: 'Successful', paymentId: 'PAY-' + id.slice(3) + '7',
      qrToken: 'K' + id.slice(3).padStart(2, '0') + 'X7M', riderId: null, awaitingRider: false,
      createdAt, paidAt, completedAt: null, outAt: null, history: [], ...extra,
    };
  };

  // ── historical, completed orders (feeds admin reports) ──
  const rnd = rng(2026);
  const N = 39;
  const times = Array.from({ length: N }, () => now - 3 * DAY - rnd() * 60 * DAY).sort((a, b) => a - b);
  const orders = [];
  const feedback = [];
  const fbIdx = [4, 9, 14, 20, 27, 33];
  const fbText = [
    ['Packaging kept the rice hot even after the long trip. Impressive.', 5, 'Thank you! We pack every interstate order in insulated boxes.'],
    ['Good taste, but the delivery arrived about 40 minutes later than the estimate.', 3, 'Sorry about the delay. We are adding more riders on the PLUS route.'],
    ['The sotong hitam was perfect. Rider was polite and called before arriving.', 5, 'Glad you enjoyed it, we will pass your compliment to our rider.'],
    ['Rice was slightly cold when it arrived. Gravy still tasted great.', 3, ''],
    ['Missing papadom that I paid for. Please check orders before dispatch.', 2, ''],
    ['Nasi Kandar arrived warm and the delivery can be considered quick for interstate delivery.', 5, ''],
  ];
  for (let i = 0; i < N; i++) {
    const vendor = vendors[Math.floor(rnd() * 3)];
    const vm = menu.filter((m) => m.vendorId === vendor.id && m.available);
    const sets = vm.filter((m) => m.category === 'Sets');
    const extras = vm.filter((m) => m.category === 'Extras');
    const pairs = [[sets[Math.floor(rnd() * sets.length)].id, 1 + Math.floor(rnd() * 2)]];
    if (rnd() < 0.6) pairs.push([extras[Math.floor(rnd() * extras.length)].id, 1]);
    const customerId = i === 33 || rnd() < 0.35 ? 'u-ali' : 'u-nur';
    const createdAt = times[i];
    const o = mkOrder(`KG-${61 + i}`, customerId, vendor.id, pairs, createdAt, 'COMPLETED');
    o.riderId = riders[Math.floor(rnd() * 3)].userId;
    o.completedAt = o.paidAt + (190 + rnd() * 80) * MIN;
    o.outAt = o.paidAt + 60 * MIN;
    o.history = [
      { status: 'PENDING_PAYMENT', at: createdAt }, { status: 'PAID', at: o.paidAt },
      { status: 'RECEIVED', at: o.paidAt + 4 * MIN }, { status: 'PREPARING', at: o.paidAt + 6 * MIN },
      { status: 'READY_FOR_DELIVERY', at: o.paidAt + 35 * MIN }, { status: 'ASSIGNED', at: o.paidAt + 36 * MIN },
      { status: 'OUT_FOR_DELIVERY', at: o.outAt }, { status: 'ARRIVED', at: o.completedAt - 5 * MIN },
      { status: 'COMPLETED', at: o.completedAt },
    ];
    const k = fbIdx.indexOf(i);
    if (k >= 0) {
      const [comment, rating, reply] = fbText[k];
      const id = 'FB-' + String(7 + k).padStart(3, '0');
      feedback.push({ id, orderId: o.id, customerId, customerName: cust[customerId].name, rating, comment, reply, createdAt: o.completedAt + 30 * MIN, repliedAt: reply ? o.completedAt + 5 * 60 * MIN : null });
      o.feedbackId = id;
    }
    orders.push(o);
  }

  // ── a completed order the demo customer has not reviewed yet ──
  const o100 = mkOrder('KG-100', 'u-ali', 'lineclear', [['m-lineclear-1', 2], ['m-lineclear-12', 1]], now - 2 * DAY, 'COMPLETED');
  o100.riderId = 'u-zaki'; o100.outAt = o100.paidAt + 50 * MIN; o100.completedAt = o100.paidAt + 232 * MIN;
  o100.history = [{ status: 'PENDING_PAYMENT', at: o100.createdAt }, { status: 'PAID', at: o100.paidAt }, { status: 'COMPLETED', at: o100.completedAt }];
  orders.push(o100);

  // ── live orders so every dashboard has something to show ──
  const o101 = mkOrder('KG-101', 'u-ali', 'pelita', [['m-pelita-1', 2], ['m-pelita-11', 1]], now - 7 * MIN, 'PAID', { note: 'Kuah campur banjir, extra telur masin', qrToken: 'K4F7Q2' });
  o101.history = [{ status: 'PENDING_PAYMENT', at: o101.createdAt }, { status: 'PAID', at: o101.paidAt }];
  const o102 = mkOrder('KG-102', 'u-nur', 'pelita', [['m-pelita-2', 1], ['m-pelita-8', 1]], now - 40 * MIN, 'PREPARING', { paymentMethod: 'card', qrToken: 'N8P3R5' });
  o102.history = [{ status: 'PENDING_PAYMENT', at: o102.createdAt }, { status: 'PAID', at: o102.paidAt }, { status: 'RECEIVED', at: o102.paidAt + 2 * MIN }, { status: 'PREPARING', at: o102.paidAt + 4 * MIN }];
  orders.push(o101, o102);

  return {
    users, vendors, riders, menu, orders, feedback,
    notifications: [],
    settings: { failNextPayment: false },
  };
}
