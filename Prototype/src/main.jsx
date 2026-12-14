import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
const loader = document.getElementById('loader');
if (loader) { loader.classList.add('hide'); setTimeout(() => loader.remove(), 400); }
window.__appReady = true;
