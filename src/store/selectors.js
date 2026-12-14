import { round2 } from '../lib/pricing.js';
import { monthKey, monthLabel } from '../lib/format.js';

export const CATEGORIES = ['Sets', 'Lauk', 'Sayur', 'Extras'];

// SDD function 4 - Browse Menu
export function browseMenu(db, { vendorId, category = 'All', keyword = '' }) {
  const all = db.menu.filter((m) => m.vendorId === vendorId);
  if (!all.length) return { items: [], message: 'No menu available' };
  const k = keyword.trim().toLowerCase();
  const items = all.filter((m) =>
    (category === 'All' || m.category === category) &&
    (!k || m.name.toLowerCase().includes(k) || (m.desc || '').toLowerCase().includes(k)));
  return { items, message: items.length ? '' : 'No matching food items' };
}

export const userById = (db, id) => db.users.find((u) => u.id === id);
export const vendorById = (db, id) => db.vendors.find((v) => v.id === id);

const paidValid = (o) => o.paymentStatus === 'Successful' && o.status !== 'REJECTED';

// Numbers for the admin overview
export function overview(db) {
  const paid = db.orders.filter(paidValid);
  const done = paid.filter((o) => o.status === 'COMPLETED' && o.completedAt && o.paidAt);
  const avg = done.length ? done.reduce((s, o) => s + (o.completedAt - o.paidAt) / 60000, 0) / done.length : 0;
  const active = db.orders.filter((o) => o.paymentStatus === 'Successful' && !['COMPLETED', 'REJECTED'].includes(o.status));
  const months = [];
  const d = new Date();
  for (let i = 5; i >= 0; i--) {
    const x = new Date(d.getFullYear(), d.getMonth() - i, 1);
    const key = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0');
    months.push({ key, label: monthLabel(key).split(' ')[0], revenue: 0, orders: 0 });
  }
  paid.forEach((o) => {
    const m = months.find((x) => x.key === monthKey(o.createdAt));
    if (m) { m.revenue = round2(m.revenue + o.total); m.orders++; }
  });
  const fbAvg = db.feedback.length ? db.feedback.reduce((s, f) => s + f.rating, 0) / db.feedback.length : 0;
  return {
    totalRevenue: round2(paid.reduce((s, o) => s + o.total, 0)),
    activeOrders: active.length, activeList: active, avgDeliveryMin: avg,
    ridersOnline: db.riders.filter((r) => r.online).length, ridersTotal: db.riders.length,
    months, fbAvg, fbUnreplied: db.feedback.filter((f) => !f.reply).length,
  };
}
