// Prototype stand-in for live GPS: the trip is simulated over TRIP_MS.
export const TRIP_MS = 60000;
export const tripProgress = (o, now) => {
  if (o.status === 'ARRIVED' || o.status === 'COMPLETED') return 1;
  if (o.status !== 'OUT_FOR_DELIVERY' || !o.outAt) return 0;
  return Math.min(1, Math.max(0, (now - o.outAt) / TRIP_MS));
};
export const etaMinutes = (p) => Math.max(0, Math.round(210 * (1 - p)));

const P0 = { x: 44, y: 206 }, P1 = { x: 130, y: 60 }, P2 = { x: 318, y: 58 };
export function routePoint(t) {
  const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
  return { x: a * P0.x + b * P1.x + c * P2.x, y: a * P0.y + b * P1.y + c * P2.y };
}
export const ROUTE_D = `M${P0.x} ${P0.y} Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`;
export const ALT_D = 'M44 206 L62 130 L150 158 L236 98 L318 58';
