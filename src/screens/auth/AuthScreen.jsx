import React, { useState } from 'react';
import { Brand, Button, Field, Notice } from '../../components/ui.jsx';
import { logIn, registerAccount } from '../../store/actions.js';

const SHORTCUTS = [['Customer', 'u-ali'], ['Vendor', 'u-pelita'], ['Rider', 'u-zaki'], ['Admin', 'u-admin']];

export default function AuthScreen({ onSignIn }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e) {
    e.preventDefault();
    if (mode === 'login') {
      const r = logIn(form.email, form.password);
      if (!r.ok) return setMsg({ tone: 'bad', text: r.message });
      onSignIn(r.user.id);
    } else {
      const r = registerAccount(form);
      if (!r.ok) return setMsg({ tone: 'bad', text: r.message });
      setMsg({ tone: 'ok', text: r.message + '. You can log in now.' });
      setMode('login');
      setForm({ name: '', email: form.email, password: '' });
    }
  }

  return (
    <div className="app-phone">
      <div className="view">
        <div className="view__body auth">
          <div className="auth__hero">
            <Brand size={38} />
            <p>Penang nasi kandar, delivered across the peninsula.</p>
          </div>
          <form className="auth__card" onSubmit={submit} noValidate>
            <div className="tabs">
              <button type="button" className={mode === 'login' ? 'is-active' : ''} onClick={() => { setMode('login'); setMsg(null); }}>Log in</button>
              <button type="button" className={mode === 'register' ? 'is-active' : ''} onClick={() => { setMode('register'); setMsg(null); }}>Register</button>
            </div>
            {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
            {mode === 'register' && <Field label="Full name"><input className="input" value={form.name} onChange={set('name')} autoComplete="name" /></Field>}
            <Field label="Email"><input className="input" type="email" value={form.email} onChange={set('email')} autoComplete="email" /></Field>
            <Field label="Password"><input className="input" type="password" value={form.password} onChange={set('password')} autoComplete="current-password" /></Field>
            <Button type="submit" block>{mode === 'login' ? 'Log in' : 'Create account'}</Button>
            {mode === 'register' && <p className="small muted">New accounts are customer accounts. Vendors, riders and admins are created by KandarGo.</p>}
          </form>
          <div className="auth__demo">
            <div className="eyebrow">Prototype shortcuts</div>
            <div className="shortcuts">
              {SHORTCUTS.map(([label, id]) => <button key={id} type="button" onClick={() => onSignIn(id)}>{label}</button>)}
            </div>
            <p className="small muted">Demo accounts use the password <b>pass1234</b>, e.g. ali@kandargo.my</p>
          </div>
        </div>
      </div>
    </div>
  );
}
