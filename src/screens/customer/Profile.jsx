import React, { useState } from 'react';
import { Button, Field, Notice } from '../../components/ui.jsx';
import DemoTools from '../../components/DemoTools.jsx';
import { manageProfile } from '../../store/actions.js';

// SDD F3 Manage Profile
export default function ProfileScreen({ ctx }) {
  const { user, signOut, signIn } = ctx;
  const [f, setF] = useState({ name: user.name, phone: user.phone || '', address: user.address || '' });
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const save = () => { const r = manageProfile(user.id, f); setMsg({ tone: r.ok ? 'ok' : 'bad', text: r.message }); };
  return (
    <>
      <header className="topbar"><div className="topbar__title">Account</div></header>
      <div className="view__body"><div className="pad">
        <Field label="Full name"><input className="input" value={f.name} onChange={set('name')} /></Field>
        <Field label="Email"><input className="input" value={user.email} disabled /></Field>
        <Field label="Phone"><input className="input" value={f.phone} onChange={set('phone')} placeholder="012-3456789" /></Field>
        <Field label="Default delivery address"><textarea className="input" rows={3} value={f.address} onChange={set('address')} /></Field>
        {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
        <Button block onClick={save}>Save changes</Button>
        <Button block variant="ghost" icon="logout" onClick={signOut}>Log out</Button>
        <DemoTools user={user} signIn={signIn} />
      </div></div>
    </>
  );
}
