import React, { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Button, Brand, Empty, Stepper } from '../../components/ui.jsx';
import { browseMenu, CATEGORIES } from '../../store/selectors.js';
import { rm } from '../../lib/format.js';
import { cartTotals } from '../../lib/pricing.js';

const CATS = ['All', ...CATEGORIES];

function Chips({ value, onChange }) {
  return (
    <div className="chips chips--scroll">
      {CATS.map((c) => <button key={c} type="button" className={'chip' + (value === c ? ' is-active' : '')} onClick={() => onChange(c)}>{c}</button>)}
    </div>
  );
}

// SDD 6.3.1: Category filter / search bar -> Browse Menu
export function HomeScreen({ ctx }) {
  const { db, go, user } = ctx;
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const filtering = q.trim() !== '' || cat !== 'All';
  const kw = q.trim().toLowerCase();
  const matches = (v) => browseMenu(db, { vendorId: v.id, category: cat, keyword: q }).items.filter((i) => i.available);
  const vendors = db.vendors.filter((v) => !filtering || (cat === 'All' && v.name.toLowerCase().includes(kw)) || matches(v).length > 0);
  const dishes = filtering ? db.vendors.flatMap((v) => matches(v).map((i) => ({ ...i, vendor: v }))) : [];
  const where = (user.address || 'Set your address in Account').split(',').slice(0, 2).join(',');

  return (
    <>
      <header className="topbar">
        <div>
          <div className="eyebrow">Delivering to</div>
          <div className="topbar__title">{where}</div>
        </div>
        <Brand />
      </header>
      <div className="view__body">
        <div className="pad">
          <div className="search">
            <Icon name="search" size={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search vendors or dishes" aria-label="Search" />
          </div>
          <Chips value={cat} onChange={setCat} />
          <div className="notice notice--info">
            <b>Interstate delivery.</b> Every order travels from Penang to your door. Allow 3 to 4 hours.
          </div>
          <h2 className="section__label">Vendors in Penang</h2>
          {vendors.length === 0 && <Empty icon="search" title="Nothing matches" text="Try another dish name or category." />}
          <div className="stack">
            {vendors.map((v) => (
              <button type="button" key={v.id} className="card vendor" onClick={() => go('vendor', { vendorId: v.id })}>
                <div className="vendor__top">
                  <h3>{v.name}</h3>
                  <span className="vendor__rating"><Icon name="star" size={14} fill /> {v.rating}</span>
                </div>
                <p className="muted">{v.area}, {v.city}</p>
                <p className="vendor__blurb">{v.blurb}</p>
                <div className="vendor__meta"><span><Icon name="clock" size={14} /> Prep {v.prep}</span><span>{v.tag}</span></div>
              </button>
            ))}
          </div>
          {filtering && dishes.length > 0 && (
            <>
              <h2 className="section__label">Matching dishes</h2>
              <ul className="list">
                {dishes.map((i) => (
                  <li key={i.id}>
                    <button type="button" className="list__item" onClick={() => go('vendor', { vendorId: i.vendor.id })}>
                      <span><b>{i.name}</b><small>{i.vendor.name} · {i.category}</small></span>
                      <span className="price">{rm(i.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export function VendorScreen({ ctx }) {
  const { db, go, route, cart, add, count } = ctx;
  const vendor = db.vendors.find((v) => v.id === route.vendorId);
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  if (!vendor) return <Empty title="Vendor not found" />;
  const { items, message } = browseMenu(db, { vendorId: vendor.id, category: cat, keyword: q });
  const menuById = Object.fromEntries(db.menu.map((m) => [m.id, m]));
  const totals = cartTotals(menuById, cart.lines);

  return (
    <>
      <header className="topbar topbar--back">
        <button type="button" className="iconbtn" onClick={() => go('home')} aria-label="Back"><Icon name="back" /></button>
        <div>
          <div className="topbar__title">{vendor.name}</div>
          <div className="eyebrow">{vendor.area} · {vendor.prep}</div>
        </div>
      </header>
      <div className="view__body">
        <div className="pad">
          <p className="muted">{vendor.blurb}</p>
          <div className="search">
            <Icon name="search" size={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search this menu" aria-label="Search menu" />
          </div>
          <Chips value={cat} onChange={setCat} />
          {message && <Empty icon="search" title={message} />}
          <ul className="menu">
            {items.map((i) => {
              const qty = cart.lines[i.id] || 0;
              return (
                <li key={i.id} className={i.available ? '' : 'is-off'}>
                  <div className="menu__text">
                    <b>{i.name}</b>
                    <small>{i.desc}</small>
                    <span className="price">{rm(i.price)}</span>
                  </div>
                  {!i.available ? <span className="soldout">Sold out</span>
                    : qty > 0 ? <Stepper value={qty} onMinus={() => add(i, -1)} onPlus={() => add(i, 1)} />
                    : <Button size="sm" variant="ghost" icon="plus" onClick={() => add(i, 1)}>Add</Button>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {count > 0 && cart.vendorId === vendor.id && (
        <footer className="view__foot">
          <Button block onClick={() => go('cart')}>View cart · {count} {count === 1 ? 'item' : 'items'} · {rm(totals.subtotal)}</Button>
        </footer>
      )}
    </>
  );
}
