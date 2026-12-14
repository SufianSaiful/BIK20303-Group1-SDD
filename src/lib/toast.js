let items = [];
let nextId = 0;
const subs = new Set();
const emit = () => subs.forEach((f) => f());
export function toast(text, tone = 'ok') {
  const t = { id: ++nextId, text, tone };
  items = [...items, t];
  emit();
  setTimeout(() => { items = items.filter((x) => x.id !== t.id); emit(); }, 4200);
}
export const subscribeToasts = (f) => { subs.add(f); return () => subs.delete(f); };
export const getToasts = () => items;
