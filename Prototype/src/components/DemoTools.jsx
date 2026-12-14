import React from 'react';
import Icon from './Icon.jsx';
import { Button } from './ui.jsx';
import { useDB } from '../store/store.js';
import { setFailNextPayment, resetDemoData } from '../store/actions.js';
import { toast } from '../lib/toast.js';

const GROUPS = [['customer', 'Customers'], ['vendor', 'Vendors'], ['rider', 'Riders'], ['admin', 'Admin']];

// Prototype-only panel: switch accounts, force a payment failure, reset the data.
export default function DemoTools({ user, signIn }) {
  const db = useDB();
  return (
    <details className="demo">
      <summary><Icon name="tool" size={16} /> Prototype tools</summary>
      <div className="demo__body">
        <label className="check">
          <input type="checkbox" checked={db.settings.failNextPayment} onChange={(e) => setFailNextPayment(e.target.checked)} />
          Make the next payment fail
        </label>
        {GROUPS.map(([role, title]) => (
          <div key={role}>
            <div className="eyebrow">{title}</div>
            <div className="chips">
              {db.users.filter((u) => u.role === role).map((u) => (
                <button key={u.id} type="button" className={'chip' + (user && u.id === user.id ? ' is-active' : '')} onClick={() => signIn(u.id)}>{u.name}</button>
              ))}
            </div>
          </div>
        ))}
        <Button variant="ghost" size="sm" onClick={() => { resetDemoData(); toast('Demo data reset', 'info'); }}>Reset demo data</Button>
        <p className="small muted">Every role shares the same data on this device, so you can place an order as a customer and handle it as the vendor or rider. Passwords for all demo accounts: pass1234</p>
      </div>
    </details>
  );
}
