import React, { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import QR from '../../components/QR.jsx';
import RouteMap from '../../components/RouteMap.jsx';
import { Button, Empty, Field, Notice, OrderLines, StatusPill, Stars } from '../../components/ui.jsx';
import { submitFeedback } from '../../store/actions.js';
import { useNow } from '../../components/hooks.js';
import { STEPS, stepIndex, isActive } from '../../lib/stateMachine.js';
import { tripProgress, etaMinutes } from '../../lib/tracking.js';
import { fmtDateTime, fmtDuration, fmtTime, formatToken, rm } from '../../lib/format.js';
import { toast } from '../../lib/toast.js';

export function OrdersScreen({ ctx }) {
  const { db, user, go } = ctx;
  const mine = db.orders.filter((o) => o.customerId === user.id).sort((a, b) => b.createdAt - a.createdAt);
  const active = mine.filter((o) => isActive(o.status));
  const past = mine.filter((o) => !isActive(o.status));
  const vname = (id) => db.vendors.find((v) => v.id === id).name;
  const Row = ({ o }) => (
    <li>
      <button type="button" className="list__item list__item--order" onClick={() => go(o.status === 'PENDING_PAYMENT' ? 'pay' : 'track', { orderId: o.id })}>
        <span>
          <b>{o.id} · {vname(o.vendorId)}</b>
          <small>{o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</small>
          <small>{fmtDateTime(o.createdAt)}</small>
        </span>
        <span className="list__end"><StatusPill status={o.status} /><span className="price">{rm(o.total)}</span></span>
      </button>
    </li>
  );
  return (
    <>
      <header className="topbar"><div className="topbar__title">My orders</div></header>
      <div className="view__body"><div className="pad">
        {mine.length === 0 && <Empty title="No orders yet" text="Your orders and receipts will appear here."><Button onClick={() => go('home')}>Browse vendors</Button></Empty>}
        {active.length > 0 && <><h2 className="section__label">In progress</h2><ul className="list">{active.map((o) => <Row key={o.id} o={o} />)}</ul></>}
        {past.length > 0 && <><h2 className="section__label">Past orders</h2><ul className="list">{past.map((o) => <Row key={o.id} o={o} />)}</ul></>}
      </div></div>
    </>
  );
}

// SDD F6 Track Order Status, QR display (Table 6.3.1), F15 Submit Feedback
export function TrackScreen({ ctx }) {
  const { db, user, go, route } = ctx;
  const now = useNow(1000);
  const order = db.orders.find((o) => o.id === route.orderId && o.customerId === user.id);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [fbErr, setFbErr] = useState('');
  if (!order) return <Empty title="Order not found" />;
  const vendor = db.vendors.find((v) => v.id === order.vendorId);
  const rider = order.riderId && db.riders.find((r) => r.userId === order.riderId);
  const riderUser = rider && db.users.find((u) => u.id === rider.userId);
  const feedback = order.feedbackId && db.feedback.find((f) => f.id === order.feedbackId);
  const idx = stepIndex(order.status);
  const p = tripProgress(order, now);
  const showMap = ['ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'].includes(order.status);

  function sendFeedback() {
    const r = submitFeedback({ customerId: user.id, orderId: order.id, rating, comments: comment });
    if (!r.ok) { setFbErr(r.message); return; }
    setFbErr(''); toast(r.message);
  }

  return (
    <>
      <header className="topbar topbar--back">
        <button type="button" className="iconbtn" onClick={() => go('orders')} aria-label="Back"><Icon name="back" /></button>
        <div><div className="topbar__title">Order {order.id}</div><div className="eyebrow">{vendor.name}</div></div>
        <StatusPill status={order.status} />
      </header>
      <div className="view__body"><div className="pad">
        {order.status === 'REJECTED' && <Notice tone="bad">The vendor could not accept this order. A refund will be arranged by KandarGo.</Notice>}

        {showMap && (
          <div className="card card--map">
            <RouteMap progress={p} fromLabel="Penang" toLabel="You" riderVisible={order.status !== 'ASSIGNED'} />
            <div className="mapinfo">
              <div><span className="eyebrow">Status</span><b>{order.status === 'OUT_FOR_DELIVERY' ? 'Out for delivery' : order.status === 'ARRIVED' ? 'Rider has arrived' : 'Rider heading to vendor'}</b></div>
              <div><span className="eyebrow">ETA</span><b>{order.status === 'ARRIVED' ? 'Now' : order.status === 'OUT_FOR_DELIVERY' ? fmtDuration(etaMinutes(p)) : '—'}</b></div>
            </div>
          </div>
        )}

        {riderUser && order.status !== 'COMPLETED' && (
          <div className="card rider-card">
            <Icon name="truck" size={22} />
            <div><b>{riderUser.name}</b><small>{rider.vehicle} · {rider.plate}</small></div>
          </div>
        )}

        {order.status === 'ARRIVED' && (
          <div className="card qrcard">
            <div className="eyebrow">Delivery verification</div>
            <QR value={`kandargo://deliver/${order.id}/${order.qrToken}`} />
            <div className="qrcard__code">{formatToken(order.qrToken)}</div>
            <p className="small muted">Show this code to your rider to confirm delivery.</p>
          </div>
        )}
        {['PAID', 'RECEIVED', 'PREPARING', 'READY_FOR_DELIVERY', 'ASSIGNED', 'OUT_FOR_DELIVERY'].includes(order.status) && (
          <div className="card qrcard qrcard--wait"><Icon name="qr" size={22} /><span>Your delivery QR code appears here when the rider arrives.</span></div>
        )}

        {order.status !== 'REJECTED' && order.status !== 'PENDING_PAYMENT' && (
          <div className="card">
            <h3 className="card__title">Progress</h3>
            <ol className="timeline">
              {STEPS.map(([key, label], i) => {
                const h = order.history.find((x) => x.status === key);
                const state = i < idx || order.status === 'COMPLETED' ? 'done' : i === idx ? 'now' : 'todo';
                return <li key={key} className={'timeline__' + state}><i>{state === 'done' ? <Icon name="check" size={12} /> : null}</i><span>{label}</span><small>{h ? fmtTime(h.at) : ''}</small></li>;
              })}
            </ol>
          </div>
        )}

        <div className="card">
          <h3 className="card__title">Order details</h3>
          <OrderLines order={order} />
          {order.note && <p className="small"><b>Note:</b> {order.note}</p>}
          <div className="totals"><div><span>Interstate delivery</span><span>{rm(order.fee)}</span></div><div className="totals__sum"><span>Total</span><span>{rm(order.total)}</span></div></div>
          <p className="small muted">Deliver to: {order.address}</p>
          {order.paymentStatus === 'Successful' && <Button variant="ghost" size="sm" onClick={() => go('receipt', { orderId: order.id })}>View receipt</Button>}
        </div>

        {order.status === 'PENDING_PAYMENT' && <Button block onClick={() => go('pay', { orderId: order.id })}>Pay now</Button>}

        {order.status === 'COMPLETED' && (
          <div className="card">
            <h3 className="card__title">Delivery completed</h3>
            {feedback ? (
              <>
                <Stars value={feedback.rating} />
                {feedback.comment && <p>“{feedback.comment}”</p>}
                {feedback.reply ? <div className="reply"><b>KandarGo replied</b><p>{feedback.reply}</p></div> : <p className="small muted">Thanks for your feedback. We will reply soon.</p>}
              </>
            ) : (
              <>
                <p className="muted">How was your order?</p>
                <Stars value={rating} onChange={setRating} size={28} />
                <Field label="Comments (optional)"><textarea className="input" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} /></Field>
                {fbErr && <Notice tone="bad">{fbErr}</Notice>}
                <Button block onClick={sendFeedback}>Submit feedback</Button>
              </>
            )}
          </div>
        )}
      </div></div>
    </>
  );
}
