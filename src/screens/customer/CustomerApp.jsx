import React, { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Button, Modal } from '../../components/ui.jsx';
import { useDB } from '../../store/store.js';
import { HomeScreen, VendorScreen } from './Browse.jsx';
import { CartScreen, PayScreen, ReceiptScreen } from './Checkout.jsx';
import { OrdersScreen, TrackScreen } from './Orders.jsx';
import ProfileScreen from './Profile.jsx';

const TABS = [['home', 'Browse', 'home'], ['orders', 'Orders', 'receipt'], ['cart', 'Cart', 'cart'], ['profile', 'Account', 'user']];
const TAB_OF = { home: 'home', vendor: 'home', orders: 'orders', track: 'orders', receipt: 'orders', cart: 'cart', pay: 'cart', profile: 'profile' };

export default function CustomerApp({ user, signOut, signIn }) {
  const db = useDB();
  const [route, setRoute] = useState({ name: 'home' });
  const [cart, setCart] = useState({ vendorId: null, lines: {} });
  const [note, setNote] = useState('');
  const [switchAsk, setSwitchAsk] = useState(null);
  const count = Object.values(cart.lines).reduce((a, b) => a + b, 0);
  const go = (name, params = {}) => setRoute({ name, ...params });

  function add(item, delta = 1) {
    if (delta > 0 && cart.vendorId && cart.vendorId !== item.vendorId && count > 0) { setSwitchAsk(item); return; }
    setCart((c) => {
      const lines = { ...c.lines };
      const q = (lines[item.id] || 0) + delta;
      if (q <= 0) delete lines[item.id]; else lines[item.id] = q;
      return { vendorId: Object.keys(lines).length ? item.vendorId : null, lines };
    });
  }

  const ctx = { db, user, go, route, cart, setCart, note, setNote, count, add, signOut, signIn };
  const screens = { home: HomeScreen, vendor: VendorScreen, cart: CartScreen, pay: PayScreen, receipt: ReceiptScreen, orders: OrdersScreen, track: TrackScreen, profile: ProfileScreen };
  const Screen = screens[route.name] || HomeScreen;
  const active = TAB_OF[route.name];
  const vendorName = (id) => (db.vendors.find((v) => v.id === id) || {}).name;

  return (
    <div className="app-phone">
      <div className="view"><Screen ctx={ctx} /></div>
      <nav className="tabbar" aria-label="Main">
        {TABS.map(([key, label, icon]) => (
          <button key={key} type="button" className={'tabbar__btn' + (active === key ? ' is-active' : '')} onClick={() => go(key)}>
            <Icon name={icon} size={22} />
            <span>{label}</span>
            {key === 'cart' && count > 0 && <i className="badge">{count}</i>}
          </button>
        ))}
      </nav>
      {switchAsk && (
        <Modal title="Start a new cart?" onClose={() => setSwitchAsk(null)}>
          <p>Your cart has items from {vendorName(cart.vendorId)}. Adding from {vendorName(switchAsk.vendorId)} will clear it.</p>
          <div className="row row--gap">
            <Button variant="ghost" onClick={() => setSwitchAsk(null)}>Keep my cart</Button>
            <Button onClick={() => { setCart({ vendorId: switchAsk.vendorId, lines: { [switchAsk.id]: 1 } }); setSwitchAsk(null); }}>Start new cart</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
