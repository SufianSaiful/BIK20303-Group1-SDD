import { useEffect, useRef, useState } from 'react';
import { useDB } from '../store/store.js';
import { toast } from '../lib/toast.js';
import { beep } from '../lib/sound.js';

export function useNow(ms = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), ms); return () => clearInterval(t); }, [ms]);
  return now;
}

// Shows a toast (and a beep for vendors/riders) when a notification addressed to this user arrives.
export function useNotifier(user) {
  const db = useDB();
  const seen = useRef(null);
  const uid = user && user.id;
  useEffect(() => {
    if (!uid) { seen.current = null; return; }
    const mine = db.notifications.filter((n) => n.toUserId === uid);
    if (!seen.current || seen.current.uid !== uid) { seen.current = { uid, ids: new Set(mine.map((n) => n.id)) }; return; }
    mine.forEach((n) => {
      if (seen.current.ids.has(n.id)) return;
      seen.current.ids.add(n.id);
      toast(n.text, 'info');
      if (user.role === 'vendor' || user.role === 'rider') beep();
    });
  }, [db.notifications, uid]);
}
