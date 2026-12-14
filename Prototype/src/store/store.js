import { useSyncExternalStore } from 'react';
import { buildSeed } from './seed.js';

// Prototype persistence: browser localStorage. A real build would replace this
// with API calls; every screen only talks to actions.js, so the swap stays local.
const KEY = 'kandargo.frontend.v1';
let state = null;
try {
  const raw = localStorage.getItem(KEY);
  state = raw ? JSON.parse(raw) : null;
} catch (e) { state = null; }
if (!state || !state.users) state = buildSeed();

const listeners = new Set();
const emit = () => listeners.forEach((l) => l());
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ } };

export const getState = () => state;
export const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };

export function mutate(fn) {
  const draft = JSON.parse(JSON.stringify(state));
  const result = fn(draft);
  state = draft;
  persist();
  emit();
  return result;
}
export function replaceState(next) { state = next; persist(); emit(); }

// Another browser tab on this device changed the data (e.g. vendor tab <-> customer tab)
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY && e.newValue) { state = JSON.parse(e.newValue); emit(); }
  });
}

export const useDB = () => useSyncExternalStore(subscribe, getState);
