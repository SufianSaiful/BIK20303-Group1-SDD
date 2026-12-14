(function (global) {
  'use strict';

  var React = global.React;
  var ReactDOM = global.ReactDOM;
  var h = React.createElement;
  var F = React.Fragment;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;
  var useSyncExternalStore = React.useSyncExternalStore;

  /* ───────── lib/pricing ───────── */
  var DELIVERY_FEE = 8;
  var round2 = function (n) { return Math.round(n * 100) / 100; };
  function cartTotals(menuById, lines) {
    var rows = [];
    var subtotal = 0;
    Object.entries(lines).forEach(function (pair) {
      var id = pair[0], qty = pair[1];
      var m = menuById[id];
      if (!m) return;
      rows.push(Object.assign({}, m, { qty: qty, line: round2(m.price * qty) }));
      subtotal += m.price * qty;
    });
    subtotal = round2(subtotal);
    var fee = rows.length ? DELIVERY_FEE : 0;
    return { rows: rows, subtotal: subtotal, fee: fee, total: round2(subtotal + fee) };
  }

  /* ───────── lib/geo ───────── */
  function haversine(a, b) {
    var R = 6371, rad = function (d) { return (d * Math.PI) / 180; };
    var dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    var x = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.pow(Math.sin(dLng / 2), 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  /* ───────── lib/format ───────── */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var rm = function (n) { return 'RM ' + Number(n || 0).toFixed(2); };
  function fmtDate(ts) {
    var d = new Date(ts);
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function fmtTime(ts) {
    var d = new Date(ts);
    var hr = d.getHours();
    var m = String(d.getMinutes()).padStart(2, '0');
    var ap = hr >= 12 ? 'PM' : 'AM';
    hr = hr % 12 || 12;
    return hr + ':' + m + ' ' + ap;
  }
  var fmtDateTime = function (ts) { return fmtDate(ts) + ', ' + fmtTime(ts); };
  function ago(ts) {
    var s = Math.floor((Date.now() - ts) / 1000);
    if (s < 60) return 'just now';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' min ago';
    var hr = Math.floor(m / 60);
    if (hr < 24) return hr + ' h ago';
    return Math.floor(hr / 24) + ' d ago';
  }
  function fmtDuration(min) {
    if (!isFinite(min) || min <= 0) return '—';
    var hr = Math.floor(min / 60);
    var m = Math.round(min % 60);
    return hr ? (hr + 'h ' + String(m).padStart(2, '0') + 'm') : (m + 'm');
  }
  var isEmail = function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || ''); };
  var monthKey = function (ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  };
  var monthLabel = function (key) {
    var parts = key.split('-');
    return MONTHS[+parts[1] - 1] + ' ' + parts[0];
  };
  var toInputDate = function (ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  var formatToken = function (t) { return t ? t.slice(0, 3) + '-' + t.slice(3) : ''; };

  /* ───────── lib/sound ───────── */
  var soundEnabled = true;
  var audioCtx = null;
  var setSound = function (v) { soundEnabled = v; };
  var soundOn = function () { return soundEnabled; };
  function beep() {
    if (!soundEnabled) return;
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.45);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.5);
    } catch (e) { /* audio is optional */ }
  }

  /* ───────── lib/toast ───────── */
  var toastItems = [];
  var toastNextId = 0;
  var toastSubs = new Set();
  var emitToasts = function () { toastSubs.forEach(function (f) { f(); }); };
  function toast(text, tone) {
    if (tone === undefined) tone = 'ok';
    var t = { id: ++toastNextId, text: text, tone: tone };
    toastItems = toastItems.concat([t]);
    emitToasts();
    setTimeout(function () {
      toastItems = toastItems.filter(function (x) { return x.id !== t.id; });
      emitToasts();
    }, 4200);
  }
  var subscribeToasts = function (f) { toastSubs.add(f); return function () { toastSubs.delete(f); }; };
  var getToasts = function () { return toastItems; };

  /* ───────── lib/stateMachine ───────── */
  var LABEL = {
    PENDING_PAYMENT: 'Awaiting payment',
    PAID: 'Paid',
    RECEIVED: 'Order received',
    PREPARING: 'Preparing',
    READY_FOR_DELIVERY: 'Ready for delivery',
    ASSIGNED: 'Rider assigned',
    OUT_FOR_DELIVERY: 'Out for delivery',
    ARRIVED: 'Arrived',
    COMPLETED: 'Completed',
    REJECTED: 'Rejected',
  };
  var TONE = {
    PENDING_PAYMENT: 'muted', PAID: 'info', RECEIVED: 'info', PREPARING: 'warn',
    READY_FOR_DELIVERY: 'warn', ASSIGNED: 'info', OUT_FOR_DELIVERY: 'accent',
    ARRIVED: 'accent', COMPLETED: 'ok', REJECTED: 'bad',
  };
  var NEXT = {
    PENDING_PAYMENT: ['PAID'],
    PAID: ['RECEIVED', 'REJECTED'],
    RECEIVED: ['PREPARING'],
    PREPARING: ['READY_FOR_DELIVERY'],
    READY_FOR_DELIVERY: ['ASSIGNED'],
    ASSIGNED: ['OUT_FOR_DELIVERY'],
    OUT_FOR_DELIVERY: ['ARRIVED'],
    ARRIVED: ['COMPLETED'],
  };
  var canMove = function (from, to) { return (NEXT[from] || []).includes(to); };
  var RIDER_TASK = ['ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'];
  var isActive = function (s) { return s !== 'COMPLETED' && s !== 'REJECTED'; };
  var STEPS = [
    ['PAID', 'Payment confirmed'],
    ['RECEIVED', 'Vendor accepted'],
    ['PREPARING', 'Being prepared'],
    ['READY_FOR_DELIVERY', 'Ready for pickup'],
    ['ASSIGNED', 'Rider assigned'],
    ['OUT_FOR_DELIVERY', 'On the way'],
    ['ARRIVED', 'Rider has arrived'],
    ['COMPLETED', 'Delivered'],
  ];
  var stepIndex = function (status) { return STEPS.findIndex(function (x) { return x[0] === status; }); };

  /* ───────── lib/tracking ───────── */
  var TRIP_MS = 60000;
  var tripProgress = function (o, now) {
    if (o.status === 'ARRIVED' || o.status === 'COMPLETED') return 1;
    if (o.status !== 'OUT_FOR_DELIVERY' || !o.outAt) return 0;
    return Math.min(1, Math.max(0, (now - o.outAt) / TRIP_MS));
  };
  var etaMinutes = function (p) { return Math.max(0, Math.round(210 * (1 - p))); };
  var P0 = { x: 44, y: 206 }, P1 = { x: 130, y: 60 }, P2 = { x: 318, y: 58 };
  function routePoint(t) {
    var a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    return { x: a * P0.x + b * P1.x + c * P2.x, y: a * P0.y + b * P1.y + c * P2.y };
  }
  var ROUTE_D = 'M' + P0.x + ' ' + P0.y + ' Q' + P1.x + ' ' + P1.y + ' ' + P2.x + ' ' + P2.y;
  var ALT_D = 'M44 206 L62 130 L150 158 L236 98 L318 58';

  /* ───────── store/seed ───────── */
  var MIN = 60000, DAY = 86400000;
  function rng(seed) { var s = seed; return function () { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
  var M = function (vendorId, n, name, category, price, desc, available) {
    if (available === undefined) available = true;
    return { id: 'm-' + vendorId + '-' + n, vendorId: vendorId, name: name, category: category, price: price, desc: desc, available: available };
  };
  function buildMenu() {
    return [
      M('pelita', 1, 'Nasi Kandar Ayam Bawang', 'Sets', 14, 'Rice, fried chicken in onion gravy, one vegetable'),
      M('pelita', 2, 'Nasi Kandar Daging Hitam', 'Sets', 17, 'Rice, black pepper beef, one vegetable'),
      M('pelita', 3, 'Nasi Briyani Ayam', 'Sets', 15, 'Briyani rice, tandoori chicken, dalca'),
      M('pelita', 4, 'Ayam Tandoori', 'Lauk', 8, 'Quarter chicken, charcoal grilled'),
      M('pelita', 5, 'Ikan Kari', 'Lauk', 8, 'Fish steak in mamak curry'),
      M('pelita', 6, 'Sotong Hitam', 'Lauk', 10, 'Squid in its ink, slow cooked'),
      M('pelita', 7, 'Kambing Kurma', 'Lauk', 13, 'Mutton in kurma gravy', false),
      M('pelita', 8, 'Dalca', 'Sayur', 3, 'Lentil and vegetable stew'),
      M('pelita', 9, 'Kari Campur', 'Sayur', 3, 'Mixed vegetable curry'),
      M('pelita', 10, 'Bendi Goreng', 'Sayur', 3.5, 'Okra stir fried with spices'),
      M('pelita', 11, 'Telur Masin', 'Extras', 2, 'Salted egg'),
      M('pelita', 12, 'Papadom', 'Extras', 1, 'Crisp lentil wafer'),
      M('pelita', 13, 'Acar', 'Extras', 1, 'Pickled vegetables'),
      M('lineclear', 1, 'Nasi Kandar Ayam Goreng', 'Sets', 13, 'Rice, fried chicken, kari dal'),
      M('lineclear', 2, 'Nasi Kandar Daging', 'Sets', 18, 'Rice, beef curry, vegetable'),
      M('lineclear', 3, 'Nasi Goreng Kampung', 'Sets', 11, 'Village style fried rice'),
      M('lineclear', 4, 'Ayam Goreng Berempah', 'Lauk', 7, 'Spiced fried chicken'),
      M('lineclear', 5, 'Udang Goreng', 'Lauk', 12, 'Fried prawns'),
      M('lineclear', 6, 'Sotong Goreng', 'Lauk', 9, 'Fried squid'),
      M('lineclear', 7, 'Ikan Selar', 'Lauk', 7, 'Fried scad'),
      M('lineclear', 8, 'Kari Dal', 'Sayur', 2.5, 'Lentil curry'),
      M('lineclear', 9, 'Sayur Campur', 'Sayur', 2.5, 'Mixed vegetables'),
      M('lineclear', 10, 'Peria Goreng', 'Sayur', 3, 'Fried bitter gourd'),
      M('lineclear', 11, 'Telur Separuh Masak', 'Extras', 1.5, 'Half boiled egg'),
      M('lineclear', 12, 'Papadom', 'Extras', 1, 'Crisp lentil wafer'),
      M('kassim', 1, 'Nasi Kandar Kambing Kurma', 'Sets', 19, 'Rice, mutton kurma, vegetable'),
      M('kassim', 2, 'Nasi Kandar Ayam Merah', 'Sets', 14, 'Rice, red chicken curry, vegetable'),
      M('kassim', 3, 'Ayam Merah', 'Lauk', 7, 'Red chilli chicken'),
      M('kassim', 4, 'Ikan Bawal', 'Lauk', 9, 'Pomfret in tamarind curry'),
      M('kassim', 5, 'Daging Kurma', 'Lauk', 13, 'Beef kurma'),
      M('kassim', 6, 'Kari Hijau', 'Sayur', 2.5, 'Green vegetable curry'),
      M('kassim', 7, 'Sayur Lodeh', 'Sayur', 3, 'Vegetables in coconut gravy'),
      M('kassim', 8, 'Sambal', 'Extras', 1, 'Extra sambal'),
      M('kassim', 9, 'Papadom', 'Extras', 1, 'Crisp lentil wafer'),
    ];
  }
  function buildSeed(now) {
    if (now === undefined) now = Date.now();
    var pw = 'pass1234';
    var users = [
      { id: 'u-ali', role: 'customer', name: 'Ali bin Abu', email: 'ali@kandargo.my', password: pw, phone: '012-3456789', address: 'No. 12, Jalan Melawati 3, Taman Melawati, 53100 Kuala Lumpur', lat: 3.2093, lng: 101.7514 },
      { id: 'u-nur', role: 'customer', name: 'Nurul Aina', email: 'nurul@kandargo.my', password: pw, phone: '013-9988776', address: '8, Jalan SS 15/4, Subang Jaya, 47500 Selangor', lat: 3.0733, lng: 101.5875 },
      { id: 'u-pelita', role: 'vendor', name: 'Pelita Kitchen', email: 'pelita@kandargo.my', password: pw, phone: '04-2615000' },
      { id: 'u-lineclear', role: 'vendor', name: 'Line Clear Kitchen', email: 'lineclear@kandargo.my', password: pw, phone: '04-2612000' },
      { id: 'u-kassim', role: 'vendor', name: 'Kassim Kitchen', email: 'kassim@kandargo.my', password: pw, phone: '04-2619000' },
      { id: 'u-zaki', role: 'rider', name: 'Ahmad Zaki', email: 'zaki@kandargo.my', password: pw, phone: '011-2233445' },
      { id: 'u-muthu', role: 'rider', name: 'Muthu Kumar', email: 'muthu@kandargo.my', password: pw, phone: '011-5566778' },
      { id: 'u-zul', role: 'rider', name: 'Zulkifli Hassan', email: 'zul@kandargo.my', password: pw, phone: '011-8899001' },
      { id: 'u-admin', role: 'admin', name: 'KandarGo Admin', email: 'admin@kandargo.my', password: pw, phone: '03-20001111' },
    ];
    var vendors = [
      { id: 'pelita', userId: 'u-pelita', name: 'Nasi Kandar Pelita', area: 'Jalan Masjid Kapitan Keling', city: 'George Town, Penang', lat: 5.4173, lng: 100.3376, rating: 4.6, reviews: 987, prep: '25–35 min', tag: 'North Indian style', blurb: 'Rich masala gravies and charcoal tandoori chicken.' },
      { id: 'lineclear', userId: 'u-lineclear', name: 'Nasi Kandar Line Clear', area: 'Penang Road', city: 'George Town, Penang', lat: 5.4194, lng: 100.3318, rating: 4.8, reviews: 1243, prep: '20–30 min', tag: 'Late-night legend', blurb: 'Famous for its banjir gravy poured over everything.' },
      { id: 'kassim', userId: 'u-kassim', name: 'Kassim Mustafa', area: 'Chulia Street', city: 'George Town, Penang', lat: 5.416, lng: 100.339, rating: 4.7, reviews: 2104, prep: '30–40 min', tag: 'Since the 1950s', blurb: 'Slow-cooked heritage curries with layered spice.' },
    ];
    var riders = [
      { userId: 'u-zaki', vehicle: 'Toyota Hilux', plate: 'VNE 4521', online: true, lat: 5.4164, lng: 100.3327, rating: 4.9, trips: 142 },
      { userId: 'u-muthu', vehicle: 'Isuzu D-Max', plate: 'PEN 5678', online: true, lat: 5.2945, lng: 100.2593, rating: 4.7, trips: 98 },
      { userId: 'u-zul', vehicle: 'Nissan Navara', plate: 'WA 9012', online: false, lat: 5.3991, lng: 100.3638, rating: 4.8, trips: 115 },
    ];
    var menu = buildMenu();
    var byId = Object.fromEntries(menu.map(function (m) { return [m.id, m]; }));
    var cust = Object.fromEntries(users.map(function (u) { return [u.id, u]; }));

    var lines = function (pairs) {
      var items = pairs.map(function (p) { return { menuId: p[0], name: byId[p[0]].name, qty: p[1], price: byId[p[0]].price }; });
      var subtotal = round2(items.reduce(function (s, i) { return s + i.qty * i.price; }, 0));
      return { items: items, subtotal: subtotal, fee: DELIVERY_FEE, total: round2(subtotal + DELIVERY_FEE) };
    };
    var mkOrder = function (id, customerId, vendorId, pairs, createdAt, status, extra) {
      var u = cust[customerId];
      var paidAt = createdAt + 2 * MIN;
      return Object.assign({
        id: id, customerId: customerId, vendorId: vendorId,
        note: '', address: u.address, dest: { lat: u.lat, lng: u.lng },
        status: status, paymentMethod: 'ewallet', paymentStatus: 'Successful', paymentId: 'PAY-' + id.slice(3) + '7',
        qrToken: 'K' + id.slice(3).padStart(2, '0') + 'X7M', riderId: null, awaitingRider: false,
        createdAt: createdAt, paidAt: paidAt, completedAt: null, outAt: null, history: [],
      }, lines(pairs), extra || {});
    };

    var rnd = rng(2026);
    var N = 39;
    var times = Array.from({ length: N }, function () { return now - 3 * DAY - rnd() * 60 * DAY; }).sort(function (a, b) { return a - b; });
    var orders = [];
    var feedback = [];
    var fbIdx = [4, 9, 14, 20, 27, 33];
    var fbText = [
      ['Packaging kept the rice hot even after the long trip. Impressive.', 5, 'Thank you! We pack every interstate order in insulated boxes.'],
      ['Good taste, but the delivery arrived about 40 minutes later than the estimate.', 3, 'Sorry about the delay. We are adding more riders on the PLUS route.'],
      ['The sotong hitam was perfect. Rider was polite and called before arriving.', 5, 'Glad you enjoyed it, we will pass your compliment to our rider.'],
      ['Rice was slightly cold when it arrived. Gravy still tasted great.', 3, ''],
      ['Missing papadom that I paid for. Please check orders before dispatch.', 2, ''],
      ['Nasi Kandar arrived warm and the delivery can be considered quick for interstate delivery.', 5, ''],
    ];
    for (var i = 0; i < N; i++) {
      var vendor = vendors[Math.floor(rnd() * 3)];
      var vm = menu.filter(function (m) { return m.vendorId === vendor.id && m.available; });
      var sets = vm.filter(function (m) { return m.category === 'Sets'; });
      var extras = vm.filter(function (m) { return m.category === 'Extras'; });
      var pairs = [[sets[Math.floor(rnd() * sets.length)].id, 1 + Math.floor(rnd() * 2)]];
      if (rnd() < 0.6) pairs.push([extras[Math.floor(rnd() * extras.length)].id, 1]);
      var customerId = i === 33 || rnd() < 0.35 ? 'u-ali' : 'u-nur';
      var createdAt = times[i];
      var o = mkOrder('KG-' + (61 + i), customerId, vendor.id, pairs, createdAt, 'COMPLETED');
      o.riderId = riders[Math.floor(rnd() * 3)].userId;
      o.completedAt = o.paidAt + (190 + rnd() * 80) * MIN;
      o.outAt = o.paidAt + 60 * MIN;
      o.history = [
        { status: 'PENDING_PAYMENT', at: createdAt }, { status: 'PAID', at: o.paidAt },
        { status: 'RECEIVED', at: o.paidAt + 4 * MIN }, { status: 'PREPARING', at: o.paidAt + 6 * MIN },
        { status: 'READY_FOR_DELIVERY', at: o.paidAt + 35 * MIN }, { status: 'ASSIGNED', at: o.paidAt + 36 * MIN },
        { status: 'OUT_FOR_DELIVERY', at: o.outAt }, { status: 'ARRIVED', at: o.completedAt - 5 * MIN },
        { status: 'COMPLETED', at: o.completedAt },
      ];
      var k = fbIdx.indexOf(i);
      if (k >= 0) {
        var fb = fbText[k];
        var fid = 'FB-' + String(7 + k).padStart(3, '0');
        feedback.push({ id: fid, orderId: o.id, customerId: customerId, customerName: cust[customerId].name, rating: fb[1], comment: fb[0], reply: fb[2], createdAt: o.completedAt + 30 * MIN, repliedAt: fb[2] ? o.completedAt + 5 * 60 * MIN : null });
        o.feedbackId = fid;
      }
      orders.push(o);
    }

    var o100 = mkOrder('KG-100', 'u-ali', 'lineclear', [['m-lineclear-1', 2], ['m-lineclear-12', 1]], now - 2 * DAY, 'COMPLETED');
    o100.riderId = 'u-zaki'; o100.outAt = o100.paidAt + 50 * MIN; o100.completedAt = o100.paidAt + 232 * MIN;
    o100.history = [{ status: 'PENDING_PAYMENT', at: o100.createdAt }, { status: 'PAID', at: o100.paidAt }, { status: 'COMPLETED', at: o100.completedAt }];
    orders.push(o100);

    var o101 = mkOrder('KG-101', 'u-ali', 'pelita', [['m-pelita-1', 2], ['m-pelita-11', 1]], now - 7 * MIN, 'PAID', { note: 'Kuah campur banjir, extra telur masin', qrToken: 'K4F7Q2' });
    o101.history = [{ status: 'PENDING_PAYMENT', at: o101.createdAt }, { status: 'PAID', at: o101.paidAt }];
    var o102 = mkOrder('KG-102', 'u-nur', 'pelita', [['m-pelita-2', 1], ['m-pelita-8', 1]], now - 40 * MIN, 'PREPARING', { paymentMethod: 'card', qrToken: 'N8P3R5' });
    o102.history = [{ status: 'PENDING_PAYMENT', at: o102.createdAt }, { status: 'PAID', at: o102.paidAt }, { status: 'RECEIVED', at: o102.paidAt + 2 * MIN }, { status: 'PREPARING', at: o102.paidAt + 4 * MIN }];
    orders.push(o101, o102);

    return {
      users: users, vendors: vendors, riders: riders, menu: menu, orders: orders, feedback: feedback,
      notifications: [],
      settings: { failNextPayment: false },
    };
  }

  /* ───────── store/store ───────── */
  var DB_KEY = 'kandargo.frontend.v1';
  var state = null;
  try {
    var raw = localStorage.getItem(DB_KEY);
    state = raw ? JSON.parse(raw) : null;
  } catch (e) { state = null; }
  if (!state || !state.users) state = buildSeed();

  var listeners = new Set();
  var emit = function () { listeners.forEach(function (l) { l(); }); };
  var persist = function () { try { localStorage.setItem(DB_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ } };
  var getState = function () { return state; };
  var subscribe = function (l) { listeners.add(l); return function () { listeners.delete(l); }; };
  function mutate(fn) {
    var draft = JSON.parse(JSON.stringify(state));
    var result = fn(draft);
    state = draft;
    persist();
    emit();
    return result;
  }
  function replaceState(next) { state = next; persist(); emit(); }
  global.addEventListener('storage', function (e) {
    if (e.key === DB_KEY && e.newValue) { state = JSON.parse(e.newValue); emit(); }
  });
  var useDB = function () { return useSyncExternalStore(subscribe, getState); };

  /* ───────── store/selectors ───────── */
  var CATEGORIES = ['Sets', 'Lauk', 'Sayur', 'Extras'];
  function browseMenu(db, opts) {
    var vendorId = opts.vendorId, category = opts.category || 'All', keyword = opts.keyword || '';
    var all = db.menu.filter(function (m) { return m.vendorId === vendorId; });
    if (!all.length) return { items: [], message: 'No menu available' };
    var k = keyword.trim().toLowerCase();
    var items = all.filter(function (m) {
      return (category === 'All' || m.category === category) &&
        (!k || m.name.toLowerCase().includes(k) || (m.desc || '').toLowerCase().includes(k));
    });
    return { items: items, message: items.length ? '' : 'No matching food items' };
  }
  var userById = function (db, id) { return db.users.find(function (u) { return u.id === id; }); };
  var vendorById = function (db, id) { return db.vendors.find(function (v) { return v.id === id; }); };
  var paidValid = function (o) { return o.paymentStatus === 'Successful' && o.status !== 'REJECTED'; };
  function overview(db) {
    var paid = db.orders.filter(paidValid);
    var done = paid.filter(function (o) { return o.status === 'COMPLETED' && o.completedAt && o.paidAt; });
    var avg = done.length ? done.reduce(function (s, o) { return s + (o.completedAt - o.paidAt) / 60000; }, 0) / done.length : 0;
    var active = db.orders.filter(function (o) { return o.paymentStatus === 'Successful' && !['COMPLETED', 'REJECTED'].includes(o.status); });
    var months = [];
    var d = new Date();
    for (var i = 5; i >= 0; i--) {
      var x = new Date(d.getFullYear(), d.getMonth() - i, 1);
      var key = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0');
      months.push({ key: key, label: monthLabel(key).split(' ')[0], revenue: 0, orders: 0 });
    }
    paid.forEach(function (o) {
      var m = months.find(function (x) { return x.key === monthKey(o.createdAt); });
      if (m) { m.revenue = round2(m.revenue + o.total); m.orders++; }
    });
    var fbAvg = db.feedback.length ? db.feedback.reduce(function (s, f) { return s + f.rating; }, 0) / db.feedback.length : 0;
    return {
      totalRevenue: round2(paid.reduce(function (s, o) { return s + o.total; }, 0)),
      activeOrders: active.length, activeList: active, avgDeliveryMin: avg,
      ridersOnline: db.riders.filter(function (r) { return r.online; }).length, ridersTotal: db.riders.length,
      months: months, fbAvg: fbAvg, fbUnreplied: db.feedback.filter(function (f) { return !f.reply; }).length,
    };
  }

  /* ───────── store/actions ───────── */
  var ok = function (message, extra) { return Object.assign({ ok: true, message: message }, extra || {}); };
  var fail = function (message, extra) { return Object.assign({ ok: false, message: message }, extra || {}); };
  var uid = function (p) { return p + '-' + Math.random().toString(36).slice(2, 8); };
  var TOKEN_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  var makeToken = function () { return Array.from({ length: 6 }, function () { return TOKEN_CHARS[Math.floor(Math.random() * TOKEN_CHARS.length)]; }).join(''); };
  var normToken = function (s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); };

  function notify(d, toUserId, text, orderId) {
    d.notifications.push({ id: uid('n'), toUserId: toUserId, text: text, orderId: orderId, at: Date.now() });
    if (d.notifications.length > 150) d.notifications.splice(0, d.notifications.length - 150);
  }
  function move(d, order, to) {
    if (!canMove(order.status, to)) return false;
    order.status = to;
    order.history.push({ status: to, at: Date.now() });
    return true;
  }
  var riderBusy = function (d, id) { return d.orders.some(function (o) { return o.riderId === id && RIDER_TASK.includes(o.status); }); };

  function registerAccount(arg) {
    var name = (arg.name || '').trim();
    var email = (arg.email || '').trim().toLowerCase();
    var password = arg.password;
    if (!name || !email || !password) return fail('Please complete all required fields');
    if (!isEmail(email)) return fail('Please enter a valid email address');
    if (password.length < 6) return fail('Password must be at least 6 characters');
    if (getState().users.some(function (u) { return u.email === email; })) return fail('Email already exists');
    mutate(function (d) {
      d.users.push({ id: uid('u'), role: 'customer', name: name, email: email, password: password, phone: '', address: '', lat: 3.139, lng: 101.6869 });
    });
    return ok('Account registered successfully');
  }
  function logIn(email, password) {
    var e = (email || '').trim().toLowerCase();
    var user = getState().users.find(function (u) { return u.email === e && u.password === password; });
    if (!e || !password || !user) return fail('Invalid login details');
    return ok('Logged in', { user: user });
  }
  function manageProfile(userId, arg) {
    var name = arg.name, phone = arg.phone, address = arg.address;
    var user = getState().users.find(function (u) { return u.id === userId; });
    var nameOk = (name || '').trim().length > 1;
    var phoneOk = !phone || /^[0-9+\-\s]{9,15}$/.test(phone.trim());
    var addrOk = user && user.role !== 'customer' ? true : (address || '').trim().length > 5;
    if (!user || !nameOk || !phoneOk || !addrOk) return fail('Invalid profile information');
    mutate(function (d) {
      var u = d.users.find(function (x) { return x.id === userId; });
      u.name = name.trim(); u.phone = (phone || '').trim(); if (u.role === 'customer') u.address = address.trim();
    });
    return ok('Profile updated successfully');
  }
  function placeOrder(arg) {
    var customerId = arg.customerId, vendorId = arg.vendorId, cartItems = arg.cartItems, deliveryAddress = arg.deliveryAddress, note = arg.note;
    var d0 = getState();
    var customer = d0.users.find(function (u) { return u.id === customerId; });
    if (!customer) return fail('Please log in first');
    if (!cartItems || !cartItems.length) return fail('Your cart is empty');
    var unavailable = [];
    var items = [];
    cartItems.forEach(function (ci) {
      var m = d0.menu.find(function (x) { return x.id === ci.menuId && x.vendorId === vendorId; });
      if (!m || !m.available) unavailable.push(m ? m.name : ci.menuId);
      else items.push({ menuId: ci.menuId, name: m.name, qty: ci.qty, price: m.price });
    });
    if (unavailable.length) return fail('Some food items are unavailable', { unavailable: unavailable });
    if (!(deliveryAddress || '').trim()) return fail('Please enter a delivery address');
    var subtotal = round2(items.reduce(function (s, i) { return s + i.qty * i.price; }, 0));
    return mutate(function (d) {
      var maxNum = Math.max.apply(null, [100].concat(d.orders.map(function (o) { return parseInt(o.id.replace('KG-', ''), 10) || 0; })));
      var id = 'KG-' + (maxNum + 1);
      d.orders.push({
        id: id, customerId: customerId, vendorId: vendorId, items: items, note: (note || '').trim(), address: deliveryAddress.trim(),
        dest: { lat: customer.lat || 3.139, lng: customer.lng || 101.6869 },
        subtotal: subtotal, fee: DELIVERY_FEE, total: round2(subtotal + DELIVERY_FEE),
        status: 'PENDING_PAYMENT', paymentMethod: null, paymentStatus: 'Pending', paymentId: null, qrToken: null,
        riderId: null, awaitingRider: false, createdAt: Date.now(), paidAt: null, completedAt: null, outAt: null,
        history: [{ status: 'PENDING_PAYMENT', at: Date.now() }],
      });
      return ok('Order saved', { orderId: id });
    });
  }
  var PAYMENT_METHODS = [
    ['ewallet', 'eWallet', "Touch 'n Go, GrabPay, Boost"],
    ['banking', 'Online banking', 'FPX - Maybank2u, CIMB Clicks, Public Bank'],
    ['card', 'Credit / debit card', 'Visa, Mastercard'],
  ];
  function selectPaymentMethod(method) {
    if (!PAYMENT_METHODS.some(function (x) { return x[0] === method; })) return fail('Please select a valid payment method');
    return ok('Payment method selected');
  }
  function processPayment(orderId, paymentMethod, paymentAmount) {
    return mutate(function (d) {
      var o = d.orders.find(function (x) { return x.id === orderId; });
      if (!o || o.status !== 'PENDING_PAYMENT') return fail('Order not found');
      if (Math.abs(paymentAmount - o.total) > 0.001) return fail('Payment failed. Please try again');
      if (d.settings.failNextPayment) {
        d.settings.failNextPayment = false;
        o.paymentStatus = 'Failed';
        return fail('Payment failed. Please try again');
      }
      o.paymentMethod = paymentMethod;
      o.paymentStatus = 'Successful';
      o.paymentId = 'PAY-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      o.paidAt = Date.now();
      o.qrToken = makeToken();
      move(d, o, 'PAID');
      var vendor = d.vendors.find(function (v) { return v.id === o.vendorId; });
      notify(d, vendor.userId, 'New paid order ' + o.id + ' · RM ' + o.total.toFixed(2), o.id);
      return ok('Payment successful', { paymentId: o.paymentId });
    });
  }
  function generateReceipt(orderId, paymentId) {
    var d = getState();
    var o = d.orders.find(function (x) { return x.id === orderId; });
    if (!o || o.paymentStatus !== 'Successful' || (paymentId && o.paymentId !== paymentId)) return fail('Receipt cannot be generated');
    var vendor = d.vendors.find(function (v) { return v.id === o.vendorId; });
    return ok('Receipt generated', { receipt: { no: 'RC-' + o.id.slice(3) + '-' + o.paymentId.slice(-4), order: o, vendor: vendor } });
  }
  function receiveOrder(orderId, accept) {
    return mutate(function (d) {
      var o = d.orders.find(function (x) { return x.id === orderId; });
      if (!o) return fail('Order not found');
      if (o.paymentStatus !== 'Successful') return fail('Payment has not been confirmed');
      if (accept) {
        if (!move(d, o, 'RECEIVED')) return fail('Order is not waiting for confirmation');
        notify(d, o.customerId, 'The vendor accepted order ' + o.id + '.', o.id);
        return ok('Order Accepted');
      }
      if (!move(d, o, 'REJECTED')) return fail('Order is not waiting for confirmation');
      o.refundDue = true;
      notify(d, o.customerId, 'The vendor could not accept order ' + o.id + '. A refund will be arranged.', o.id);
      return ok('Order rejected. Customer notified');
    });
  }
  function updatePreparationStatus(orderId, preparationStatus) {
    return mutate(function (d) {
      var o = d.orders.find(function (x) { return x.id === orderId; });
      if (!o) return fail('Order not found');
      if (preparationStatus === 'Preparing') {
        if (!move(d, o, 'PREPARING')) return fail('Order cannot be moved to Preparing');
        notify(d, o.customerId, 'Your order ' + o.id + ' is being prepared.', o.id);
        return ok('Preparation status updated');
      }
      if (preparationStatus === 'Ready') {
        if (!move(d, o, 'READY_FOR_DELIVERY')) return fail('Order cannot be marked ready');
        notify(d, o.customerId, 'Your order ' + o.id + ' is ready and waiting for a rider.', o.id);
        var r = assignInto(d, o);
        return ok('Preparation status updated', { assignment: r });
      }
      return fail('Order cannot be moved to that status');
    });
  }
  function manageMenu(arg) {
    var vendorId = arg.vendorId, item = arg.item;
    var d0 = getState();
    if (!d0.vendors.some(function (v) { return v.id === vendorId; })) return fail('Access denied');
    var price = Number(item.price);
    if (!(item.name || '').trim() || !(price > 0 && price <= 500) || !['Sets', 'Lauk', 'Sayur', 'Extras'].includes(item.category)) {
      return fail('Please enter a name, a category and a price above RM 0');
    }
    return mutate(function (d) {
      var existing = item.id && d.menu.find(function (m) { return m.id === item.id && m.vendorId === vendorId; });
      if (existing) {
        Object.assign(existing, { name: item.name.trim(), category: item.category, price: round2(price), desc: (item.desc || '').trim(), available: !!item.available });
        return ok('Menu updated successfully');
      }
      d.menu.push({ id: uid('m'), vendorId: vendorId, name: item.name.trim(), category: item.category, price: round2(price), desc: (item.desc || '').trim(), available: item.available !== false });
      return ok('New menu item added');
    });
  }
  function setItemAvailability(menuId, available) {
    mutate(function (d) { var m = d.menu.find(function (x) { return x.id === menuId; }); if (m) m.available = available; });
    return ok('Menu updated successfully');
  }
  function assignInto(d, order) {
    if (order.status !== 'READY_FOR_DELIVERY') return fail('Order is not ready for delivery');
    var vendor = d.vendors.find(function (v) { return v.id === order.vendorId; });
    var free = d.riders.filter(function (r) { return r.online && !riderBusy(d, r.userId); });
    if (!free.length) {
      order.awaitingRider = true;
      return fail('No available rider at the moment');
    }
    free.sort(function (a, b) { return haversine(a, vendor) - haversine(b, vendor); });
    var rider = free[0];
    var riderUser = d.users.find(function (u) { return u.id === rider.userId; });
    order.riderId = rider.userId;
    order.awaitingRider = false;
    move(d, order, 'ASSIGNED');
    notify(d, rider.userId, 'New delivery task ' + order.id + ': ' + vendor.name + ' → ' + order.address.split(',')[0], order.id);
    notify(d, order.customerId, riderUser.name + ' will deliver your order ' + order.id + '.', order.id);
    notify(d, vendor.userId, riderUser.name + ' was assigned to ' + order.id + '.', order.id);
    return ok('Delivery task assigned', { riderName: riderUser.name });
  }
  function assignDeliveryTask(orderId) {
    return mutate(function (d) {
      var o = d.orders.find(function (x) { return x.id === orderId; });
      if (!o) return fail('Order not found');
      return assignInto(d, o);
    });
  }
  function setRiderAvailability(riderId, online) {
    return mutate(function (d) {
      var r = d.riders.find(function (x) { return x.userId === riderId; });
      if (!r) return fail('Rider not found');
      if (!online && riderBusy(d, riderId)) return fail('Finish your current delivery before going offline');
      r.online = online;
      if (online) {
        d.orders.filter(function (o) { return o.status === 'READY_FOR_DELIVERY' && o.awaitingRider; })
          .sort(function (a, b) { return a.createdAt - b.createdAt; })
          .forEach(function (o) { assignInto(d, o); });
      }
      return ok(online ? 'You are online' : 'You are offline');
    });
  }
  function updateDeliveryStatus(orderId, riderId, deliveryStatus) {
    return mutate(function (d) {
      var o = d.orders.find(function (x) { return x.id === orderId; });
      if (!o || o.riderId !== riderId) return fail('Access denied');
      if (deliveryStatus === 'OUT_FOR_DELIVERY') {
        if (!move(d, o, 'OUT_FOR_DELIVERY')) return fail('Task cannot be started');
        o.outAt = Date.now();
        notify(d, o.customerId, 'Your order ' + o.id + ' is out for delivery.', o.id);
      } else if (deliveryStatus === 'ARRIVED') {
        if (!move(d, o, 'ARRIVED')) return fail('Task is not out for delivery');
        notify(d, o.customerId, 'Your rider has arrived. Show the QR code for order ' + o.id + '.', o.id);
      } else return fail('Unknown delivery status');
      return ok('Delivery status updated');
    });
  }
  function verifyDelivery(orderId, riderId, qrCode) {
    return mutate(function (d) {
      var o = d.orders.find(function (x) { return x.id === orderId; });
      if (!o || o.riderId !== riderId) return fail('Access denied');
      if (o.status !== 'ARRIVED') return fail('Mark yourself as arrived before scanning');
      if (!normToken(qrCode) || normToken(qrCode) !== normToken(o.qrToken)) return fail('QR verification failed. Please retry.');
      move(d, o, 'COMPLETED');
      o.completedAt = Date.now();
      var r = d.riders.find(function (x) { return x.userId === riderId; });
      if (r) r.trips += 1;
      notify(d, o.customerId, 'Delivery completed for ' + o.id + '. Enjoy your meal!', o.id);
      return ok('Delivery Completed');
    });
  }
  function submitFeedback(arg) {
    var customerId = arg.customerId, orderId = arg.orderId, rating = arg.rating, comments = arg.comments;
    var d0 = getState();
    var o = d0.orders.find(function (x) { return x.id === orderId && x.customerId === customerId; });
    if (!o || o.status !== 'COMPLETED') return fail('Feedback is available after order completion');
    if (!(Number.isInteger(rating) && rating >= 1 && rating <= 5)) return fail('Please select a valid rating');
    if (o.feedbackId) return fail('Feedback was already submitted for this order');
    return mutate(function (d) {
      var order = d.orders.find(function (x) { return x.id === orderId; });
      var u = d.users.find(function (x) { return x.id === customerId; });
      var n = 1 + Math.max.apply(null, [0].concat(d.feedback.map(function (f) { return parseInt(f.id.replace('FB-', ''), 10) || 0; })));
      var id = 'FB-' + String(n).padStart(3, '0');
      d.feedback.push({ id: id, orderId: orderId, customerId: customerId, customerName: u.name, rating: rating, comment: (comments || '').trim(), reply: '', createdAt: Date.now(), repliedAt: null });
      order.feedbackId = id;
      var admin = d.users.find(function (x) { return x.role === 'admin'; });
      if (admin) notify(d, admin.id, 'New ' + rating + '★ feedback from ' + u.name + ' (' + orderId + ').', orderId);
      return ok('Feedback submitted successfully');
    });
  }
  function replyToFeedback(feedbackId, text) {
    if (!(text || '').trim()) return fail('Please write a reply before submitting');
    return mutate(function (d) {
      var f = d.feedback.find(function (x) { return x.id === feedbackId; });
      if (!f) return fail('No feedback found');
      f.reply = text.trim();
      f.repliedAt = Date.now();
      notify(d, f.customerId, 'The KandarGo team replied to your feedback on ' + f.orderId + '.', f.orderId);
      return ok('Reply sent and feedback updated');
    });
  }
  function generateReports(arg) {
    var reportType = arg.reportType, startDate = arg.startDate, endDate = arg.endDate;
    var s = new Date(startDate + 'T00:00:00').getTime();
    var e = new Date(endDate + 'T23:59:59').getTime();
    if (!startDate || !endDate || isNaN(s) || isNaN(e) || s > e) return fail('Invalid date range');
    var d = getState();
    var inRange = d.orders.filter(function (o) { return o.createdAt >= s && o.createdAt <= e; });
    var paid = inRange.filter(function (o) { return o.paymentStatus === 'Successful' && o.status !== 'REJECTED'; });
    var done = paid.filter(function (o) { return o.status === 'COMPLETED' && o.completedAt; });
    var avg = function (arr) { return arr.length ? arr.reduce(function (a, b) { return a + b; }, 0) / arr.length : 0; };
    var mm = {};
    paid.forEach(function (o) {
      var k = monthKey(o.createdAt);
      mm[k] = mm[k] || { orders: 0, revenue: 0 };
      mm[k].orders++;
      mm[k].revenue = round2(mm[k].revenue + o.total);
    });
    var monthly = Object.keys(mm).sort().map(function (k) { return Object.assign({ key: k, label: monthLabel(k) }, mm[k]); });
    var vendors = d.vendors.map(function (v) {
      var mine = paid.filter(function (o) { return o.vendorId === v.id; });
      return { name: v.name, orders: mine.length, revenue: round2(mine.reduce(function (a, o) { return a + o.total; }, 0)) };
    });
    var riderStats = d.riders.map(function (r) {
      var mine = done.filter(function (o) { return o.riderId === r.userId; });
      return { name: d.users.find(function (u) { return u.id === r.userId; }).name, deliveries: mine.length, avgMin: avg(mine.map(function (o) { return (o.completedAt - o.paidAt) / 60000; })) };
    });
    var fb = d.feedback.filter(function (f) { return f.createdAt >= s && f.createdAt <= e; });
    return ok('Report generated', {
      data: {
        reportType: reportType, startDate: startDate, endDate: endDate, generatedAt: Date.now(),
        totalRevenue: round2(paid.reduce(function (a, o) { return a + o.total; }, 0)),
        orderCount: paid.length,
        activeOrders: paid.filter(function (o) { return o.status !== 'COMPLETED'; }).length,
        workers: { total: d.riders.length, online: d.riders.filter(function (r) { return r.online; }).length },
        avgDeliveryMin: avg(done.map(function (o) { return (o.completedAt - o.paidAt) / 60000; })),
        monthly: monthly, vendors: vendors, riderStats: riderStats,
        feedback: { count: fb.length, avg: avg(fb.map(function (f) { return f.rating; })), unreplied: fb.filter(function (f) { return !f.reply; }).length },
      },
    });
  }
  function setFailNextPayment(v) { mutate(function (d) { d.settings.failNextPayment = !!v; }); }
  function resetDemoData() { replaceState(buildSeed()); }

  /* ───────── components/Icon ───────── */
  var ICON_PATHS = {
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
    receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    cart: 'M3 4h2l2.4 11h10.2L20 7H6.2M9 20.5a.5.5 0 100-1 .5.5 0 000 1zM17 20.5a.5.5 0 100-1 .5.5 0 000 1z',
    user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
    search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
    check: 'M5 12.5l4.5 4.5L19 7',
    x: 'M6 6l12 12M18 6L6 18',
    bell: 'M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 21h4',
    truck: 'M2 6h11v10H2zM13 9h4l4 4v3h-8zM6.5 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM17.5 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z',
    store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0',
    chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    chat: 'M4 5h16v11H9l-5 4z',
    qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-4M14 18h2v2',
    pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
    clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    power: 'M12 3v9M6.3 6.3a8 8 0 1011.4 0',
    logout: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
    nav: 'M3 11l18-8-8 18-2-8z',
    print: 'M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z',
    edit: 'M4 20h4L19 9l-4-4L4 16z',
    tool: 'M14 6a4 4 0 005 5l-9 9a2 2 0 01-3-3z',
    back: 'M15 6l-6 6 6 6',
    chevron: 'M9 6l6 6-6 6',
    volume: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6',
    mute: 'M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6',
    card: 'M3 6h18v12H3zM3 10h18M7 15h3',
    wallet: 'M3 7h16v12H3zM3 7l2-3h12M16 13h3',
    dot: 'M12 12m-2 0a2 2 0 104 0 2 2 0 10-4 0',
  };
  function Icon(props) {
    var name = props.name, size = props.size || 20, fill = !!props.fill, className = props.className || '';
    return h('svg', {
      className: 'icon ' + className, width: size, height: size, viewBox: '0 0 24 24',
      fill: fill ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: '1.75',
      strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true'
    }, h('path', { d: ICON_PATHS[name] || ICON_PATHS.dot }));
  }

  /* ───────── components/ui ───────── */
  function Brand(props) {
    return h('span', { className: 'brand', style: props && props.size ? { fontSize: props.size } : undefined }, 'Kandar', h('b', null, 'Go'));
  }
  function Button(props) {
    var variant = props.variant || 'primary', size = props.size, icon = props.icon, block = props.block, className = props.className || '', children = props.children;
    var rest = {};
    Object.keys(props).forEach(function (k) {
      if (['variant', 'size', 'icon', 'block', 'className', 'children'].indexOf(k) === -1) rest[k] = props[k];
    });
    var cls = ['btn', 'btn--' + variant, size === 'sm' && 'btn--sm', block && 'btn--block', className].filter(Boolean).join(' ');
    return h('button', Object.assign({ className: cls, type: rest.type || 'button' }, rest),
      icon && h(Icon, { name: icon, size: size === 'sm' ? 16 : 18 }),
      children
    );
  }
  function Pill(props) {
    return h('span', { className: 'pill pill--' + (props.tone || 'muted') }, props.children);
  }
  function StatusPill(props) {
    return h(Pill, { tone: TONE[props.status] || 'muted' }, LABEL[props.status] || props.status);
  }
  function Stars(props) {
    var value = props.value || 0, onChange = props.onChange, size = props.size || 18;
    return h('span', { className: 'stars' + (onChange ? ' stars--input' : ''), 'aria-label': value + ' out of 5' },
      [1, 2, 3, 4, 5].map(function (i) {
        var on = i <= Math.round(value);
        var star = h(Icon, { name: 'star', size: size, fill: on, className: on ? 'star is-on' : 'star' });
        return onChange
          ? h('button', { type: 'button', key: i, onClick: function () { onChange(i); }, 'aria-label': i + ' star' }, star)
          : h('span', { key: i }, star);
      })
    );
  }
  function Field(props) {
    return h('label', { className: 'field' },
      h('span', { className: 'field__label' }, props.label),
      props.children,
      props.hint && h('span', { className: 'field__hint' }, props.hint)
    );
  }
  function Notice(props) {
    return h('div', { className: 'notice notice--' + (props.tone || 'info'), role: 'status' }, props.children);
  }
  function Empty(props) {
    return h('div', { className: 'empty' },
      h(Icon, { name: props.icon || 'receipt', size: 30 }),
      h('h3', null, props.title),
      props.text && h('p', null, props.text),
      props.children
    );
  }
  function Modal(props) {
    return h('div', { className: 'modal', role: 'dialog', 'aria-modal': 'true', onClick: props.onClose },
      h('div', { className: 'modal__box', onClick: function (e) { e.stopPropagation(); } },
        h('h3', null, props.title),
        props.children
      )
    );
  }
  function Switch(props) {
    return h('button', {
      type: 'button', role: 'switch', 'aria-checked': props.on, 'aria-label': props.label,
      className: 'switch' + (props.on ? ' is-on' : ''),
      onClick: function () { props.onChange(!props.on); }
    }, h('span', null));
  }
  function Stepper(props) {
    return h('span', { className: 'stepper' },
      h('button', { type: 'button', onClick: props.onMinus, 'aria-label': 'Remove one' }, h(Icon, { name: 'minus', size: 16 })),
      h('b', null, props.value),
      h('button', { type: 'button', onClick: props.onPlus, 'aria-label': 'Add one' }, h(Icon, { name: 'plus', size: 16 }))
    );
  }
  function Toasts() {
    var items = useSyncExternalStore(subscribeToasts, getToasts);
    return h('div', { className: 'toasts', 'aria-live': 'polite' },
      items.map(function (t) { return h('div', { key: t.id, className: 'toast toast--' + t.tone }, t.text); })
    );
  }
  function OrderLines(props) {
    return h('ul', { className: 'lines' },
      props.order.items.map(function (i) {
        return h('li', { key: i.menuId }, h('span', null, i.qty + ' × ' + i.name), h('span', null, (i.qty * i.price).toFixed(2)));
      })
    );
  }

  /* ───────── components/QR ───────── */
  function QR(props) {
    var value = props.value, size = props.size || 168;
    if (!global.qrcode) return h('div', { className: 'small muted' }, value);
    var qr = global.qrcode(0, 'M');
    qr.addData(value);
    qr.make();
    var n = qr.getModuleCount();
    var d = '';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += 'M' + c + ' ' + r + 'h1v1h-1z';
    return h('svg', { className: 'qr', width: size, height: size, viewBox: '-2 -2 ' + (n + 4) + ' ' + (n + 4), shapeRendering: 'crispEdges', role: 'img', 'aria-label': 'Delivery QR code' },
      h('rect', { x: '-2', y: '-2', width: n + 4, height: n + 4, fill: '#fff' }),
      h('path', { d: d, fill: '#201A15' })
    );
  }

  /* ───────── components/RouteMap ───────── */
  function RouteMap(props) {
    var progress = props.progress || 0, fromLabel = props.fromLabel || 'Penang', toLabel = props.toLabel || 'Kuala Lumpur';
    var avoid = !!props.avoid, riderVisible = props.riderVisible !== false;
    var p = routePoint(progress);
    var jam = routePoint(0.42);
    return h('svg', { className: 'map', viewBox: '0 0 360 250', role: 'img', 'aria-label': 'Delivery route map' },
      h('rect', { width: '360', height: '250', className: 'map__bg' }),
      [50, 100, 150, 200].map(function (y) { return h('line', { key: 'h' + y, x1: '0', x2: '360', y1: y, y2: y, className: 'map__grid' }); }),
      [60, 120, 180, 240, 300].map(function (x) { return h('line', { key: 'v' + x, x1: x, x2: x, y1: '0', y2: '250', className: 'map__grid' }); }),
      h('path', { d: ALT_D, className: 'map__alt' }),
      h('path', { d: ROUTE_D, className: 'map__road' }),
      h('path', { d: ROUTE_D, className: 'map__core' }),
      h('path', { d: ROUTE_D, className: 'map__done', pathLength: '100', strokeDasharray: (progress * 100) + ' 100' }),
      avoid && h('g', null,
        h('circle', { cx: jam.x, cy: jam.y, r: '9', className: 'map__jam' }),
        h('text', { x: jam.x + 14, y: jam.y - 12, className: 'map__tag map__tag--bad' }, 'Traffic ahead')
      ),
      h('circle', { cx: '44', cy: '206', r: '7', className: 'map__from' }),
      h('text', { x: '44', y: '228', textAnchor: 'middle', className: 'map__label' }, fromLabel),
      h('circle', { cx: '318', cy: '58', r: '7', className: 'map__to' }),
      h('text', { x: '318', y: '42', textAnchor: 'middle', className: 'map__label' }, toLabel),
      riderVisible && h('g', { transform: 'translate(' + p.x + ' ' + p.y + ')' },
        h('circle', { r: '11', className: 'map__rider-halo' }),
        h('circle', { r: '5.5', className: 'map__rider' })
      )
    );
  }

  /* ───────── components/hooks ───────── */
  function useNow(ms) {
    if (ms === undefined) ms = 1000;
    var pair = useState(Date.now()), now = pair[0], setNow = pair[1];
    useEffect(function () {
      var t = setInterval(function () { setNow(Date.now()); }, ms);
      return function () { clearInterval(t); };
    }, [ms]);
    return now;
  }
  function useNotifier(user) {
    var db = useDB();
    var seen = useRef(null);
    var uidVal = user && user.id;
    useEffect(function () {
      if (!uidVal) { seen.current = null; return; }
      var mine = db.notifications.filter(function (n) { return n.toUserId === uidVal; });
      if (!seen.current || seen.current.uid !== uidVal) {
        seen.current = { uid: uidVal, ids: new Set(mine.map(function (n) { return n.id; })) };
        return;
      }
      mine.forEach(function (n) {
        if (seen.current.ids.has(n.id)) return;
        seen.current.ids.add(n.id);
        toast(n.text, 'info');
        if (user.role === 'vendor' || user.role === 'rider') beep();
      });
    }, [db.notifications, uidVal]);
  }

  /* ───────── Session & Role Navigation ───────── */
  var SKEY = 'kandargo.session';
  var memorySession = null;
  var readSession = function () { try { return sessionStorage.getItem(SKEY); } catch (e) { return memorySession; } };
  var writeSession = function (id) { memorySession = id; try { id ? sessionStorage.setItem(SKEY, id) : sessionStorage.removeItem(SKEY); } catch (e) { /* ignore */ } };

  function goToRole(role, userId, fromRoot) {
    if (userId) writeSession(userId);
    var prefix = fromRoot ? './' : '../';
    global.location.href = prefix + role + '/index.html';
  }

  /* ───────── components/DemoTools ───────── */
  var DEMO_GROUPS = [['customer', 'Customers'], ['vendor', 'Vendors'], ['rider', 'Riders'], ['admin', 'Admin']];
  function DemoTools(props) {
    var user = props.user, signIn = props.signIn;
    var db = useDB();
    return h('details', { className: 'demo' },
      h('summary', null, h(Icon, { name: 'tool', size: 16 }), ' Prototype tools'),
      h('div', { className: 'demo__body' },
        h('label', { className: 'check' },
          h('input', { type: 'checkbox', checked: db.settings.failNextPayment, onChange: function (e) { setFailNextPayment(e.target.checked); } }),
          ' Make the next payment fail'
        ),
        DEMO_GROUPS.map(function (g) {
          var role = g[0], title = g[1];
          return h('div', { key: role },
            h('div', { className: 'eyebrow' }, title),
            h('div', { className: 'chips' },
              db.users.filter(function (u) { return u.role === role; }).map(function (u) {
                return h('button', {
                  key: u.id, type: 'button',
                  className: 'chip' + (user && u.id === user.id ? ' is-active' : ''),
                  onClick: function () { signIn(u.id, u.role); }
                }, u.name);
              })
            )
          );
        }),
        h(Button, { variant: 'ghost', size: 'sm', onClick: function () { resetDemoData(); toast('Demo data reset', 'info'); } }, 'Reset demo data'),
        h('p', { className: 'small muted' }, 'Every role shares the same data on this device, so you can place an order as a customer and handle it as the vendor or rider. Passwords for all demo accounts: pass1234')
      )
    );
  }

  /* ───────── screens/auth/AuthScreen ───────── */
  var SHORTCUTS = [['Customer', 'u-ali', 'customer'], ['Vendor', 'u-pelita', 'vendor'], ['Rider', 'u-zaki', 'rider'], ['Admin', 'u-admin', 'admin']];
  function AuthScreen(props) {
    var onSignIn = props.onSignIn, expectedRole = props.expectedRole;
    var _mode = useState('login'), mode = _mode[0], setMode = _mode[1];
    var _form = useState({ name: '', email: '', password: '' }), form = _form[0], setForm = _form[1];
    var _msg = useState(null), msg = _msg[0], setMsg = _msg[1];
    var set = function (k) { return function (e) { var v = e.target.value; setForm(function (f) { return Object.assign({}, f, { [k]: v }); }); }; };

    function submit(e) {
      e.preventDefault();
      if (mode === 'login') {
        var r = logIn(form.email, form.password);
        if (!r.ok) return setMsg({ tone: 'bad', text: r.message });
        onSignIn(r.user.id, r.user.role);
      } else {
        var r2 = registerAccount(form);
        if (!r2.ok) return setMsg({ tone: 'bad', text: r2.message });
        setMsg({ tone: 'ok', text: r2.message + '. You can log in now.' });
        setMode('login');
        setForm({ name: '', email: form.email, password: '' });
      }
    }

    return h('div', { className: 'app-phone' },
      h('div', { className: 'view' },
        h('div', { className: 'view__body auth' },
          h('div', { className: 'auth__hero' },
            h(Brand, { size: 38 }),
            h('p', null, expectedRole ? ('Sign in to the ' + expectedRole + ' portal.') : 'Penang nasi kandar, delivered across the peninsula.')
          ),
          h('form', { className: 'auth__card', onSubmit: submit, noValidate: true },
            h('div', { className: 'tabs' },
              h('button', { type: 'button', className: mode === 'login' ? 'is-active' : '', onClick: function () { setMode('login'); setMsg(null); } }, 'Log in'),
              h('button', { type: 'button', className: mode === 'register' ? 'is-active' : '', onClick: function () { setMode('register'); setMsg(null); } }, 'Register')
            ),
            msg && h(Notice, { tone: msg.tone }, msg.text),
            mode === 'register' && h(Field, { label: 'Full name' }, h('input', { className: 'input', value: form.name, onChange: set('name'), autoComplete: 'name' })),
            h(Field, { label: 'Email' }, h('input', { className: 'input', type: 'email', value: form.email, onChange: set('email'), autoComplete: 'email' })),
            h(Field, { label: 'Password' }, h('input', { className: 'input', type: 'password', value: form.password, onChange: set('password'), autoComplete: 'current-password' })),
            h(Button, { type: 'submit', block: true }, mode === 'login' ? 'Log in' : 'Create account'),
            mode === 'register' && h('p', { className: 'small muted' }, 'New accounts are customer accounts. Vendors, riders and admins are created by KandarGo.')
          ),
          h('div', { className: 'auth__demo' },
            h('div', { className: 'eyebrow' }, 'Prototype shortcuts'),
            h('div', { className: 'shortcuts' },
              SHORTCUTS.map(function (s) {
                return h('button', { key: s[1], type: 'button', onClick: function () { onSignIn(s[1], s[2]); } }, s[0]);
              })
            ),
            h('p', { className: 'small muted' }, 'Demo accounts use the password ', h('b', null, 'pass1234'), ', e.g. ali@kandargo.my')
          )
        )
      )
    );
  }

  /* ───────── Mount helper for each role folder ───────── */
  function mountRoleApp(expectedRole, RoleComponent) {
    function RoleRoot() {
      var db = useDB();
      var _s = useState(readSession), session = _s[0], setSession = _s[1];
      var user = db.users.find(function (u) { return u.id === session; }) || null;
      var activeUser = user && user.role === expectedRole ? user : null;

      function signIn(id, role) {
        var target = db.users.find(function (u) { return u.id === id; });
        var targetRole = role || (target && target.role);
        writeSession(id);
        if (targetRole && targetRole !== expectedRole) {
          goToRole(targetRole, id, false);
          return;
        }
        setSession(id);
      }
      function signOut() {
        writeSession(null);
        setSession(null);
      }
      useNotifier(activeUser);
      return h(F, null,
        h(Toasts, null),
        activeUser
          ? h(RoleComponent, { key: activeUser.id, user: activeUser, signOut: signOut, signIn: signIn })
          : h(AuthScreen, { expectedRole: expectedRole, onSignIn: signIn })
      );
    }

    var rootEl = document.getElementById('root');
    if (ReactDOM.createRoot) {
      ReactDOM.createRoot(rootEl).render(h(RoleRoot, null));
    } else {
      ReactDOM.render(h(RoleRoot, null), rootEl);
    }
    var loader = document.getElementById('loader');
    if (loader) { loader.classList.add('hide'); setTimeout(function () { loader.remove(); }, 400); }
    global.__appReady = true;
  }

  global.KandarGo = {
    h: h, F: F,
    store: { useDB: useDB, getState: getState, subscribe: subscribe, mutate: mutate, replaceState: replaceState },
    actions: {
      registerAccount: registerAccount, logIn: logIn, manageProfile: manageProfile,
      placeOrder: placeOrder, PAYMENT_METHODS: PAYMENT_METHODS, selectPaymentMethod: selectPaymentMethod,
      processPayment: processPayment, generateReceipt: generateReceipt, receiveOrder: receiveOrder,
      updatePreparationStatus: updatePreparationStatus, manageMenu: manageMenu, setItemAvailability: setItemAvailability,
      assignDeliveryTask: assignDeliveryTask, setRiderAvailability: setRiderAvailability,
      updateDeliveryStatus: updateDeliveryStatus, verifyDelivery: verifyDelivery,
      submitFeedback: submitFeedback, replyToFeedback: replyToFeedback, generateReports: generateReports,
      setFailNextPayment: setFailNextPayment, resetDemoData: resetDemoData,
    },
    selectors: { CATEGORIES: CATEGORIES, browseMenu: browseMenu, userById: userById, vendorById: vendorById, overview: overview },
    lib: {
      pricing: { DELIVERY_FEE: DELIVERY_FEE, round2: round2, cartTotals: cartTotals },
      geo: { haversine: haversine },
      format: { rm: rm, fmtDate: fmtDate, fmtTime: fmtTime, fmtDateTime: fmtDateTime, ago: ago, fmtDuration: fmtDuration, isEmail: isEmail, monthKey: monthKey, monthLabel: monthLabel, toInputDate: toInputDate, formatToken: formatToken },
      sound: { setSound: setSound, soundOn: soundOn, beep: beep },
      stateMachine: { LABEL: LABEL, TONE: TONE, canMove: canMove, RIDER_TASK: RIDER_TASK, isActive: isActive, STEPS: STEPS, stepIndex: stepIndex },
      toast: { toast: toast, subscribeToasts: subscribeToasts, getToasts: getToasts },
      tracking: { TRIP_MS: TRIP_MS, tripProgress: tripProgress, etaMinutes: etaMinutes, routePoint: routePoint, ROUTE_D: ROUTE_D, ALT_D: ALT_D },
    },
    components: {
      Icon: Icon, Brand: Brand, Button: Button, Pill: Pill, StatusPill: StatusPill, Stars: Stars,
      Field: Field, Notice: Notice, Empty: Empty, Modal: Modal, Switch: Switch, Stepper: Stepper,
      Toasts: Toasts, OrderLines: OrderLines, QR: QR, RouteMap: RouteMap, DemoTools: DemoTools, AuthScreen: AuthScreen,
    },
    hooks: { useNow: useNow, useNotifier: useNotifier },
    session: { readSession: readSession, writeSession: writeSession, goToRole: goToRole, mountRoleApp: mountRoleApp },
  };
})(window);
