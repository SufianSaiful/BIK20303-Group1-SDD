import React, { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Brand, Button, Empty, Field, Notice, OrderLines, StatusPill, Switch } from '../../components/ui.jsx';
import DemoTools from '../../components/DemoTools.jsx';
import { useDB } from '../../store/store.js';
import { receiveOrder, updatePreparationStatus, assignDeliveryTask, manageMenu, setItemAvailability } from '../../store/actions.js';
import { CATEGORIES } from '../../store/selectors.js';
import { setSound, soundOn } from '../../lib/sound.js';
import { toast } from '../../lib/toast.js';
import { ago, fmtTime, rm } from '../../lib/format.js';

function OrderCard({ o, db, children }) {
  const customer = db.users.find((u) => u.id === o.customerId);
  return (
    <article className="card ordercard">
      <header>
        <div><b>{o.id}</b> <span className="muted">· {customer.name}</span></div>
        <StatusPill status={o.status} />
      </header>
      <OrderLines order={o} />
      {o.note && <p className="ordercard__note"><b>Customisation:</b> {o.note}</p>}
      <footer>
        <span className="muted small">Paid {ago(o.paidAt)} · {rm(o.total)}</span>
        <div className="row row--gap">{children}</div>
      </footer>
    </article>
  );
}

function Queue({ vendor, db }) {
  const mine = db.orders.filter((o) => o.vendorId === vendor.id);
  const incoming = mine.filter((o) => o.status === 'PAID');
  const kitchen = mine.filter((o) => ['RECEIVED', 'PREPARING'].includes(o.status));
  const dispatch = mine.filter((o) => ['READY_FOR_DELIVERY', 'ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'].includes(o.status));
  const todayStart = new Date().setHours(0, 0, 0, 0);
  const doneToday = mine.filter((o) => o.status === 'COMPLETED' && o.completedAt >= todayStart);
  const riderName = (o) => { const u = db.users.find((x) => x.id === o.riderId); return u ? u.name : null; };

  const act = (fn) => { const r = fn(); toast(r.message, r.ok ? 'ok' : 'bad'); const a = r.assignment; if (a) toast(a.ok ? `${a.riderName} assigned automatically` : a.message, a.ok ? 'ok' : 'bad'); };

  return (
    <div className="grid grid--queue">
      <section>
        <h2 className="section__label">Incoming paid orders <span className="count">{incoming.length}</span></h2>
        {incoming.length === 0 && <Empty icon="bell" title="No new orders" text="Paid orders appear here with a sound alert." />}
        {incoming.map((o) => (
          <OrderCard key={o.id} o={o} db={db}>
            <Button variant="danger" size="sm" onClick={() => act(() => receiveOrder(o.id, false))}>Reject Order</Button>
            <Button size="sm" icon="check" onClick={() => act(() => receiveOrder(o.id, true))}>Accept Order</Button>
          </OrderCard>
        ))}

        <h2 className="section__label">Food preparation <span className="count">{kitchen.length}</span></h2>
        {kitchen.length === 0 && <p className="muted">Nothing in the kitchen right now.</p>}
        {kitchen.map((o) => (
          <OrderCard key={o.id} o={o} db={db}>
            {o.status === 'RECEIVED'
              ? <Button size="sm" variant="accent" onClick={() => act(() => updatePreparationStatus(o.id, 'Preparing'))}>Status: Preparing</Button>
              : <Button size="sm" icon="check" onClick={() => act(() => updatePreparationStatus(o.id, 'Ready'))}>Mark: Ready for Delivery</Button>}
          </OrderCard>
        ))}
      </section>
      <aside>
        <h2 className="section__label">Dispatch <span className="count">{dispatch.length}</span></h2>
        {dispatch.length === 0 && <p className="muted">Orders marked ready are assigned to the nearest online rider automatically.</p>}
        {dispatch.map((o) => (
          <article key={o.id} className="card dispatch">
            <header><b>{o.id}</b><StatusPill status={o.status} /></header>
            {o.status === 'READY_FOR_DELIVERY' && o.awaitingRider
              ? (<><Notice tone="warn">No rider is online yet. This order will be assigned as soon as one is.</Notice>
                  <Button size="sm" variant="ghost" onClick={() => act(() => assignDeliveryTask(o.id))}>Retry assignment</Button></>)
              : <p className="small"><Icon name="truck" size={14} /> {riderName(o) || 'Assigning rider…'}</p>}
          </article>
        ))}
        <div className="card stat-card">
          <div className="eyebrow">Delivered today</div>
          <div className="stat-card__n">{doneToday.length}</div>
          <div className="muted small">{rm(doneToday.reduce((s, o) => s + o.subtotal, 0))} food sales</div>
        </div>
      </aside>
    </div>
  );
}

const blank = { name: '', category: 'Sets', price: '', desc: '', available: true };

function MenuManager({ vendor, db }) {
  const items = db.menu.filter((m) => m.vendorId === vendor.id);
  const [form, setForm] = useState(null);
  const [err, setErr] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  function save() {
    const r = manageMenu({ vendorId: vendor.id, item: form });
    if (!r.ok) { setErr(r.message); return; }
    toast(r.message); setForm(null); setErr('');
  }
  return (
    <section>
      <div className="row row--between">
        <h2 className="section__label">Menu items <span className="count">{items.length}</span></h2>
        <Button size="sm" icon="plus" onClick={() => { setForm({ ...blank }); setErr(''); }}>Add item</Button>
      </div>
      {form && (
        <div className="card form-card">
          <h3 className="card__title">{form.id ? 'Edit menu item' : 'New menu item'}</h3>
          <div className="grid grid--form">
            <Field label="Name"><input className="input" value={form.name} onChange={set('name')} /></Field>
            <Field label="Category"><select className="input" value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
            <Field label="Price (RM)"><input className="input" type="number" min="0" step="0.5" value={form.price} onChange={set('price')} /></Field>
            <Field label="Description"><input className="input" value={form.desc} onChange={set('desc')} /></Field>
          </div>
          <label className="check"><input type="checkbox" checked={form.available} onChange={(e) => setForm((f) => ({ ...f, available: e.target.checked }))} /> Available to customers</label>
          {err && <Notice tone="bad">{err}</Notice>}
          <div className="row row--gap"><Button variant="ghost" onClick={() => setForm(null)}>Cancel</Button><Button onClick={save}>Save item</Button></div>
        </div>
      )}
      <div className="tablewrap">
        <table className="table">
          <thead><tr><th>Item</th><th>Category</th><th className="num">Price</th><th>Available</th><th /></tr></thead>
          <tbody>
            {items.map((m) => (
              <tr key={m.id} className={m.available ? '' : 'is-off'}>
                <td><b>{m.name}</b><div className="small muted">{m.desc}</div></td>
                <td>{m.category}</td>
                <td className="num">{rm(m.price)}</td>
                <td><Switch on={m.available} label={'Availability of ' + m.name} onChange={(v) => { setItemAvailability(m.id, v); toast('Menu updated successfully'); }} /></td>
                <td><Button size="sm" variant="ghost" icon="edit" onClick={() => { setForm({ ...m }); setErr(''); }}>Edit</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function VendorApp({ user, signOut, signIn }) {
  const db = useDB();
  const vendor = db.vendors.find((v) => v.userId === user.id);
  const [tab, setTab] = useState('queue');
  const [sound, setS] = useState(soundOn());
  if (!vendor) return <Empty title="No vendor profile" />;
  const waiting = db.orders.filter((o) => o.vendorId === vendor.id && o.status === 'PAID').length;
  return (
    <div className="app-desk">
      <header className="desk-top">
        <div className="desk-top__brand"><Brand /><span className="desk-top__role">Vendor</span></div>
        <nav className="desk-nav" aria-label="Vendor">
          <button type="button" className={tab === 'queue' ? 'is-active' : ''} onClick={() => setTab('queue')}>Active Order Queue{waiting > 0 && <i className="badge">{waiting}</i>}</button>
          <button type="button" className={tab === 'menu' ? 'is-active' : ''} onClick={() => setTab('menu')}>Manage Menu</button>
        </nav>
        <div className="desk-top__end">
          <button type="button" className="iconbtn" aria-label={sound ? 'Mute order alerts' : 'Unmute order alerts'} onClick={() => { setSound(!sound); setS(!sound); }}><Icon name={sound ? 'volume' : 'mute'} /></button>
          <span className="desk-top__user">{vendor.name}</span>
          <Button variant="ghost" size="sm" icon="logout" onClick={signOut}>Log out</Button>
        </div>
      </header>
      <main className="desk-main">
        {tab === 'queue' ? <Queue vendor={vendor} db={db} /> : <MenuManager vendor={vendor} db={db} />}
        <DemoTools user={user} signIn={signIn} />
      </main>
    </div>
  );
}
