import React, { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import RouteMap from '../../components/RouteMap.jsx';
import { Button, Brand, Empty, Field, Notice, OrderLines, StatusPill, Switch } from '../../components/ui.jsx';
import DemoTools from '../../components/DemoTools.jsx';
import { useDB } from '../../store/store.js';
import { setRiderAvailability, updateDeliveryStatus, verifyDelivery } from '../../store/actions.js';
import { useNow } from '../../components/hooks.js';
import { RIDER_TASK } from '../../lib/stateMachine.js';
import { tripProgress, etaMinutes } from '../../lib/tracking.js';
import { fmtDuration, formatToken, rm } from '../../lib/format.js';
import { toast } from '../../lib/toast.js';

function NavView({ order, vendor, onClose }) {
  const now = useNow(1000);
  const p = tripProgress(order, now);
  const toVendor = order.status === 'ASSIGNED';
  return (
    <>
      <header className="topbar topbar--back">
        <button type="button" className="iconbtn" onClick={onClose} aria-label="Close navigation"><Icon name="back" /></button>
        <div><div className="topbar__title">GPS navigation</div><div className="eyebrow">{toVendor ? 'To pickup' : 'To delivery address'}</div></div>
      </header>
      <div className="view__body"><div className="pad">
        <div className="card card--map">
          <RouteMap progress={p} fromLabel="Penang" toLabel={toVendor ? 'Pickup' : 'Drop-off'} avoid riderVisible />
          <div className="mapinfo">
            <div><span className="eyebrow">Route</span><b>PLUS Highway · fastest</b></div>
            <div><span className="eyebrow">ETA</span><b>{toVendor ? '8 min' : fmtDuration(etaMinutes(p))}</b></div>
          </div>
        </div>
        <Notice tone="warn"><b>Traffic ahead near Tapah.</b> Rerouted via the old trunk road, saving about 35 minutes.</Notice>
        <div className="card"><div className="eyebrow">{toVendor ? 'Pickup' : 'Drop-off'}</div><b>{toVendor ? `${vendor.name}, ${vendor.area}` : order.address}</b></div>
      </div></div>
    </>
  );
}

export default function RiderApp({ user, signOut, signIn }) {
  const db = useDB();
  const rider = db.riders.find((r) => r.userId === user.id);
  const [tab, setTab] = useState('task');
  const [nav, setNav] = useState(false);
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  if (!rider) return <Empty title="No rider profile" />;
  const task = db.orders.find((o) => o.riderId === user.id && RIDER_TASK.includes(o.status));
  const vendor = task && db.vendors.find((v) => v.id === task.vendorId);
  const customer = task && db.users.find((u) => u.id === task.customerId);
  const done = db.orders.filter((o) => o.riderId === user.id && o.status === 'COMPLETED');

  const toggle = (on) => { const r = setRiderAvailability(user.id, on); toast(r.message, r.ok ? 'ok' : 'bad'); };
  const status = (s) => { const r = updateDeliveryStatus(task.id, user.id, s); toast(r.message, r.ok ? 'ok' : 'bad'); };
  const scan = () => {
    const r = verifyDelivery(task.id, user.id, code);
    if (!r.ok) { setErr(r.message); return; }
    setErr(''); setCode(''); toast(r.message);
  };

  if (nav && task) return <div className="app-phone"><div className="view"><NavView order={task} vendor={vendor} onClose={() => setNav(false)} /></div></div>;

  return (
    <div className="app-phone">
      <div className="view">
        <header className="topbar">
          <div><div className="eyebrow">Rider dashboard</div><div className="topbar__title">{user.name}</div></div>
          <label className="status-toggle"><span className={rider.online ? 'is-online' : ''}>{rider.online ? 'ONLINE' : 'OFFLINE'}</span><Switch on={rider.online} label="Availability" onChange={toggle} /></label>
        </header>
        <div className="view__body"><div className="pad">
          {tab === 'task' && !task && (
            <Empty icon="truck" title={rider.online ? 'Waiting for a task' : 'You are offline'} text={rider.online ? 'Ready orders are assigned to the nearest online rider. You will get an alert here.' : 'Switch to online to receive delivery tasks.'} />
          )}
          {tab === 'task' && task && (
            <>
              <div className="card taskcard">
                <header><div><div className="eyebrow">Assigned delivery task</div><b>{task.id}</b></div><StatusPill status={task.status} /></header>
                <dl className="kv">
                  <dt>Pickup</dt><dd>{vendor.name}<small>{vendor.area}, {vendor.city}</small></dd>
                  <dt>Drop-off</dt><dd>{task.address}</dd>
                  <dt>Customer</dt><dd>{customer.name}{customer.phone ? ` · ${customer.phone}` : ''}</dd>
                </dl>
                <OrderLines order={task} />
                {task.note && <p className="small"><b>Note:</b> {task.note}</p>}
                <p className="small muted">Order total {rm(task.total)} · paid online</p>
              </div>
              <Button block variant="ghost" icon="nav" onClick={() => setNav(true)}>Open GPS navigation route</Button>
              {task.status === 'ASSIGNED' && <Button block variant="accent" onClick={() => status('OUT_FOR_DELIVERY')}>Update status: Out for delivery</Button>}
              {task.status === 'OUT_FOR_DELIVERY' && <Button block variant="accent" onClick={() => status('ARRIVED')}>I have arrived at the address</Button>}
              {task.status === 'ARRIVED' && (
                <div className="card scan">
                  <div className="eyebrow">QR code delivery verification</div>
                  <div className="viewfinder"><span /><span /><span /><span /><p>Align the customer’s QR code here</p></div>
                  <p className="small muted">Camera scanning needs a secure device. In this prototype, type the code shown under the customer’s QR.</p>
                  <Field label="Code from customer"><input className="input input--code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="ABC-123" autoCapitalize="characters" /></Field>
                  {err && <Notice tone="bad">{err}</Notice>}
                  <Button block onClick={scan}>Scan QR Code &amp; Complete Delivery</Button>
                  <button type="button" className="linkbtn" onClick={() => setCode(formatToken(task.qrToken))}>Demo shortcut: fill in the customer’s code</button>
                </div>
              )}
            </>
          )}
          {tab === 'account' && (
            <>
              <div className="card">
                <dl className="kv"><dt>Vehicle</dt><dd>{rider.vehicle}</dd><dt>Plate</dt><dd>{rider.plate}</dd><dt>Rating</dt><dd>{rider.rating}</dd><dt>Deliveries</dt><dd>{rider.trips}</dd><dt>Done in this demo</dt><dd>{done.length}</dd></dl>
              </div>
              <Button block variant="ghost" icon="logout" onClick={signOut}>Log out</Button>
              <DemoTools user={user} signIn={signIn} />
            </>
          )}
        </div></div>
      </div>
      <nav className="tabbar" aria-label="Rider">
        <button type="button" className={'tabbar__btn' + (tab === 'task' ? ' is-active' : '')} onClick={() => setTab('task')}><Icon name="truck" size={22} /><span>Task</span>{task && <i className="badge">1</i>}</button>
        <button type="button" className={'tabbar__btn' + (tab === 'account' ? ' is-active' : '')} onClick={() => setTab('account')}><Icon name="user" size={22} /><span>Account</span></button>
      </nav>
    </div>
  );
}
