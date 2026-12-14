import React, { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Brand, Button, Empty, Field, Notice, Pill, StatusPill, Stars } from '../../components/ui.jsx';
import DemoTools from '../../components/DemoTools.jsx';
import { useDB } from '../../store/store.js';
import { overview } from '../../store/selectors.js';
import { generateReports, replyToFeedback } from '../../store/actions.js';
import { fmtDate, fmtDateTime, fmtDuration, rm, toInputDate } from '../../lib/format.js';
import { toast } from '../../lib/toast.js';

const Kpi = ({ label, value, sub }) => (
  <div className="kpi"><span className="eyebrow">{label}</span><b>{value}</b>{sub && <small>{sub}</small>}</div>
);

function Overview({ db }) {
  const m = overview(db);
  const max = Math.max(1, ...m.months.map((x) => x.revenue));
  const vname = (id) => db.vendors.find((v) => v.id === id).name;
  const rname = (id) => { const u = db.users.find((x) => x.id === id); return u ? u.name : 'Not assigned'; };
  return (
    <>
      <div className="kpis">
        <Kpi label="Total revenue" value={rm(m.totalRevenue)} sub="All paid orders" />
        <Kpi label="Active orders" value={m.activeOrders} sub="Paid, not yet delivered" />
        <Kpi label="Avg delivery time" value={fmtDuration(m.avgDeliveryMin)} sub="Payment to doorstep" />
        <Kpi label="Riders online" value={`${m.ridersOnline} / ${m.ridersTotal}`} sub="Available for tasks" />
      </div>
      <div className="grid grid--two">
        <section className="panel">
          <h2 className="panel__title">Monthly revenue</h2>
          <div className="bars">
            {m.months.map((x) => (
              <div key={x.key} className="bars__col" title={`${x.orders} orders`}>
                <span className="bars__val">{x.revenue ? Math.round(x.revenue) : ''}</span>
                <i style={{ height: Math.max(2, (x.revenue / max) * 150) + 'px' }} />
                <span>{x.label}</span>
              </div>
            ))}
          </div>
          <p className="small muted">Revenue in RM, including delivery fees.</p>
        </section>
        <section className="panel">
          <h2 className="panel__title">Customer feedback</h2>
          <div className="feedsum"><b>{m.fbAvg.toFixed(1)}</b><Stars value={m.fbAvg} /><small>{db.feedback.length} reviews · {m.fbUnreplied} awaiting a reply</small></div>
        </section>
      </div>
      <section className="panel">
        <h2 className="panel__title">Active orders and rider assignments</h2>
        {m.activeList.length === 0 ? <Empty icon="receipt" title="No active orders" /> : (
          <div className="tablewrap"><table className="table">
            <thead><tr><th>Order</th><th>Vendor</th><th>Customer</th><th>Status</th><th>Rider</th><th className="num">Total</th></tr></thead>
            <tbody>{m.activeList.map((o) => (
              <tr key={o.id}><td><b>{o.id}</b></td><td>{vname(o.vendorId)}</td><td>{db.users.find((u) => u.id === o.customerId).name}</td><td><StatusPill status={o.status} /></td><td>{rname(o.riderId)}</td><td className="num">{rm(o.total)}</td></tr>
            ))}</tbody>
          </table></div>
        )}
      </section>
      <section className="panel">
        <h2 className="panel__title">Riders</h2>
        <div className="tablewrap"><table className="table">
          <thead><tr><th>Rider</th><th>Vehicle</th><th>Status</th><th className="num">Rating</th><th className="num">Deliveries</th></tr></thead>
          <tbody>{db.riders.map((r) => {
            const busy = db.orders.some((o) => o.riderId === r.userId && ['ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'].includes(o.status));
            return <tr key={r.userId}><td><b>{rname(r.userId)}</b></td><td>{r.vehicle} · {r.plate}</td><td>{!r.online ? <Pill tone="muted">Offline</Pill> : busy ? <Pill tone="accent">On a delivery</Pill> : <Pill tone="ok">Available</Pill>}</td><td className="num">{r.rating}</td><td className="num">{r.trips}</td></tr>;
          })}</tbody>
        </table></div>
      </section>
    </>
  );
}

// SDD F17 Generate Reports
function Reports() {
  const today = Date.now();
  const [type, setType] = useState('Monthly Revenue Summary');
  const [start, setStart] = useState(toInputDate(today - 30 * 86400000));
  const [end, setEnd] = useState(toInputDate(today));
  const [err, setErr] = useState('');
  const [rep, setRep] = useState(null);
  const run = () => {
    const r = generateReports({ reportType: type, startDate: start, endDate: end });
    if (!r.ok) { setErr(r.message); setRep(null); return; }
    setErr(''); setRep(r.data);
  };
  return (
    <>
      <section className="panel no-print">
        <h2 className="panel__title">Operational &amp; sales report generator</h2>
        <div className="grid grid--form">
          <Field label="Report type"><select className="input" value={type} onChange={(e) => setType(e.target.value)}><option>Monthly Revenue Summary</option><option>Vendor Sales Summary</option><option>Rider Performance</option></select></Field>
          <Field label="Start date"><input className="input" type="date" value={start} onChange={(e) => setStart(e.target.value)} /></Field>
          <Field label="End date"><input className="input" type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></Field>
        </div>
        {err && <Notice tone="bad">{err}</Notice>}
        <div className="row row--gap"><Button onClick={run}>Generate report</Button><Button variant="ghost" icon="print" disabled={!rep} onClick={() => window.print()}>Export report (PDF)</Button></div>
      </section>
      {rep && (
        <section className="panel print-area">
          <h2 className="panel__title">{rep.reportType}</h2>
          <p className="muted small">{fmtDate(new Date(rep.startDate + 'T00:00:00'))} to {fmtDate(new Date(rep.endDate + 'T00:00:00'))} · generated {fmtDateTime(rep.generatedAt)}</p>
          <div className="kpis">
            <Kpi label="Total revenue" value={rm(rep.totalRevenue)} sub={`${rep.orderCount} paid orders`} />
            <Kpi label="Active orders" value={rep.activeOrders} />
            <Kpi label="Workers" value={`${rep.workers.online} online / ${rep.workers.total}`} />
            <Kpi label="Avg delivery time" value={fmtDuration(rep.avgDeliveryMin)} />
          </div>
          {rep.reportType === 'Monthly Revenue Summary' && (rep.monthly.length === 0 ? <p className="muted">No paid orders in this range.</p> :
            <div className="tablewrap"><table className="table"><thead><tr><th>Month</th><th className="num">Orders</th><th className="num">Revenue</th></tr></thead>
              <tbody>{rep.monthly.map((m) => <tr key={m.key}><td>{m.label}</td><td className="num">{m.orders}</td><td className="num">{rm(m.revenue)}</td></tr>)}</tbody></table></div>)}
          {rep.reportType === 'Vendor Sales Summary' && (
            <div className="tablewrap"><table className="table"><thead><tr><th>Vendor</th><th className="num">Orders</th><th className="num">Revenue</th></tr></thead>
              <tbody>{rep.vendors.map((v) => <tr key={v.name}><td>{v.name}</td><td className="num">{v.orders}</td><td className="num">{rm(v.revenue)}</td></tr>)}</tbody></table></div>)}
          {rep.reportType === 'Rider Performance' && (
            <div className="tablewrap"><table className="table"><thead><tr><th>Rider</th><th className="num">Deliveries</th><th className="num">Avg time</th></tr></thead>
              <tbody>{rep.riderStats.map((r) => <tr key={r.name}><td>{r.name}</td><td className="num">{r.deliveries}</td><td className="num">{fmtDuration(r.avgMin)}</td></tr>)}</tbody></table></div>)}
          <p className="small muted">Customer feedback in range: {rep.feedback.count} reviews, average {rep.feedback.avg ? rep.feedback.avg.toFixed(1) : '—'}, {rep.feedback.unreplied} awaiting reply.</p>
        </section>
      )}
    </>
  );
}

// SDD F16 View Feedback + reply
function Feedback({ db }) {
  const [filter, setFilter] = useState('all');
  const [sel, setSel] = useState(null);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const list = [...db.feedback].sort((a, b) => b.createdAt - a.createdAt).filter((f) => filter === 'all' || !f.reply);
  const cur = db.feedback.find((f) => f.id === sel) || null;
  const submit = () => {
    const r = replyToFeedback(cur.id, text);
    if (!r.ok) { setErr(r.message); return; }
    setErr(''); setText(''); toast(r.message);
  };
  return (
    <div className="grid grid--split">
      <section className="panel">
        <div className="row row--between">
          <h2 className="panel__title">Customer feedback</h2>
          <div className="chips">
            <button type="button" className={'chip' + (filter === 'all' ? ' is-active' : '')} onClick={() => setFilter('all')}>All</button>
            <button type="button" className={'chip' + (filter === 'open' ? ' is-active' : '')} onClick={() => setFilter('open')}>Needs reply</button>
          </div>
        </div>
        {list.length === 0 && <Empty icon="chat" title="Nothing to show" />}
        <ul className="list">
          {list.map((f) => (
            <li key={f.id}>
              <button type="button" className={'list__item' + (sel === f.id ? ' is-selected' : '')} onClick={() => { setSel(f.id); setText(''); setErr(''); }}>
                <span><b>{f.customerName}</b><small>{f.id} · {f.orderId} · {fmtDate(f.createdAt)}</small><small className="clip">{f.comment || 'No comment'}</small></span>
                <span className="list__end"><Stars value={f.rating} size={14} />{f.reply ? <Pill tone="ok">Replied</Pill> : <Pill tone="warn">Needs reply</Pill>}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className="panel">
        {!cur ? <Empty icon="chat" title="Select a feedback record" text="Choose one from the list to read it and reply." /> : (
          <>
            <h2 className="panel__title">Feedback {cur.id}</h2>
            <dl className="kv"><dt>Customer</dt><dd>{cur.customerName}</dd><dt>Order</dt><dd>{cur.orderId}</dd><dt>Rating</dt><dd><Stars value={cur.rating} /> {cur.rating} / 5</dd><dt>Received</dt><dd>{fmtDateTime(cur.createdAt)}</dd></dl>
            <blockquote className="quote">{cur.comment || 'The customer left no comment.'}</blockquote>
            {cur.reply && <div className="reply"><b>Administrator reply · {fmtDate(cur.repliedAt)}</b><p>{cur.reply}</p></div>}
            <Field label={cur.reply ? 'Update reply' : 'Admin reply'}>
              <textarea className="input" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Thank you for your feedback!" />
            </Field>
            {err && <Notice tone="bad">{err}</Notice>}
            <Button onClick={submit}>Submit reply &amp; update</Button>
          </>
        )}
      </section>
    </div>
  );
}

export default function AdminApp({ user, signOut, signIn }) {
  const db = useDB();
  const [tab, setTab] = useState('overview');
  const open = db.feedback.filter((f) => !f.reply).length;
  const tabs = [['overview', 'Overview'], ['reports', 'Reports'], ['feedback', 'Feedback']];
  return (
    <div className="app-desk">
      <header className="desk-top">
        <div className="desk-top__brand"><Brand /><span className="desk-top__role">Administrator</span></div>
        <nav className="desk-nav" aria-label="Admin">
          {tabs.map(([k, l]) => <button key={k} type="button" className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>{l}{k === 'feedback' && open > 0 && <i className="badge">{open}</i>}</button>)}
        </nav>
        <div className="desk-top__end"><span className="desk-top__user">{user.name}</span><Button variant="ghost" size="sm" icon="logout" onClick={signOut}>Log out</Button></div>
      </header>
      <main className="desk-main">
        {tab === 'overview' && <Overview db={db} />}
        {tab === 'reports' && <Reports />}
        {tab === 'feedback' && <Feedback db={db} />}
        <DemoTools user={user} signIn={signIn} />
      </main>
    </div>
  );
}
