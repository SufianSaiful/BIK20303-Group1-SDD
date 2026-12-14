export const DELIVERY_FEE = 8; // flat interstate delivery fee (RM)
export const round2 = (n) => Math.round(n * 100) / 100;

// SDD function 5 (Place Order): "CALCULATE order total"
export function cartTotals(menuById, lines) {
  const rows = [];
  let subtotal = 0;
  for (const [id, qty] of Object.entries(lines)) {
    const m = menuById[id];
    if (!m) continue;
    rows.push({ ...m, qty, line: round2(m.price * qty) });
    subtotal += m.price * qty;
  }
  subtotal = round2(subtotal);
  const fee = rows.length ? DELIVERY_FEE : 0;
  return { rows, subtotal, fee, total: round2(subtotal + fee) };
}
