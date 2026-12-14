import React, { useMemo, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Button, Empty, Field, Notice, OrderLines, Stepper } from '../../components/ui.jsx';
import { placeOrder, processPayment, selectPaymentMethod, generateReceipt, PAYMENT_METHODS } from '../../store/actions.js';
import { cartTotals } from '../../lib/pricing.js';
import { fmtDateTime, rm } from '../../lib/format.js';

const NOTE_CHIPS = ['Kuah campur banjir', 'Extra telur masin', 'Less spicy', 'No sambal', 'Separate gravy'];
const TopBack = ({ title, onBack, sub }) => (
  <header className="topbar topbar--back">
    <button type="button" className="iconbtn" onClick={onBack} aria-label="Back"><Icon name="back" /></button>
    <div><div className="topbar__title">{title}</div>{sub && <div className="eyebrow">{sub}</div>}</div>
  </header>
);

// SDD F5 Place Order
export function CartScreen({ ctx }) {
  const { db, user, go, cart, setCart, note, setNote, add } = ctx;
  const [address, setAddress] = useState(user.address || '');
  const [err, setErr] = useState('');
  const menuById = useMemo(() => Object.fromEntries(db.menu.map((m) => [m.id, m])), [db.menu]);
  const t = cartTotals(menuById, cart.lines);
  const vendor = db.vendors.find((v) => v.id === cart.vendorId);

  function submit() {
    const r = placeOrder({ customerId: user.id, vendorId: cart.vendorId, cartItems: Object.entries(cart.lines).map(([menuId, qty]) => ({ menuId, qty })), deliveryAddress: address, note });
    if (!r.ok) { setErr(r.unavailable ? `${r.message}: ${r.unavailable.join(', ')}` : r.message); return; }
    setCart({ vendorId: null, lines: {} });
    setNote('');
    go('pay', { orderId: r.orderId });
  }
  const addNote = (c) => setNote((n) => (n.toLowerCase().includes(c.toLowerCase()) ? n : (n ? n + ', ' : '') + c));

  if (!t.rows.length) {
    return (<><TopBack title="Your cart" onBack={() => go('home')} />
      <div className="view__body"><Empty icon="cart" title="Your cart is empty" text="Pick a vendor and add a few dishes."><Button onClick={() => go('home')}>Browse vendors</Button></Empty></div></>);
  }
  return (
    <>
      <TopBack title="Your cart" sub={vendor && vendor.name} onBack={() => go('home')} />
      <div className="view__body"><div className="pad">
        <ul className="menu menu--cart">
          {t.rows.map((r) => (
            <li key={r.id}>
              <div className="menu__text"><b>{r.name}</b><span className="price">{rm(r.line)}</span></div>
              <Stepper value={r.qty} onMinus={() => add(r, -1)} onPlus={() => add(r, 1)} />
            </li>
          ))}
        </ul>
        <Field label="Customisation note" hint="Sent to the vendor with your order">
          <textarea className="input" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Kuah campur banjir" />
        </Field>
        <div className="chips chips--scroll">
          {NOTE_CHIPS.map((c) => <button key={c} type="button" className="chip" onClick={() => addNote(c)}>{c}</button>)}
        </div>
        <Field label="Delivery address"><textarea className="input" rows={2} value={address} onChange={(e) => setAddress(e.target.value)} /></Field>
        <div className="card totals">
          <div><span>Items</span><span>{rm(t.subtotal)}</span></div>
          <div><span>Interstate delivery</span><span>{rm(t.fee)}</span></div>
          <div className="totals__sum"><span>Total</span><span>{rm(t.total)}</span></div>
        </div>
        {err && <Notice tone="bad">{err}</Notice>}
      </div></div>
      <footer className="view__foot"><Button block onClick={submit}>Continue to payment · {rm(t.total)}</Button></footer>
    </>
  );
}

// SDD F7 Select Payment Method + F8 Process Payment
export function PayScreen({ ctx }) {
  const { db, go, route } = ctx;
  const order = db.orders.find((o) => o.id === route.orderId);
  const [method, setMethod] = useState('ewallet');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  if (!order) return <Empty title="Order not found" />;
  if (order.status !== 'PENDING_PAYMENT') { return <><TopBack title="Payment" onBack={() => go('orders')} /><div className="view__body"><Empty icon="check" title="Already paid"><Button onClick={() => go('track', { orderId: order.id })}>Track order</Button></Empty></div></>; }

  function pay() {
    const sel = selectPaymentMethod(method);
    if (!sel.ok) { setErr(sel.message); return; }
    setErr(''); setBusy(true);
    setTimeout(() => {
      const r = processPayment(order.id, method, order.total);
      setBusy(false);
      if (!r.ok) { setErr(r.message); return; }
      go('receipt', { orderId: order.id });
    }, 1100);
  }
  return (
    <>
      <TopBack title="Payment" sub={`Order ${order.id}`} onBack={() => go('orders')} />
      <div className="view__body"><div className="pad">
        <div className="card"><h3 className="card__title">Order summary</h3><OrderLines order={order} />
          <div className="totals"><div><span>Interstate delivery</span><span>{rm(order.fee)}</span></div><div className="totals__sum"><span>Total</span><span>{rm(order.total)}</span></div></div>
        </div>
        <h2 className="section__label">Pay with</h2>
        <div className="stack">
          {PAYMENT_METHODS.map(([key, label, hint]) => (
            <button key={key} type="button" className={'radio' + (method === key ? ' is-on' : '')} onClick={() => setMethod(key)}>
              <Icon name={key === 'card' ? 'card' : 'wallet'} size={22} />
              <span><b>{label}</b><small>{hint}</small></span>
              <i />
            </button>
          ))}
        </div>
        <p className="small muted">Your order is sent to the vendor only after payment succeeds.</p>
        {err && <Notice tone="bad">{err}</Notice>}
      </div></div>
      <footer className="view__foot"><Button block disabled={busy} onClick={pay}>{busy ? 'Processing payment…' : `Pay now · ${rm(order.total)}`}</Button></footer>
    </>
  );
}

// SDD F9 Generate Payment Receipt
export function ReceiptScreen({ ctx }) {
  const { go, route } = ctx;
  const r = generateReceipt(route.orderId);
  if (!r.ok) return <><TopBack title="Receipt" onBack={() => go('orders')} /><div className="view__body"><Empty icon="receipt" title={r.message} /></div></>;
  const { receipt } = r;
  const o = receipt.order;
  return (
    <>
      <TopBack title="Payment receipt" onBack={() => go('orders')} />
      <div className="view__body"><div className="pad">
        <Notice tone="ok"><b>Payment successful.</b> {receipt.vendor.name} has received your order.</Notice>
        <div className="ticket">
          <div className="ticket__head"><b>KandarGo</b><span>{receipt.no}</span></div>
          <dl className="kv">
            <dt>Order</dt><dd>{o.id}</dd>
            <dt>Paid on</dt><dd>{fmtDateTime(o.paidAt)}</dd>
            <dt>Method</dt><dd>{(PAYMENT_METHODS.find(([k]) => k === o.paymentMethod) || [])[1]}</dd>
            <dt>Payment ID</dt><dd>{o.paymentId}</dd>
            <dt>Vendor</dt><dd>{receipt.vendor.name}</dd>
          </dl>
          <OrderLines order={o} />
          <div className="totals"><div><span>Interstate delivery</span><span>{rm(o.fee)}</span></div><div className="totals__sum"><span>Total paid</span><span>{rm(o.total)}</span></div></div>
        </div>
      </div></div>
      <footer className="view__foot"><Button block onClick={() => go('track', { orderId: o.id })}>Track my order</Button></footer>
    </>
  );
}
