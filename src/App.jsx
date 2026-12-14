import React, { useState } from 'react';
import { useDB } from './store/store.js';
import { Toasts } from './components/ui.jsx';
import { useNotifier } from './components/hooks.js';
import AuthScreen from './screens/auth/AuthScreen.jsx';
import CustomerApp from './screens/customer/CustomerApp.jsx';
import VendorApp from './screens/vendor/VendorApp.jsx';
import RiderApp from './screens/rider/RiderApp.jsx';
import AdminApp from './screens/admin/AdminApp.jsx';

// Session lives in sessionStorage, so two browser tabs can be signed in as different roles.
const SKEY = 'kandargo.session';
let memory = null;
const readSession = () => { try { return sessionStorage.getItem(SKEY); } catch (e) { return memory; } };
const writeSession = (id) => { memory = id; try { id ? sessionStorage.setItem(SKEY, id) : sessionStorage.removeItem(SKEY); } catch (e) { /* ignore */ } };

const SHELLS = { customer: CustomerApp, vendor: VendorApp, rider: RiderApp, admin: AdminApp };

export default function App() {
  const db = useDB();
  const [session, setSession] = useState(readSession);
  const user = db.users.find((u) => u.id === session) || null;
  const signIn = (id) => { writeSession(id); setSession(id); };
  const signOut = () => { writeSession(null); setSession(null); };
  useNotifier(user);
  const Shell = user && SHELLS[user.role];
  return (
    <>
      <Toasts />
      {Shell ? <Shell key={user.id} user={user} signOut={signOut} signIn={signIn} /> : <AuthScreen onSignIn={signIn} />}
    </>
  );
}
