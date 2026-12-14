(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/shims/react.js
  var require_react = __commonJS({
    "src/shims/react.js"(exports, module) {
      module.exports = window.React;
    }
  });

  // src/shims/react-dom-client.js
  var require_react_dom_client = __commonJS({
    "src/shims/react-dom-client.js"(exports, module) {
      module.exports = window.ReactDOM;
    }
  });

  // src/main.jsx
  var import_react18 = __toESM(require_react());
  var import_client = __toESM(require_react_dom_client());

  // src/App.jsx
  var import_react17 = __toESM(require_react());

  // src/store/store.js
  var import_react = __toESM(require_react());

  // src/lib/pricing.js
  var DELIVERY_FEE = 8;
  var round2 = (n) => Math.round(n * 100) / 100;
  function cartTotals(menuById, lines) {
    const rows = [];
    let subtotal = 0;
    for (const [id, qty] of Object.entries(lines)) {
      const m = menuById[id];
      if (!m) continue;
      rows.push({ ...m, qty, line: round2(m.price * qty) });
      subtotal += m.price * qty;
    }
    subtotal = round2(subtotal);
    const fee = rows.length ? DELIVERY_FEE : 0;
    return { rows, subtotal, fee, total: round2(subtotal + fee) };
  }

  // src/store/seed.js
  var MIN = 6e4;
  var DAY = 864e5;
  function rng(seed) {
    let s = seed;
    return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  }
  var M = (vendorId, n, name, category, price, desc, available = true) => ({ id: `m-${vendorId}-${n}`, vendorId, name, category, price, desc, available });
  function buildMenu() {
    return [
      // Pelita
      M("pelita", 1, "Nasi Kandar Ayam Bawang", "Sets", 14, "Rice, fried chicken in onion gravy, one vegetable"),
      M("pelita", 2, "Nasi Kandar Daging Hitam", "Sets", 17, "Rice, black pepper beef, one vegetable"),
      M("pelita", 3, "Nasi Briyani Ayam", "Sets", 15, "Briyani rice, tandoori chicken, dalca"),
      M("pelita", 4, "Ayam Tandoori", "Lauk", 8, "Quarter chicken, charcoal grilled"),
      M("pelita", 5, "Ikan Kari", "Lauk", 8, "Fish steak in mamak curry"),
      M("pelita", 6, "Sotong Hitam", "Lauk", 10, "Squid in its ink, slow cooked"),
      M("pelita", 7, "Kambing Kurma", "Lauk", 13, "Mutton in kurma gravy", false),
      M("pelita", 8, "Dalca", "Sayur", 3, "Lentil and vegetable stew"),
      M("pelita", 9, "Kari Campur", "Sayur", 3, "Mixed vegetable curry"),
      M("pelita", 10, "Bendi Goreng", "Sayur", 3.5, "Okra stir fried with spices"),
      M("pelita", 11, "Telur Masin", "Extras", 2, "Salted egg"),
      M("pelita", 12, "Papadom", "Extras", 1, "Crisp lentil wafer"),
      M("pelita", 13, "Acar", "Extras", 1, "Pickled vegetables"),
      // Line Clear
      M("lineclear", 1, "Nasi Kandar Ayam Goreng", "Sets", 13, "Rice, fried chicken, kari dal"),
      M("lineclear", 2, "Nasi Kandar Daging", "Sets", 18, "Rice, beef curry, vegetable"),
      M("lineclear", 3, "Nasi Goreng Kampung", "Sets", 11, "Village style fried rice"),
      M("lineclear", 4, "Ayam Goreng Berempah", "Lauk", 7, "Spiced fried chicken"),
      M("lineclear", 5, "Udang Goreng", "Lauk", 12, "Fried prawns"),
      M("lineclear", 6, "Sotong Goreng", "Lauk", 9, "Fried squid"),
      M("lineclear", 7, "Ikan Selar", "Lauk", 7, "Fried scad"),
      M("lineclear", 8, "Kari Dal", "Sayur", 2.5, "Lentil curry"),
      M("lineclear", 9, "Sayur Campur", "Sayur", 2.5, "Mixed vegetables"),
      M("lineclear", 10, "Peria Goreng", "Sayur", 3, "Fried bitter gourd"),
      M("lineclear", 11, "Telur Separuh Masak", "Extras", 1.5, "Half boiled egg"),
      M("lineclear", 12, "Papadom", "Extras", 1, "Crisp lentil wafer"),
      // Kassim Mustafa
      M("kassim", 1, "Nasi Kandar Kambing Kurma", "Sets", 19, "Rice, mutton kurma, vegetable"),
      M("kassim", 2, "Nasi Kandar Ayam Merah", "Sets", 14, "Rice, red chicken curry, vegetable"),
      M("kassim", 3, "Ayam Merah", "Lauk", 7, "Red chilli chicken"),
      M("kassim", 4, "Ikan Bawal", "Lauk", 9, "Pomfret in tamarind curry"),
      M("kassim", 5, "Daging Kurma", "Lauk", 13, "Beef kurma"),
      M("kassim", 6, "Kari Hijau", "Sayur", 2.5, "Green vegetable curry"),
      M("kassim", 7, "Sayur Lodeh", "Sayur", 3, "Vegetables in coconut gravy"),
      M("kassim", 8, "Sambal", "Extras", 1, "Extra sambal"),
      M("kassim", 9, "Papadom", "Extras", 1, "Crisp lentil wafer")
    ];
  }
  function buildSeed(now = Date.now()) {
    const pw = "pass1234";
    const users = [
      { id: "u-ali", role: "customer", name: "Ali bin Abu", email: "ali@kandargo.my", password: pw, phone: "012-3456789", address: "No. 12, Jalan Melawati 3, Taman Melawati, 53100 Kuala Lumpur", lat: 3.2093, lng: 101.7514 },
      { id: "u-nur", role: "customer", name: "Nurul Aina", email: "nurul@kandargo.my", password: pw, phone: "013-9988776", address: "8, Jalan SS 15/4, Subang Jaya, 47500 Selangor", lat: 3.0733, lng: 101.5875 },
      { id: "u-pelita", role: "vendor", name: "Pelita Kitchen", email: "pelita@kandargo.my", password: pw, phone: "04-2615000" },
      { id: "u-lineclear", role: "vendor", name: "Line Clear Kitchen", email: "lineclear@kandargo.my", password: pw, phone: "04-2612000" },
      { id: "u-kassim", role: "vendor", name: "Kassim Kitchen", email: "kassim@kandargo.my", password: pw, phone: "04-2619000" },
      { id: "u-zaki", role: "rider", name: "Ahmad Zaki", email: "zaki@kandargo.my", password: pw, phone: "011-2233445" },
      { id: "u-muthu", role: "rider", name: "Muthu Kumar", email: "muthu@kandargo.my", password: pw, phone: "011-5566778" },
      { id: "u-zul", role: "rider", name: "Zulkifli Hassan", email: "zul@kandargo.my", password: pw, phone: "011-8899001" },
      { id: "u-admin", role: "admin", name: "KandarGo Admin", email: "admin@kandargo.my", password: pw, phone: "03-20001111" }
    ];
    const vendors = [
      { id: "pelita", userId: "u-pelita", name: "Nasi Kandar Pelita", area: "Jalan Masjid Kapitan Keling", city: "George Town, Penang", lat: 5.4173, lng: 100.3376, rating: 4.6, reviews: 987, prep: "25\u201335 min", tag: "North Indian style", blurb: "Rich masala gravies and charcoal tandoori chicken." },
      { id: "lineclear", userId: "u-lineclear", name: "Nasi Kandar Line Clear", area: "Penang Road", city: "George Town, Penang", lat: 5.4194, lng: 100.3318, rating: 4.8, reviews: 1243, prep: "20\u201330 min", tag: "Late-night legend", blurb: "Famous for its banjir gravy poured over everything." },
      { id: "kassim", userId: "u-kassim", name: "Kassim Mustafa", area: "Chulia Street", city: "George Town, Penang", lat: 5.416, lng: 100.339, rating: 4.7, reviews: 2104, prep: "30\u201340 min", tag: "Since the 1950s", blurb: "Slow-cooked heritage curries with layered spice." }
    ];
    const riders = [
      { userId: "u-zaki", vehicle: "Toyota Hilux", plate: "VNE 4521", online: true, lat: 5.4164, lng: 100.3327, rating: 4.9, trips: 142 },
      { userId: "u-muthu", vehicle: "Isuzu D-Max", plate: "PEN 5678", online: true, lat: 5.2945, lng: 100.2593, rating: 4.7, trips: 98 },
      { userId: "u-zul", vehicle: "Nissan Navara", plate: "WA 9012", online: false, lat: 5.3991, lng: 100.3638, rating: 4.8, trips: 115 }
    ];
    const menu = buildMenu();
    const byId = Object.fromEntries(menu.map((m) => [m.id, m]));
    const cust = Object.fromEntries(users.map((u) => [u.id, u]));
    const lines = (pairs) => {
      const items2 = pairs.map(([id, q]) => ({ menuId: id, name: byId[id].name, qty: q, price: byId[id].price }));
      const subtotal = round2(items2.reduce((s, i) => s + i.qty * i.price, 0));
      return { items: items2, subtotal, fee: DELIVERY_FEE, total: round2(subtotal + DELIVERY_FEE) };
    };
    const mkOrder = (id, customerId, vendorId, pairs, createdAt, status, extra = {}) => {
      const u = cust[customerId];
      const paidAt = createdAt + 2 * MIN;
      return {
        id,
        customerId,
        vendorId,
        ...lines(pairs),
        note: "",
        address: u.address,
        dest: { lat: u.lat, lng: u.lng },
        status,
        paymentMethod: "ewallet",
        paymentStatus: "Successful",
        paymentId: "PAY-" + id.slice(3) + "7",
        qrToken: "K" + id.slice(3).padStart(2, "0") + "X7M",
        riderId: null,
        awaitingRider: false,
        createdAt,
        paidAt,
        completedAt: null,
        outAt: null,
        history: [],
        ...extra
      };
    };
    const rnd = rng(2026);
    const N = 39;
    const times = Array.from({ length: N }, () => now - 3 * DAY - rnd() * 60 * DAY).sort((a, b) => a - b);
    const orders = [];
    const feedback = [];
    const fbIdx = [4, 9, 14, 20, 27, 33];
    const fbText = [
      ["Packaging kept the rice hot even after the long trip. Impressive.", 5, "Thank you! We pack every interstate order in insulated boxes."],
      ["Good taste, but the delivery arrived about 40 minutes later than the estimate.", 3, "Sorry about the delay. We are adding more riders on the PLUS route."],
      ["The sotong hitam was perfect. Rider was polite and called before arriving.", 5, "Glad you enjoyed it, we will pass your compliment to our rider."],
      ["Rice was slightly cold when it arrived. Gravy still tasted great.", 3, ""],
      ["Missing papadom that I paid for. Please check orders before dispatch.", 2, ""],
      ["Nasi Kandar arrived warm and the delivery can be considered quick for interstate delivery.", 5, ""]
    ];
    for (let i = 0; i < N; i++) {
      const vendor = vendors[Math.floor(rnd() * 3)];
      const vm = menu.filter((m) => m.vendorId === vendor.id && m.available);
      const sets = vm.filter((m) => m.category === "Sets");
      const extras = vm.filter((m) => m.category === "Extras");
      const pairs = [[sets[Math.floor(rnd() * sets.length)].id, 1 + Math.floor(rnd() * 2)]];
      if (rnd() < 0.6) pairs.push([extras[Math.floor(rnd() * extras.length)].id, 1]);
      const customerId = i === 33 || rnd() < 0.35 ? "u-ali" : "u-nur";
      const createdAt = times[i];
      const o = mkOrder(`KG-${61 + i}`, customerId, vendor.id, pairs, createdAt, "COMPLETED");
      o.riderId = riders[Math.floor(rnd() * 3)].userId;
      o.completedAt = o.paidAt + (190 + rnd() * 80) * MIN;
      o.outAt = o.paidAt + 60 * MIN;
      o.history = [
        { status: "PENDING_PAYMENT", at: createdAt },
        { status: "PAID", at: o.paidAt },
        { status: "RECEIVED", at: o.paidAt + 4 * MIN },
        { status: "PREPARING", at: o.paidAt + 6 * MIN },
        { status: "READY_FOR_DELIVERY", at: o.paidAt + 35 * MIN },
        { status: "ASSIGNED", at: o.paidAt + 36 * MIN },
        { status: "OUT_FOR_DELIVERY", at: o.outAt },
        { status: "ARRIVED", at: o.completedAt - 5 * MIN },
        { status: "COMPLETED", at: o.completedAt }
      ];
      const k = fbIdx.indexOf(i);
      if (k >= 0) {
        const [comment, rating, reply] = fbText[k];
        const id = "FB-" + String(7 + k).padStart(3, "0");
        feedback.push({ id, orderId: o.id, customerId, customerName: cust[customerId].name, rating, comment, reply, createdAt: o.completedAt + 30 * MIN, repliedAt: reply ? o.completedAt + 5 * 60 * MIN : null });
        o.feedbackId = id;
      }
      orders.push(o);
    }
    const o100 = mkOrder("KG-100", "u-ali", "lineclear", [["m-lineclear-1", 2], ["m-lineclear-12", 1]], now - 2 * DAY, "COMPLETED");
    o100.riderId = "u-zaki";
    o100.outAt = o100.paidAt + 50 * MIN;
    o100.completedAt = o100.paidAt + 232 * MIN;
    o100.history = [{ status: "PENDING_PAYMENT", at: o100.createdAt }, { status: "PAID", at: o100.paidAt }, { status: "COMPLETED", at: o100.completedAt }];
    orders.push(o100);
    const o101 = mkOrder("KG-101", "u-ali", "pelita", [["m-pelita-1", 2], ["m-pelita-11", 1]], now - 7 * MIN, "PAID", { note: "Kuah campur banjir, extra telur masin", qrToken: "K4F7Q2" });
    o101.history = [{ status: "PENDING_PAYMENT", at: o101.createdAt }, { status: "PAID", at: o101.paidAt }];
    const o102 = mkOrder("KG-102", "u-nur", "pelita", [["m-pelita-2", 1], ["m-pelita-8", 1]], now - 40 * MIN, "PREPARING", { paymentMethod: "card", qrToken: "N8P3R5" });
    o102.history = [{ status: "PENDING_PAYMENT", at: o102.createdAt }, { status: "PAID", at: o102.paidAt }, { status: "RECEIVED", at: o102.paidAt + 2 * MIN }, { status: "PREPARING", at: o102.paidAt + 4 * MIN }];
    orders.push(o101, o102);
    return {
      users,
      vendors,
      riders,
      menu,
      orders,
      feedback,
      notifications: [],
      settings: { failNextPayment: false }
    };
  }

  // src/store/store.js
  var KEY = "kandargo.frontend.v1";
  var state = null;
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? JSON.parse(raw) : null;
  } catch (e) {
    state = null;
  }
  if (!state || !state.users) state = buildSeed();
  var listeners = /* @__PURE__ */ new Set();
  var emit = () => listeners.forEach((l) => l());
  var persist = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
    }
  };
  var getState = () => state;
  var subscribe = (l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };
  function mutate(fn) {
    const draft = JSON.parse(JSON.stringify(state));
    const result = fn(draft);
    state = draft;
    persist();
    emit();
    return result;
  }
  function replaceState(next) {
    state = next;
    persist();
    emit();
  }
  if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
      if (e.key === KEY && e.newValue) {
        state = JSON.parse(e.newValue);
        emit();
      }
    });
  }
  var useDB = () => (0, import_react.useSyncExternalStore)(subscribe, getState);

  // src/components/ui.jsx
  var import_react3 = __toESM(require_react());

  // src/components/Icon.jsx
  var import_react2 = __toESM(require_react());
  var P = {
    home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
    receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
    cart: "M3 4h2l2.4 11h10.2L20 7H6.2M9 20.5a.5.5 0 100-1 .5.5 0 000 1zM17 20.5a.5.5 0 100-1 .5.5 0 000 1z",
    user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6",
    search: "M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5",
    check: "M5 12.5l4.5 4.5L19 7",
    x: "M6 6l12 12M18 6L6 18",
    bell: "M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 21h4",
    truck: "M2 6h11v10H2zM13 9h4l4 4v3h-8zM6.5 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM17.5 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z",
    store: "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    chat: "M4 5h16v11H9l-5 4z",
    qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-4M14 18h2v2",
    pin: "M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
    clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
    star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
    power: "M12 3v9M6.3 6.3a8 8 0 1011.4 0",
    logout: "M10 4H5v16h5M15 8l4 4-4 4M19 12H9",
    nav: "M3 11l18-8-8 18-2-8z",
    print: "M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z",
    edit: "M4 20h4L19 9l-4-4L4 16z",
    tool: "M14 6a4 4 0 005 5l-9 9a2 2 0 01-3-3z",
    back: "M15 6l-6 6 6 6",
    chevron: "M9 6l6 6-6 6",
    volume: "M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6",
    mute: "M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6",
    card: "M3 6h18v12H3zM3 10h18M7 15h3",
    wallet: "M3 7h16v12H3zM3 7l2-3h12M16 13h3",
    dot: "M12 12m-2 0a2 2 0 104 0 2 2 0 10-4 0"
  };
  function Icon({ name, size = 20, fill = false, className = "" }) {
    return /* @__PURE__ */ import_react2.default.createElement(
      "svg",
      {
        className: "icon " + className,
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: fill ? "currentColor" : "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true"
      },
      /* @__PURE__ */ import_react2.default.createElement("path", { d: P[name] || P.dot })
    );
  }

  // src/lib/stateMachine.js
  var LABEL = {
    PENDING_PAYMENT: "Awaiting payment",
    PAID: "Paid",
    RECEIVED: "Order received",
    PREPARING: "Preparing",
    READY_FOR_DELIVERY: "Ready for delivery",
    ASSIGNED: "Rider assigned",
    OUT_FOR_DELIVERY: "Out for delivery",
    ARRIVED: "Arrived",
    COMPLETED: "Completed",
    REJECTED: "Rejected"
  };
  var TONE = {
    PENDING_PAYMENT: "muted",
    PAID: "info",
    RECEIVED: "info",
    PREPARING: "warn",
    READY_FOR_DELIVERY: "warn",
    ASSIGNED: "info",
    OUT_FOR_DELIVERY: "accent",
    ARRIVED: "accent",
    COMPLETED: "ok",
    REJECTED: "bad"
  };
  var NEXT = {
    PENDING_PAYMENT: ["PAID"],
    PAID: ["RECEIVED", "REJECTED"],
    RECEIVED: ["PREPARING"],
    PREPARING: ["READY_FOR_DELIVERY"],
    READY_FOR_DELIVERY: ["ASSIGNED"],
    ASSIGNED: ["OUT_FOR_DELIVERY"],
    OUT_FOR_DELIVERY: ["ARRIVED"],
    ARRIVED: ["COMPLETED"]
  };
  var canMove = (from, to) => (NEXT[from] || []).includes(to);
  var RIDER_TASK = ["ASSIGNED", "OUT_FOR_DELIVERY", "ARRIVED"];
  var isActive = (s) => s !== "COMPLETED" && s !== "REJECTED";
  var STEPS = [
    ["PAID", "Payment confirmed"],
    ["RECEIVED", "Vendor accepted"],
    ["PREPARING", "Being prepared"],
    ["READY_FOR_DELIVERY", "Ready for pickup"],
    ["ASSIGNED", "Rider assigned"],
    ["OUT_FOR_DELIVERY", "On the way"],
    ["ARRIVED", "Rider has arrived"],
    ["COMPLETED", "Delivered"]
  ];
  var stepIndex = (status) => STEPS.findIndex(([k]) => k === status);

  // src/lib/toast.js
  var items = [];
  var nextId = 0;
  var subs = /* @__PURE__ */ new Set();
  var emit2 = () => subs.forEach((f) => f());
  function toast(text, tone = "ok") {
    const t = { id: ++nextId, text, tone };
    items = [...items, t];
    emit2();
    setTimeout(() => {
      items = items.filter((x) => x.id !== t.id);
      emit2();
    }, 4200);
  }
  var subscribeToasts = (f) => {
    subs.add(f);
    return () => subs.delete(f);
  };
  var getToasts = () => items;

  // src/components/ui.jsx
  var Brand = ({ size }) => /* @__PURE__ */ import_react3.default.createElement("span", { className: "brand", style: size ? { fontSize: size } : void 0 }, "Kandar", /* @__PURE__ */ import_react3.default.createElement("b", null, "Go"));
  function Button({ variant = "primary", size, icon, block, className = "", children, ...rest }) {
    const cls = ["btn", "btn--" + variant, size === "sm" && "btn--sm", block && "btn--block", className].filter(Boolean).join(" ");
    return /* @__PURE__ */ import_react3.default.createElement("button", { className: cls, type: "button", ...rest }, icon && /* @__PURE__ */ import_react3.default.createElement(Icon, { name: icon, size: size === "sm" ? 16 : 18 }), children);
  }
  var Pill = ({ tone = "muted", children }) => /* @__PURE__ */ import_react3.default.createElement("span", { className: "pill pill--" + tone }, children);
  var StatusPill = ({ status }) => /* @__PURE__ */ import_react3.default.createElement(Pill, { tone: TONE[status] || "muted" }, LABEL[status] || status);
  function Stars({ value = 0, onChange, size = 18 }) {
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "stars" + (onChange ? " stars--input" : ""), "aria-label": `${value} out of 5` }, [1, 2, 3, 4, 5].map((i) => {
      const on = i <= Math.round(value);
      const star = /* @__PURE__ */ import_react3.default.createElement(Icon, { name: "star", size, fill: on, className: on ? "star is-on" : "star" });
      return onChange ? /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", key: i, onClick: () => onChange(i), "aria-label": `${i} star` }, star) : /* @__PURE__ */ import_react3.default.createElement("span", { key: i }, star);
    }));
  }
  var Field = ({ label, hint, children }) => /* @__PURE__ */ import_react3.default.createElement("label", { className: "field" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "field__label" }, label), children, hint && /* @__PURE__ */ import_react3.default.createElement("span", { className: "field__hint" }, hint));
  var Notice = ({ tone = "info", children }) => /* @__PURE__ */ import_react3.default.createElement("div", { className: "notice notice--" + tone, role: "status" }, children);
  var Empty = ({ icon = "receipt", title, text, children }) => /* @__PURE__ */ import_react3.default.createElement("div", { className: "empty" }, /* @__PURE__ */ import_react3.default.createElement(Icon, { name: icon, size: 30 }), /* @__PURE__ */ import_react3.default.createElement("h3", null, title), text && /* @__PURE__ */ import_react3.default.createElement("p", null, text), children);
  function Modal({ title, children, onClose }) {
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "modal", role: "dialog", "aria-modal": "true", onClick: onClose }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "modal__box", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react3.default.createElement("h3", null, title), children));
  }
  var Switch = ({ on, onChange, label }) => /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": label, className: "switch" + (on ? " is-on" : ""), onClick: () => onChange(!on) }, /* @__PURE__ */ import_react3.default.createElement("span", null));
  var Stepper = ({ value, onMinus, onPlus }) => /* @__PURE__ */ import_react3.default.createElement("span", { className: "stepper" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", onClick: onMinus, "aria-label": "Remove one" }, /* @__PURE__ */ import_react3.default.createElement(Icon, { name: "minus", size: 16 })), /* @__PURE__ */ import_react3.default.createElement("b", null, value), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", onClick: onPlus, "aria-label": "Add one" }, /* @__PURE__ */ import_react3.default.createElement(Icon, { name: "plus", size: 16 })));
  function Toasts() {
    const items2 = (0, import_react3.useSyncExternalStore)(subscribeToasts, getToasts);
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "toasts", "aria-live": "polite" }, items2.map((t) => /* @__PURE__ */ import_react3.default.createElement("div", { key: t.id, className: "toast toast--" + t.tone }, t.text)));
  }
  var OrderLines = ({ order }) => /* @__PURE__ */ import_react3.default.createElement("ul", { className: "lines" }, order.items.map((i) => /* @__PURE__ */ import_react3.default.createElement("li", { key: i.menuId }, /* @__PURE__ */ import_react3.default.createElement("span", null, i.qty, " \xD7 ", i.name), /* @__PURE__ */ import_react3.default.createElement("span", null, (i.qty * i.price).toFixed(2)))));

  // src/components/hooks.js
  var import_react4 = __toESM(require_react());

  // src/lib/sound.js
  var enabled = true;
  var ctx = null;
  var setSound = (v) => {
    enabled = v;
  };
  var soundOn = () => enabled;
  function beep() {
    if (!enabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = ctx || new AC();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.setValueAtTime(1e-4, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + 0.45);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.5);
    } catch (e) {
    }
  }

  // src/components/hooks.js
  function useNow(ms = 1e3) {
    const [now, setNow] = (0, import_react4.useState)(Date.now());
    (0, import_react4.useEffect)(() => {
      const t = setInterval(() => setNow(Date.now()), ms);
      return () => clearInterval(t);
    }, [ms]);
    return now;
  }
  function useNotifier(user) {
    const db = useDB();
    const seen = (0, import_react4.useRef)(null);
    const uid2 = user && user.id;
    (0, import_react4.useEffect)(() => {
      if (!uid2) {
        seen.current = null;
        return;
      }
      const mine = db.notifications.filter((n) => n.toUserId === uid2);
      if (!seen.current || seen.current.uid !== uid2) {
        seen.current = { uid: uid2, ids: new Set(mine.map((n) => n.id)) };
        return;
      }
      mine.forEach((n) => {
        if (seen.current.ids.has(n.id)) return;
        seen.current.ids.add(n.id);
        toast(n.text, "info");
        if (user.role === "vendor" || user.role === "rider") beep();
      });
    }, [db.notifications, uid2]);
  }

  // src/screens/auth/AuthScreen.jsx
  var import_react5 = __toESM(require_react());

  // src/lib/geo.js
  function haversine(a, b) {
    const R = 6371, rad = (d) => d * Math.PI / 180;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  // src/lib/format.js
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var rm = (n) => "RM " + Number(n || 0).toFixed(2);
  function fmtDate(ts) {
    const d = new Date(ts);
    return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }
  function fmtTime(ts) {
    const d = new Date(ts);
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, "0");
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${m} ${ap}`;
  }
  var fmtDateTime = (ts) => `${fmtDate(ts)}, ${fmtTime(ts)}`;
  function ago(ts) {
    const s = Math.floor((Date.now() - ts) / 1e3);
    if (s < 60) return "just now";
    const m = Math.floor(s / 60);
    if (m < 60) return m + " min ago";
    const h = Math.floor(m / 60);
    if (h < 24) return h + " h ago";
    return Math.floor(h / 24) + " d ago";
  }
  function fmtDuration(min) {
    if (!isFinite(min) || min <= 0) return "\u2014";
    const h = Math.floor(min / 60);
    const m = Math.round(min % 60);
    return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
  }
  var isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || "");
  var monthKey = (ts) => {
    const d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  };
  var monthLabel = (key) => {
    const [y, m] = key.split("-");
    return MONTHS[+m - 1] + " " + y;
  };
  var toInputDate = (ts) => {
    const d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  var formatToken = (t) => t ? t.slice(0, 3) + "-" + t.slice(3) : "";

  // src/store/actions.js
  var ok = (message, extra = {}) => ({ ok: true, message, ...extra });
  var fail = (message, extra = {}) => ({ ok: false, message, ...extra });
  var uid = (p) => p + "-" + Math.random().toString(36).slice(2, 8);
  var TOKEN_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  var makeToken = () => Array.from({ length: 6 }, () => TOKEN_CHARS[Math.floor(Math.random() * TOKEN_CHARS.length)]).join("");
  var normToken = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  function notify(d, toUserId, text, orderId) {
    d.notifications.push({ id: uid("n"), toUserId, text, orderId, at: Date.now() });
    if (d.notifications.length > 150) d.notifications.splice(0, d.notifications.length - 150);
  }
  function move(d, order, to) {
    if (!canMove(order.status, to)) return false;
    order.status = to;
    order.history.push({ status: to, at: Date.now() });
    return true;
  }
  var riderBusy = (d, id) => d.orders.some((o) => o.riderId === id && RIDER_TASK.includes(o.status));
  function registerAccount({ name, email, password }) {
    name = (name || "").trim();
    email = (email || "").trim().toLowerCase();
    if (!name || !email || !password) return fail("Please complete all required fields");
    if (!isEmail(email)) return fail("Please enter a valid email address");
    if (password.length < 6) return fail("Password must be at least 6 characters");
    if (getState().users.some((u) => u.email === email)) return fail("Email already exists");
    mutate((d) => {
      d.users.push({ id: uid("u"), role: "customer", name, email, password, phone: "", address: "", lat: 3.139, lng: 101.6869 });
    });
    return ok("Account registered successfully");
  }
  function logIn(email, password) {
    const e = (email || "").trim().toLowerCase();
    const user = getState().users.find((u) => u.email === e && u.password === password);
    if (!e || !password || !user) return fail("Invalid login details");
    return ok("Logged in", { user });
  }
  function manageProfile(userId, { name, phone, address }) {
    const user = getState().users.find((u) => u.id === userId);
    const nameOk = (name || "").trim().length > 1;
    const phoneOk = !phone || /^[0-9+\-\s]{9,15}$/.test(phone.trim());
    const addrOk = user && user.role !== "customer" ? true : (address || "").trim().length > 5;
    if (!user || !nameOk || !phoneOk || !addrOk) return fail("Invalid profile information");
    mutate((d) => {
      const u = d.users.find((x) => x.id === userId);
      u.name = name.trim();
      u.phone = (phone || "").trim();
      if (u.role === "customer") u.address = address.trim();
    });
    return ok("Profile updated successfully");
  }
  function placeOrder({ customerId, vendorId, cartItems, deliveryAddress, note }) {
    const d0 = getState();
    const customer = d0.users.find((u) => u.id === customerId);
    if (!customer) return fail("Please log in first");
    if (!cartItems || !cartItems.length) return fail("Your cart is empty");
    const unavailable = [];
    const items2 = [];
    for (const { menuId, qty } of cartItems) {
      const m = d0.menu.find((x) => x.id === menuId && x.vendorId === vendorId);
      if (!m || !m.available) unavailable.push(m ? m.name : menuId);
      else items2.push({ menuId, name: m.name, qty, price: m.price });
    }
    if (unavailable.length) return fail("Some food items are unavailable", { unavailable });
    if (!(deliveryAddress || "").trim()) return fail("Please enter a delivery address");
    const subtotal = round2(items2.reduce((s, i) => s + i.qty * i.price, 0));
    return mutate((d) => {
      const maxNum = Math.max(100, ...d.orders.map((o) => parseInt(o.id.replace("KG-", ""), 10) || 0));
      const id = "KG-" + (maxNum + 1);
      d.orders.push({
        id,
        customerId,
        vendorId,
        items: items2,
        note: (note || "").trim(),
        address: deliveryAddress.trim(),
        dest: { lat: customer.lat || 3.139, lng: customer.lng || 101.6869 },
        subtotal,
        fee: DELIVERY_FEE,
        total: round2(subtotal + DELIVERY_FEE),
        status: "PENDING_PAYMENT",
        paymentMethod: null,
        paymentStatus: "Pending",
        paymentId: null,
        qrToken: null,
        riderId: null,
        awaitingRider: false,
        createdAt: Date.now(),
        paidAt: null,
        completedAt: null,
        outAt: null,
        history: [{ status: "PENDING_PAYMENT", at: Date.now() }]
      });
      return ok("Order saved", { orderId: id });
    });
  }
  var PAYMENT_METHODS = [
    ["ewallet", "eWallet", "Touch 'n Go, GrabPay, Boost"],
    ["banking", "Online banking", "FPX - Maybank2u, CIMB Clicks, Public Bank"],
    ["card", "Credit / debit card", "Visa, Mastercard"]
  ];
  function selectPaymentMethod(method) {
    if (!PAYMENT_METHODS.some(([k]) => k === method)) return fail("Please select a valid payment method");
    return ok("Payment method selected");
  }
  function processPayment(orderId, paymentMethod, paymentAmount) {
    return mutate((d) => {
      const o = d.orders.find((x) => x.id === orderId);
      if (!o || o.status !== "PENDING_PAYMENT") return fail("Order not found");
      if (Math.abs(paymentAmount - o.total) > 1e-3) return fail("Payment failed. Please try again");
      if (d.settings.failNextPayment) {
        d.settings.failNextPayment = false;
        o.paymentStatus = "Failed";
        return fail("Payment failed. Please try again");
      }
      o.paymentMethod = paymentMethod;
      o.paymentStatus = "Successful";
      o.paymentId = "PAY-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      o.paidAt = Date.now();
      o.qrToken = makeToken();
      move(d, o, "PAID");
      const vendor = d.vendors.find((v) => v.id === o.vendorId);
      notify(d, vendor.userId, `New paid order ${o.id} \xB7 RM ${o.total.toFixed(2)}`, o.id);
      return ok("Payment successful", { paymentId: o.paymentId });
    });
  }
  function generateReceipt(orderId, paymentId) {
    const d = getState();
    const o = d.orders.find((x) => x.id === orderId);
    if (!o || o.paymentStatus !== "Successful" || paymentId && o.paymentId !== paymentId) return fail("Receipt cannot be generated");
    const vendor = d.vendors.find((v) => v.id === o.vendorId);
    return ok("Receipt generated", { receipt: { no: "RC-" + o.id.slice(3) + "-" + o.paymentId.slice(-4), order: o, vendor } });
  }
  function receiveOrder(orderId, accept) {
    return mutate((d) => {
      const o = d.orders.find((x) => x.id === orderId);
      if (!o) return fail("Order not found");
      if (o.paymentStatus !== "Successful") return fail("Payment has not been confirmed");
      if (accept) {
        if (!move(d, o, "RECEIVED")) return fail("Order is not waiting for confirmation");
        notify(d, o.customerId, `The vendor accepted order ${o.id}.`, o.id);
        return ok("Order Accepted");
      }
      if (!move(d, o, "REJECTED")) return fail("Order is not waiting for confirmation");
      o.refundDue = true;
      notify(d, o.customerId, `The vendor could not accept order ${o.id}. A refund will be arranged.`, o.id);
      return ok("Order rejected. Customer notified");
    });
  }
  function updatePreparationStatus(orderId, preparationStatus) {
    return mutate((d) => {
      const o = d.orders.find((x) => x.id === orderId);
      if (!o) return fail("Order not found");
      if (preparationStatus === "Preparing") {
        if (!move(d, o, "PREPARING")) return fail("Order cannot be moved to Preparing");
        notify(d, o.customerId, `Your order ${o.id} is being prepared.`, o.id);
        return ok("Preparation status updated");
      }
      if (preparationStatus === "Ready") {
        if (!move(d, o, "READY_FOR_DELIVERY")) return fail("Order cannot be marked ready");
        notify(d, o.customerId, `Your order ${o.id} is ready and waiting for a rider.`, o.id);
        const r = assignInto(d, o);
        return ok("Preparation status updated", { assignment: r });
      }
      return fail("Order cannot be moved to that status");
    });
  }
  function manageMenu({ vendorId, item }) {
    const d0 = getState();
    if (!d0.vendors.some((v) => v.id === vendorId)) return fail("Access denied");
    const price = Number(item.price);
    if (!(item.name || "").trim() || !(price > 0 && price <= 500) || !["Sets", "Lauk", "Sayur", "Extras"].includes(item.category)) {
      return fail("Please enter a name, a category and a price above RM 0");
    }
    return mutate((d) => {
      const existing = item.id && d.menu.find((m) => m.id === item.id && m.vendorId === vendorId);
      if (existing) {
        Object.assign(existing, { name: item.name.trim(), category: item.category, price: round2(price), desc: (item.desc || "").trim(), available: !!item.available });
        return ok("Menu updated successfully");
      }
      d.menu.push({ id: uid("m"), vendorId, name: item.name.trim(), category: item.category, price: round2(price), desc: (item.desc || "").trim(), available: item.available !== false });
      return ok("New menu item added");
    });
  }
  function setItemAvailability(menuId, available) {
    mutate((d) => {
      const m = d.menu.find((x) => x.id === menuId);
      if (m) m.available = available;
    });
    return ok("Menu updated successfully");
  }
  function assignInto(d, order) {
    if (order.status !== "READY_FOR_DELIVERY") return fail("Order is not ready for delivery");
    const vendor = d.vendors.find((v) => v.id === order.vendorId);
    const free = d.riders.filter((r) => r.online && !riderBusy(d, r.userId));
    if (!free.length) {
      order.awaitingRider = true;
      return fail("No available rider at the moment");
    }
    free.sort((a, b) => haversine(a, vendor) - haversine(b, vendor));
    const rider = free[0];
    const riderUser = d.users.find((u) => u.id === rider.userId);
    order.riderId = rider.userId;
    order.awaitingRider = false;
    move(d, order, "ASSIGNED");
    notify(d, rider.userId, `New delivery task ${order.id}: ${vendor.name} \u2192 ${order.address.split(",")[0]}`, order.id);
    notify(d, order.customerId, `${riderUser.name} will deliver your order ${order.id}.`, order.id);
    notify(d, vendor.userId, `${riderUser.name} was assigned to ${order.id}.`, order.id);
    return ok("Delivery task assigned", { riderName: riderUser.name });
  }
  function assignDeliveryTask(orderId) {
    return mutate((d) => {
      const o = d.orders.find((x) => x.id === orderId);
      if (!o) return fail("Order not found");
      return assignInto(d, o);
    });
  }
  function setRiderAvailability(riderId, online) {
    return mutate((d) => {
      const r = d.riders.find((x) => x.userId === riderId);
      if (!r) return fail("Rider not found");
      if (!online && riderBusy(d, riderId)) return fail("Finish your current delivery before going offline");
      r.online = online;
      if (online) {
        d.orders.filter((o) => o.status === "READY_FOR_DELIVERY" && o.awaitingRider).sort((a, b) => a.createdAt - b.createdAt).forEach((o) => assignInto(d, o));
      }
      return ok(online ? "You are online" : "You are offline");
    });
  }
  function updateDeliveryStatus(orderId, riderId, deliveryStatus) {
    return mutate((d) => {
      const o = d.orders.find((x) => x.id === orderId);
      if (!o || o.riderId !== riderId) return fail("Access denied");
      if (deliveryStatus === "OUT_FOR_DELIVERY") {
        if (!move(d, o, "OUT_FOR_DELIVERY")) return fail("Task cannot be started");
        o.outAt = Date.now();
        notify(d, o.customerId, `Your order ${o.id} is out for delivery.`, o.id);
      } else if (deliveryStatus === "ARRIVED") {
        if (!move(d, o, "ARRIVED")) return fail("Task is not out for delivery");
        notify(d, o.customerId, `Your rider has arrived. Show the QR code for order ${o.id}.`, o.id);
      } else return fail("Unknown delivery status");
      return ok("Delivery status updated");
    });
  }
  function verifyDelivery(orderId, riderId, qrCode) {
    return mutate((d) => {
      const o = d.orders.find((x) => x.id === orderId);
      if (!o || o.riderId !== riderId) return fail("Access denied");
      if (o.status !== "ARRIVED") return fail("Mark yourself as arrived before scanning");
      if (!normToken(qrCode) || normToken(qrCode) !== normToken(o.qrToken)) return fail("QR verification failed. Please retry.");
      move(d, o, "COMPLETED");
      o.completedAt = Date.now();
      const r = d.riders.find((x) => x.userId === riderId);
      if (r) r.trips += 1;
      notify(d, o.customerId, `Delivery completed for ${o.id}. Enjoy your meal!`, o.id);
      return ok("Delivery Completed");
    });
  }
  function submitFeedback({ customerId, orderId, rating, comments }) {
    const d0 = getState();
    const o = d0.orders.find((x) => x.id === orderId && x.customerId === customerId);
    if (!o || o.status !== "COMPLETED") return fail("Feedback is available after order completion");
    if (!(Number.isInteger(rating) && rating >= 1 && rating <= 5)) return fail("Please select a valid rating");
    if (o.feedbackId) return fail("Feedback was already submitted for this order");
    return mutate((d) => {
      const order = d.orders.find((x) => x.id === orderId);
      const u = d.users.find((x) => x.id === customerId);
      const n = 1 + Math.max(0, ...d.feedback.map((f) => parseInt(f.id.replace("FB-", ""), 10) || 0));
      const id = "FB-" + String(n).padStart(3, "0");
      d.feedback.push({ id, orderId, customerId, customerName: u.name, rating, comment: (comments || "").trim(), reply: "", createdAt: Date.now(), repliedAt: null });
      order.feedbackId = id;
      const admin = d.users.find((x) => x.role === "admin");
      if (admin) notify(d, admin.id, `New ${rating}\u2605 feedback from ${u.name} (${orderId}).`, orderId);
      return ok("Feedback submitted successfully");
    });
  }
  function replyToFeedback(feedbackId, text) {
    if (!(text || "").trim()) return fail("Please write a reply before submitting");
    return mutate((d) => {
      const f = d.feedback.find((x) => x.id === feedbackId);
      if (!f) return fail("No feedback found");
      f.reply = text.trim();
      f.repliedAt = Date.now();
      notify(d, f.customerId, `The KandarGo team replied to your feedback on ${f.orderId}.`, f.orderId);
      return ok("Reply sent and feedback updated");
    });
  }
  function generateReports({ reportType, startDate, endDate }) {
    const s = (/* @__PURE__ */ new Date(startDate + "T00:00:00")).getTime();
    const e = (/* @__PURE__ */ new Date(endDate + "T23:59:59")).getTime();
    if (!startDate || !endDate || isNaN(s) || isNaN(e) || s > e) return fail("Invalid date range");
    const d = getState();
    const inRange = d.orders.filter((o) => o.createdAt >= s && o.createdAt <= e);
    const paid = inRange.filter((o) => o.paymentStatus === "Successful" && o.status !== "REJECTED");
    const done = paid.filter((o) => o.status === "COMPLETED" && o.completedAt);
    const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
    const mm = {};
    paid.forEach((o) => {
      const k = monthKey(o.createdAt);
      mm[k] = mm[k] || { orders: 0, revenue: 0 };
      mm[k].orders++;
      mm[k].revenue = round2(mm[k].revenue + o.total);
    });
    const monthly = Object.keys(mm).sort().map((k) => ({ key: k, label: monthLabel(k), ...mm[k] }));
    const vendors = d.vendors.map((v) => {
      const mine = paid.filter((o) => o.vendorId === v.id);
      return { name: v.name, orders: mine.length, revenue: round2(mine.reduce((a, o) => a + o.total, 0)) };
    });
    const riderStats = d.riders.map((r) => {
      const mine = done.filter((o) => o.riderId === r.userId);
      return { name: d.users.find((u) => u.id === r.userId).name, deliveries: mine.length, avgMin: avg(mine.map((o) => (o.completedAt - o.paidAt) / 6e4)) };
    });
    const fb = d.feedback.filter((f) => f.createdAt >= s && f.createdAt <= e);
    return ok("Report generated", {
      data: {
        reportType,
        startDate,
        endDate,
        generatedAt: Date.now(),
        totalRevenue: round2(paid.reduce((a, o) => a + o.total, 0)),
        orderCount: paid.length,
        activeOrders: paid.filter((o) => o.status !== "COMPLETED").length,
        workers: { total: d.riders.length, online: d.riders.filter((r) => r.online).length },
        avgDeliveryMin: avg(done.map((o) => (o.completedAt - o.paidAt) / 6e4)),
        monthly,
        vendors,
        riderStats,
        feedback: { count: fb.length, avg: avg(fb.map((f) => f.rating)), unreplied: fb.filter((f) => !f.reply).length }
      }
    });
  }
  function setFailNextPayment(v) {
    mutate((d) => {
      d.settings.failNextPayment = !!v;
    });
  }
  function resetDemoData() {
    replaceState(buildSeed());
  }

  // src/screens/auth/AuthScreen.jsx
  var SHORTCUTS = [["Customer", "u-ali"], ["Vendor", "u-pelita"], ["Rider", "u-zaki"], ["Admin", "u-admin"]];
  function AuthScreen({ onSignIn }) {
    const [mode, setMode] = (0, import_react5.useState)("login");
    const [form, setForm] = (0, import_react5.useState)({ name: "", email: "", password: "" });
    const [msg, setMsg] = (0, import_react5.useState)(null);
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
    function submit(e) {
      e.preventDefault();
      if (mode === "login") {
        const r = logIn(form.email, form.password);
        if (!r.ok) return setMsg({ tone: "bad", text: r.message });
        onSignIn(r.user.id);
      } else {
        const r = registerAccount(form);
        if (!r.ok) return setMsg({ tone: "bad", text: r.message });
        setMsg({ tone: "ok", text: r.message + ". You can log in now." });
        setMode("login");
        setForm({ name: "", email: form.email, password: "" });
      }
    }
    return /* @__PURE__ */ import_react5.default.createElement("div", { className: "app-phone" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "view" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "view__body auth" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "auth__hero" }, /* @__PURE__ */ import_react5.default.createElement(Brand, { size: 38 }), /* @__PURE__ */ import_react5.default.createElement("p", null, "Penang nasi kandar, delivered across the peninsula.")), /* @__PURE__ */ import_react5.default.createElement("form", { className: "auth__card", onSubmit: submit, noValidate: true }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "tabs" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: mode === "login" ? "is-active" : "", onClick: () => {
      setMode("login");
      setMsg(null);
    } }, "Log in"), /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: mode === "register" ? "is-active" : "", onClick: () => {
      setMode("register");
      setMsg(null);
    } }, "Register")), msg && /* @__PURE__ */ import_react5.default.createElement(Notice, { tone: msg.tone }, msg.text), mode === "register" && /* @__PURE__ */ import_react5.default.createElement(Field, { label: "Full name" }, /* @__PURE__ */ import_react5.default.createElement("input", { className: "input", value: form.name, onChange: set("name"), autoComplete: "name" })), /* @__PURE__ */ import_react5.default.createElement(Field, { label: "Email" }, /* @__PURE__ */ import_react5.default.createElement("input", { className: "input", type: "email", value: form.email, onChange: set("email"), autoComplete: "email" })), /* @__PURE__ */ import_react5.default.createElement(Field, { label: "Password" }, /* @__PURE__ */ import_react5.default.createElement("input", { className: "input", type: "password", value: form.password, onChange: set("password"), autoComplete: "current-password" })), /* @__PURE__ */ import_react5.default.createElement(Button, { type: "submit", block: true }, mode === "login" ? "Log in" : "Create account"), mode === "register" && /* @__PURE__ */ import_react5.default.createElement("p", { className: "small muted" }, "New accounts are customer accounts. Vendors, riders and admins are created by KandarGo.")), /* @__PURE__ */ import_react5.default.createElement("div", { className: "auth__demo" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "eyebrow" }, "Prototype shortcuts"), /* @__PURE__ */ import_react5.default.createElement("div", { className: "shortcuts" }, SHORTCUTS.map(([label, id]) => /* @__PURE__ */ import_react5.default.createElement("button", { key: id, type: "button", onClick: () => onSignIn(id) }, label))), /* @__PURE__ */ import_react5.default.createElement("p", { className: "small muted" }, "Demo accounts use the password ", /* @__PURE__ */ import_react5.default.createElement("b", null, "pass1234"), ", e.g. ali@kandargo.my")))));
  }

  // src/screens/customer/CustomerApp.jsx
  var import_react13 = __toESM(require_react());

  // src/screens/customer/Browse.jsx
  var import_react6 = __toESM(require_react());

  // src/store/selectors.js
  var CATEGORIES = ["Sets", "Lauk", "Sayur", "Extras"];
  function browseMenu(db, { vendorId, category = "All", keyword = "" }) {
    const all = db.menu.filter((m) => m.vendorId === vendorId);
    if (!all.length) return { items: [], message: "No menu available" };
    const k = keyword.trim().toLowerCase();
    const items2 = all.filter((m) => (category === "All" || m.category === category) && (!k || m.name.toLowerCase().includes(k) || (m.desc || "").toLowerCase().includes(k)));
    return { items: items2, message: items2.length ? "" : "No matching food items" };
  }
  var paidValid = (o) => o.paymentStatus === "Successful" && o.status !== "REJECTED";
  function overview(db) {
    const paid = db.orders.filter(paidValid);
    const done = paid.filter((o) => o.status === "COMPLETED" && o.completedAt && o.paidAt);
    const avg = done.length ? done.reduce((s, o) => s + (o.completedAt - o.paidAt) / 6e4, 0) / done.length : 0;
    const active = db.orders.filter((o) => o.paymentStatus === "Successful" && !["COMPLETED", "REJECTED"].includes(o.status));
    const months = [];
    const d = /* @__PURE__ */ new Date();
    for (let i = 5; i >= 0; i--) {
      const x = new Date(d.getFullYear(), d.getMonth() - i, 1);
      const key = x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0");
      months.push({ key, label: monthLabel(key).split(" ")[0], revenue: 0, orders: 0 });
    }
    paid.forEach((o) => {
      const m = months.find((x) => x.key === monthKey(o.createdAt));
      if (m) {
        m.revenue = round2(m.revenue + o.total);
        m.orders++;
      }
    });
    const fbAvg = db.feedback.length ? db.feedback.reduce((s, f) => s + f.rating, 0) / db.feedback.length : 0;
    return {
      totalRevenue: round2(paid.reduce((s, o) => s + o.total, 0)),
      activeOrders: active.length,
      activeList: active,
      avgDeliveryMin: avg,
      ridersOnline: db.riders.filter((r) => r.online).length,
      ridersTotal: db.riders.length,
      months,
      fbAvg,
      fbUnreplied: db.feedback.filter((f) => !f.reply).length
    };
  }

  // src/screens/customer/Browse.jsx
  var CATS = ["All", ...CATEGORIES];
  function Chips({ value, onChange }) {
    return /* @__PURE__ */ import_react6.default.createElement("div", { className: "chips chips--scroll" }, CATS.map((c) => /* @__PURE__ */ import_react6.default.createElement("button", { key: c, type: "button", className: "chip" + (value === c ? " is-active" : ""), onClick: () => onChange(c) }, c)));
  }
  function HomeScreen({ ctx: ctx2 }) {
    const { db, go, user } = ctx2;
    const [q, setQ] = (0, import_react6.useState)("");
    const [cat, setCat] = (0, import_react6.useState)("All");
    const filtering = q.trim() !== "" || cat !== "All";
    const kw = q.trim().toLowerCase();
    const matches = (v) => browseMenu(db, { vendorId: v.id, category: cat, keyword: q }).items.filter((i) => i.available);
    const vendors = db.vendors.filter((v) => !filtering || cat === "All" && v.name.toLowerCase().includes(kw) || matches(v).length > 0);
    const dishes = filtering ? db.vendors.flatMap((v) => matches(v).map((i) => ({ ...i, vendor: v }))) : [];
    const where = (user.address || "Set your address in Account").split(",").slice(0, 2).join(",");
    return /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("header", { className: "topbar" }, /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("div", { className: "eyebrow" }, "Delivering to"), /* @__PURE__ */ import_react6.default.createElement("div", { className: "topbar__title" }, where)), /* @__PURE__ */ import_react6.default.createElement(Brand, null)), /* @__PURE__ */ import_react6.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "pad" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "search" }, /* @__PURE__ */ import_react6.default.createElement(Icon, { name: "search", size: 18 }), /* @__PURE__ */ import_react6.default.createElement("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search vendors or dishes", "aria-label": "Search" })), /* @__PURE__ */ import_react6.default.createElement(Chips, { value: cat, onChange: setCat }), /* @__PURE__ */ import_react6.default.createElement("div", { className: "notice notice--info" }, /* @__PURE__ */ import_react6.default.createElement("b", null, "Interstate delivery."), " Every order travels from Penang to your door. Allow 3 to 4 hours."), /* @__PURE__ */ import_react6.default.createElement("h2", { className: "section__label" }, "Vendors in Penang"), vendors.length === 0 && /* @__PURE__ */ import_react6.default.createElement(Empty, { icon: "search", title: "Nothing matches", text: "Try another dish name or category." }), /* @__PURE__ */ import_react6.default.createElement("div", { className: "stack" }, vendors.map((v) => /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", key: v.id, className: "card vendor", onClick: () => go("vendor", { vendorId: v.id }) }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "vendor__top" }, /* @__PURE__ */ import_react6.default.createElement("h3", null, v.name), /* @__PURE__ */ import_react6.default.createElement("span", { className: "vendor__rating" }, /* @__PURE__ */ import_react6.default.createElement(Icon, { name: "star", size: 14, fill: true }), " ", v.rating)), /* @__PURE__ */ import_react6.default.createElement("p", { className: "muted" }, v.area, ", ", v.city), /* @__PURE__ */ import_react6.default.createElement("p", { className: "vendor__blurb" }, v.blurb), /* @__PURE__ */ import_react6.default.createElement("div", { className: "vendor__meta" }, /* @__PURE__ */ import_react6.default.createElement("span", null, /* @__PURE__ */ import_react6.default.createElement(Icon, { name: "clock", size: 14 }), " Prep ", v.prep), /* @__PURE__ */ import_react6.default.createElement("span", null, v.tag))))), filtering && dishes.length > 0 && /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("h2", { className: "section__label" }, "Matching dishes"), /* @__PURE__ */ import_react6.default.createElement("ul", { className: "list" }, dishes.map((i) => /* @__PURE__ */ import_react6.default.createElement("li", { key: i.id }, /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "list__item", onClick: () => go("vendor", { vendorId: i.vendor.id }) }, /* @__PURE__ */ import_react6.default.createElement("span", null, /* @__PURE__ */ import_react6.default.createElement("b", null, i.name), /* @__PURE__ */ import_react6.default.createElement("small", null, i.vendor.name, " \xB7 ", i.category)), /* @__PURE__ */ import_react6.default.createElement("span", { className: "price" }, rm(i.price))))))))));
  }
  function VendorScreen({ ctx: ctx2 }) {
    const { db, go, route, cart, add, count } = ctx2;
    const vendor = db.vendors.find((v) => v.id === route.vendorId);
    const [cat, setCat] = (0, import_react6.useState)("All");
    const [q, setQ] = (0, import_react6.useState)("");
    if (!vendor) return /* @__PURE__ */ import_react6.default.createElement(Empty, { title: "Vendor not found" });
    const { items: items2, message } = browseMenu(db, { vendorId: vendor.id, category: cat, keyword: q });
    const menuById = Object.fromEntries(db.menu.map((m) => [m.id, m]));
    const totals = cartTotals(menuById, cart.lines);
    return /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("header", { className: "topbar topbar--back" }, /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "iconbtn", onClick: () => go("home"), "aria-label": "Back" }, /* @__PURE__ */ import_react6.default.createElement(Icon, { name: "back" })), /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement("div", { className: "topbar__title" }, vendor.name), /* @__PURE__ */ import_react6.default.createElement("div", { className: "eyebrow" }, vendor.area, " \xB7 ", vendor.prep))), /* @__PURE__ */ import_react6.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "pad" }, /* @__PURE__ */ import_react6.default.createElement("p", { className: "muted" }, vendor.blurb), /* @__PURE__ */ import_react6.default.createElement("div", { className: "search" }, /* @__PURE__ */ import_react6.default.createElement(Icon, { name: "search", size: 18 }), /* @__PURE__ */ import_react6.default.createElement("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search this menu", "aria-label": "Search menu" })), /* @__PURE__ */ import_react6.default.createElement(Chips, { value: cat, onChange: setCat }), message && /* @__PURE__ */ import_react6.default.createElement(Empty, { icon: "search", title: message }), /* @__PURE__ */ import_react6.default.createElement("ul", { className: "menu" }, items2.map((i) => {
      const qty = cart.lines[i.id] || 0;
      return /* @__PURE__ */ import_react6.default.createElement("li", { key: i.id, className: i.available ? "" : "is-off" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "menu__text" }, /* @__PURE__ */ import_react6.default.createElement("b", null, i.name), /* @__PURE__ */ import_react6.default.createElement("small", null, i.desc), /* @__PURE__ */ import_react6.default.createElement("span", { className: "price" }, rm(i.price))), !i.available ? /* @__PURE__ */ import_react6.default.createElement("span", { className: "soldout" }, "Sold out") : qty > 0 ? /* @__PURE__ */ import_react6.default.createElement(Stepper, { value: qty, onMinus: () => add(i, -1), onPlus: () => add(i, 1) }) : /* @__PURE__ */ import_react6.default.createElement(Button, { size: "sm", variant: "ghost", icon: "plus", onClick: () => add(i, 1) }, "Add"));
    })))), count > 0 && cart.vendorId === vendor.id && /* @__PURE__ */ import_react6.default.createElement("footer", { className: "view__foot" }, /* @__PURE__ */ import_react6.default.createElement(Button, { block: true, onClick: () => go("cart") }, "View cart \xB7 ", count, " ", count === 1 ? "item" : "items", " \xB7 ", rm(totals.subtotal))));
  }

  // src/screens/customer/Checkout.jsx
  var import_react7 = __toESM(require_react());
  var NOTE_CHIPS = ["Kuah campur banjir", "Extra telur masin", "Less spicy", "No sambal", "Separate gravy"];
  var TopBack = ({ title, onBack, sub }) => /* @__PURE__ */ import_react7.default.createElement("header", { className: "topbar topbar--back" }, /* @__PURE__ */ import_react7.default.createElement("button", { type: "button", className: "iconbtn", onClick: onBack, "aria-label": "Back" }, /* @__PURE__ */ import_react7.default.createElement(Icon, { name: "back" })), /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("div", { className: "topbar__title" }, title), sub && /* @__PURE__ */ import_react7.default.createElement("div", { className: "eyebrow" }, sub)));
  function CartScreen({ ctx: ctx2 }) {
    const { db, user, go, cart, setCart, note, setNote, add } = ctx2;
    const [address, setAddress] = (0, import_react7.useState)(user.address || "");
    const [err, setErr] = (0, import_react7.useState)("");
    const menuById = (0, import_react7.useMemo)(() => Object.fromEntries(db.menu.map((m) => [m.id, m])), [db.menu]);
    const t = cartTotals(menuById, cart.lines);
    const vendor = db.vendors.find((v) => v.id === cart.vendorId);
    function submit() {
      const r = placeOrder({ customerId: user.id, vendorId: cart.vendorId, cartItems: Object.entries(cart.lines).map(([menuId, qty]) => ({ menuId, qty })), deliveryAddress: address, note });
      if (!r.ok) {
        setErr(r.unavailable ? `${r.message}: ${r.unavailable.join(", ")}` : r.message);
        return;
      }
      setCart({ vendorId: null, lines: {} });
      setNote("");
      go("pay", { orderId: r.orderId });
    }
    const addNote = (c) => setNote((n) => n.toLowerCase().includes(c.toLowerCase()) ? n : (n ? n + ", " : "") + c);
    if (!t.rows.length) {
      return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(TopBack, { title: "Your cart", onBack: () => go("home") }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react7.default.createElement(Empty, { icon: "cart", title: "Your cart is empty", text: "Pick a vendor and add a few dishes." }, /* @__PURE__ */ import_react7.default.createElement(Button, { onClick: () => go("home") }, "Browse vendors"))));
    }
    return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(TopBack, { title: "Your cart", sub: vendor && vendor.name, onBack: () => go("home") }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "pad" }, /* @__PURE__ */ import_react7.default.createElement("ul", { className: "menu menu--cart" }, t.rows.map((r) => /* @__PURE__ */ import_react7.default.createElement("li", { key: r.id }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "menu__text" }, /* @__PURE__ */ import_react7.default.createElement("b", null, r.name), /* @__PURE__ */ import_react7.default.createElement("span", { className: "price" }, rm(r.line))), /* @__PURE__ */ import_react7.default.createElement(Stepper, { value: r.qty, onMinus: () => add(r, -1), onPlus: () => add(r, 1) })))), /* @__PURE__ */ import_react7.default.createElement(Field, { label: "Customisation note", hint: "Sent to the vendor with your order" }, /* @__PURE__ */ import_react7.default.createElement("textarea", { className: "input", rows: 2, value: note, onChange: (e) => setNote(e.target.value), placeholder: "e.g. Kuah campur banjir" })), /* @__PURE__ */ import_react7.default.createElement("div", { className: "chips chips--scroll" }, NOTE_CHIPS.map((c) => /* @__PURE__ */ import_react7.default.createElement("button", { key: c, type: "button", className: "chip", onClick: () => addNote(c) }, c))), /* @__PURE__ */ import_react7.default.createElement(Field, { label: "Delivery address" }, /* @__PURE__ */ import_react7.default.createElement("textarea", { className: "input", rows: 2, value: address, onChange: (e) => setAddress(e.target.value) })), /* @__PURE__ */ import_react7.default.createElement("div", { className: "card totals" }, /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("span", null, "Items"), /* @__PURE__ */ import_react7.default.createElement("span", null, rm(t.subtotal))), /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("span", null, "Interstate delivery"), /* @__PURE__ */ import_react7.default.createElement("span", null, rm(t.fee))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "totals__sum" }, /* @__PURE__ */ import_react7.default.createElement("span", null, "Total"), /* @__PURE__ */ import_react7.default.createElement("span", null, rm(t.total)))), err && /* @__PURE__ */ import_react7.default.createElement(Notice, { tone: "bad" }, err))), /* @__PURE__ */ import_react7.default.createElement("footer", { className: "view__foot" }, /* @__PURE__ */ import_react7.default.createElement(Button, { block: true, onClick: submit }, "Continue to payment \xB7 ", rm(t.total))));
  }
  function PayScreen({ ctx: ctx2 }) {
    const { db, go, route } = ctx2;
    const order = db.orders.find((o) => o.id === route.orderId);
    const [method, setMethod] = (0, import_react7.useState)("ewallet");
    const [busy, setBusy] = (0, import_react7.useState)(false);
    const [err, setErr] = (0, import_react7.useState)("");
    if (!order) return /* @__PURE__ */ import_react7.default.createElement(Empty, { title: "Order not found" });
    if (order.status !== "PENDING_PAYMENT") {
      return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(TopBack, { title: "Payment", onBack: () => go("orders") }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react7.default.createElement(Empty, { icon: "check", title: "Already paid" }, /* @__PURE__ */ import_react7.default.createElement(Button, { onClick: () => go("track", { orderId: order.id }) }, "Track order"))));
    }
    function pay() {
      const sel = selectPaymentMethod(method);
      if (!sel.ok) {
        setErr(sel.message);
        return;
      }
      setErr("");
      setBusy(true);
      setTimeout(() => {
        const r = processPayment(order.id, method, order.total);
        setBusy(false);
        if (!r.ok) {
          setErr(r.message);
          return;
        }
        go("receipt", { orderId: order.id });
      }, 1100);
    }
    return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(TopBack, { title: "Payment", sub: `Order ${order.id}`, onBack: () => go("orders") }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "pad" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "card" }, /* @__PURE__ */ import_react7.default.createElement("h3", { className: "card__title" }, "Order summary"), /* @__PURE__ */ import_react7.default.createElement(OrderLines, { order }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "totals" }, /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("span", null, "Interstate delivery"), /* @__PURE__ */ import_react7.default.createElement("span", null, rm(order.fee))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "totals__sum" }, /* @__PURE__ */ import_react7.default.createElement("span", null, "Total"), /* @__PURE__ */ import_react7.default.createElement("span", null, rm(order.total))))), /* @__PURE__ */ import_react7.default.createElement("h2", { className: "section__label" }, "Pay with"), /* @__PURE__ */ import_react7.default.createElement("div", { className: "stack" }, PAYMENT_METHODS.map(([key, label, hint]) => /* @__PURE__ */ import_react7.default.createElement("button", { key, type: "button", className: "radio" + (method === key ? " is-on" : ""), onClick: () => setMethod(key) }, /* @__PURE__ */ import_react7.default.createElement(Icon, { name: key === "card" ? "card" : "wallet", size: 22 }), /* @__PURE__ */ import_react7.default.createElement("span", null, /* @__PURE__ */ import_react7.default.createElement("b", null, label), /* @__PURE__ */ import_react7.default.createElement("small", null, hint)), /* @__PURE__ */ import_react7.default.createElement("i", null)))), /* @__PURE__ */ import_react7.default.createElement("p", { className: "small muted" }, "Your order is sent to the vendor only after payment succeeds."), err && /* @__PURE__ */ import_react7.default.createElement(Notice, { tone: "bad" }, err))), /* @__PURE__ */ import_react7.default.createElement("footer", { className: "view__foot" }, /* @__PURE__ */ import_react7.default.createElement(Button, { block: true, disabled: busy, onClick: pay }, busy ? "Processing payment\u2026" : `Pay now \xB7 ${rm(order.total)}`)));
  }
  function ReceiptScreen({ ctx: ctx2 }) {
    const { go, route } = ctx2;
    const r = generateReceipt(route.orderId);
    if (!r.ok) return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(TopBack, { title: "Receipt", onBack: () => go("orders") }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react7.default.createElement(Empty, { icon: "receipt", title: r.message })));
    const { receipt } = r;
    const o = receipt.order;
    return /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(TopBack, { title: "Payment receipt", onBack: () => go("orders") }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "pad" }, /* @__PURE__ */ import_react7.default.createElement(Notice, { tone: "ok" }, /* @__PURE__ */ import_react7.default.createElement("b", null, "Payment successful."), " ", receipt.vendor.name, " has received your order."), /* @__PURE__ */ import_react7.default.createElement("div", { className: "ticket" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "ticket__head" }, /* @__PURE__ */ import_react7.default.createElement("b", null, "KandarGo"), /* @__PURE__ */ import_react7.default.createElement("span", null, receipt.no)), /* @__PURE__ */ import_react7.default.createElement("dl", { className: "kv" }, /* @__PURE__ */ import_react7.default.createElement("dt", null, "Order"), /* @__PURE__ */ import_react7.default.createElement("dd", null, o.id), /* @__PURE__ */ import_react7.default.createElement("dt", null, "Paid on"), /* @__PURE__ */ import_react7.default.createElement("dd", null, fmtDateTime(o.paidAt)), /* @__PURE__ */ import_react7.default.createElement("dt", null, "Method"), /* @__PURE__ */ import_react7.default.createElement("dd", null, (PAYMENT_METHODS.find(([k]) => k === o.paymentMethod) || [])[1]), /* @__PURE__ */ import_react7.default.createElement("dt", null, "Payment ID"), /* @__PURE__ */ import_react7.default.createElement("dd", null, o.paymentId), /* @__PURE__ */ import_react7.default.createElement("dt", null, "Vendor"), /* @__PURE__ */ import_react7.default.createElement("dd", null, receipt.vendor.name)), /* @__PURE__ */ import_react7.default.createElement(OrderLines, { order: o }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "totals" }, /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("span", null, "Interstate delivery"), /* @__PURE__ */ import_react7.default.createElement("span", null, rm(o.fee))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "totals__sum" }, /* @__PURE__ */ import_react7.default.createElement("span", null, "Total paid"), /* @__PURE__ */ import_react7.default.createElement("span", null, rm(o.total))))))), /* @__PURE__ */ import_react7.default.createElement("footer", { className: "view__foot" }, /* @__PURE__ */ import_react7.default.createElement(Button, { block: true, onClick: () => go("track", { orderId: o.id }) }, "Track my order")));
  }

  // src/screens/customer/Orders.jsx
  var import_react10 = __toESM(require_react());

  // src/components/QR.jsx
  var import_react8 = __toESM(require_react());

  // node_modules/qrcode-generator/dist/qrcode.mjs
  var qrcode = function(typeNumber, errorCorrectionLevel) {
    const PAD0 = 236;
    const PAD1 = 17;
    let _typeNumber = typeNumber;
    const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    let _modules = null;
    let _moduleCount = 0;
    let _dataCache = null;
    const _dataList = [];
    const _this = {};
    const makeImpl = function(test, maskPattern) {
      _moduleCount = _typeNumber * 4 + 17;
      _modules = (function(moduleCount) {
        const modules = new Array(moduleCount);
        for (let row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (let col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      })(_moduleCount);
      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);
      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }
      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }
      mapData(_dataCache, maskPattern);
    };
    const setupPositionProbePattern = function(row, col) {
      for (let r = -1; r <= 7; r += 1) {
        if (row + r <= -1 || _moduleCount <= row + r) continue;
        for (let c = -1; c <= 7; c += 1) {
          if (col + c <= -1 || _moduleCount <= col + c) continue;
          if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };
    const getBestMaskPattern = function() {
      let minLostPoint = 0;
      let pattern = 0;
      for (let i = 0; i < 8; i += 1) {
        makeImpl(true, i);
        const lostPoint = QRUtil.getLostPoint(_this);
        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }
      return pattern;
    };
    const setupTimingPattern = function() {
      for (let r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = r % 2 == 0;
      }
      for (let c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = c % 2 == 0;
      }
    };
    const setupPositionAdjustPattern = function() {
      const pos = QRUtil.getPatternPosition(_typeNumber);
      for (let i = 0; i < pos.length; i += 1) {
        for (let j = 0; j < pos.length; j += 1) {
          const row = pos[i];
          const col = pos[j];
          if (_modules[row][col] != null) {
            continue;
          }
          for (let r = -2; r <= 2; r += 1) {
            for (let c = -2; c <= 2; c += 1) {
              if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };
    const setupTypeNumber = function(test) {
      const bits = QRUtil.getBCHTypeNumber(_typeNumber);
      for (let i = 0; i < 18; i += 1) {
        const mod = !test && (bits >> i & 1) == 1;
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }
      for (let i = 0; i < 18; i += 1) {
        const mod = !test && (bits >> i & 1) == 1;
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };
    const setupTypeInfo = function(test, maskPattern) {
      const data = _errorCorrectionLevel << 3 | maskPattern;
      const bits = QRUtil.getBCHTypeInfo(data);
      for (let i = 0; i < 15; i += 1) {
        const mod = !test && (bits >> i & 1) == 1;
        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }
      for (let i = 0; i < 15; i += 1) {
        const mod = !test && (bits >> i & 1) == 1;
        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }
      _modules[_moduleCount - 8][8] = !test;
    };
    const mapData = function(data, maskPattern) {
      let inc = -1;
      let row = _moduleCount - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      const maskFunc = QRUtil.getMaskFunction(maskPattern);
      for (let col = _moduleCount - 1; col > 0; col -= 2) {
        if (col == 6) col -= 1;
        while (true) {
          for (let c = 0; c < 2; c += 1) {
            if (_modules[row][col - c] == null) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) == 1;
              }
              const mask = maskFunc(row, col - c);
              if (mask) {
                dark = !dark;
              }
              _modules[row][col - c] = dark;
              bitIndex -= 1;
              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };
    const createBytes = function(buffer, rsBlocks) {
      let offset = 0;
      let maxDcCount = 0;
      let maxEcCount = 0;
      const dcdata = new Array(rsBlocks.length);
      const ecdata = new Array(rsBlocks.length);
      for (let r = 0; r < rsBlocks.length; r += 1) {
        const dcCount = rsBlocks[r].dataCount;
        const ecCount = rsBlocks[r].totalCount - dcCount;
        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);
        dcdata[r] = new Array(dcCount);
        for (let i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;
        const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
        const modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (let i = 0; i < ecdata[r].length; i += 1) {
          const modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
        }
      }
      let totalCodeCount = 0;
      for (let i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }
      const data = new Array(totalCodeCount);
      let index = 0;
      for (let i = 0; i < maxDcCount; i += 1) {
        for (let r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }
      for (let i = 0; i < maxEcCount; i += 1) {
        for (let r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }
      return data;
    };
    const createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
      const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
      const buffer = qrBitBuffer();
      for (let i = 0; i < dataList.length; i += 1) {
        const data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
        data.write(buffer);
      }
      let totalDataCount = 0;
      for (let i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }
      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
      }
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }
      while (true) {
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }
      return createBytes(buffer, rsBlocks);
    };
    _this.addData = function(data, mode) {
      mode = mode || "Byte";
      let newData = null;
      switch (mode) {
        case "Numeric":
          newData = qrNumber(data);
          break;
        case "Alphanumeric":
          newData = qrAlphaNum(data);
          break;
        case "Byte":
          newData = qr8BitByte(data);
          break;
        case "Kanji":
          newData = qrKanji(data);
          break;
        default:
          throw "mode:" + mode;
      }
      _dataList.push(newData);
      _dataCache = null;
    };
    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + "," + col;
      }
      return _modules[row][col];
    };
    _this.getModuleCount = function() {
      return _moduleCount;
    };
    _this.make = function() {
      if (_typeNumber < 1) {
        let typeNumber2 = 1;
        for (; typeNumber2 < 40; typeNumber2++) {
          const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
          const buffer = qrBitBuffer();
          for (let i = 0; i < _dataList.length; i++) {
            const data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
            data.write(buffer);
          }
          let totalDataCount = 0;
          for (let i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }
          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }
        _typeNumber = typeNumber2;
      }
      makeImpl(false, getBestMaskPattern());
    };
    _this.createTableTag = function(cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      let qrHtml = "";
      qrHtml += '<table style="';
      qrHtml += " border-width: 0px; border-style: none;";
      qrHtml += " border-collapse: collapse;";
      qrHtml += " padding: 0px; margin: " + margin + "px;";
      qrHtml += '">';
      qrHtml += "<tbody>";
      for (let r = 0; r < _this.getModuleCount(); r += 1) {
        qrHtml += "<tr>";
        for (let c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += " border-width: 0px; border-style: none;";
          qrHtml += " border-collapse: collapse;";
          qrHtml += " padding: 0px; margin: 0px;";
          qrHtml += " width: " + cellSize + "px;";
          qrHtml += " height: " + cellSize + "px;";
          qrHtml += " background-color: ";
          qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
          qrHtml += ";";
          qrHtml += '"/>';
        }
        qrHtml += "</tr>";
      }
      qrHtml += "</tbody>";
      qrHtml += "</table>";
      return qrHtml;
    };
    _this.createSvgTag = function(cellSize, margin, alt, title) {
      let opts = {};
      if (typeof arguments[0] == "object") {
        opts = arguments[0];
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      alt = typeof alt === "string" ? { text: alt } : alt || {};
      alt.text = alt.text || null;
      alt.id = alt.text ? alt.id || "qrcode-description" : null;
      title = typeof title === "string" ? { text: title } : title || {};
      title.text = title.text || null;
      title.id = title.text ? title.id || "qrcode-title" : null;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      let c, mc, r, mr, qrSvg = "", rect;
      rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
      qrSvg += ' viewBox="0 0 ' + size + " " + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
      qrSvg += ">";
      qrSvg += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
      qrSvg += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';
      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c)) {
            mc = c * cellSize + margin;
            qrSvg += "M" + mc + "," + mr + rect;
          }
        }
      }
      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += "</svg>";
      return qrSvg;
    };
    _this.createDataURL = function(cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      const min = margin;
      const max = size - margin;
      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          const c = Math.floor((x - min) / cellSize);
          const r = Math.floor((y - min) / cellSize);
          return _this.isDark(r, c) ? 0 : 1;
        } else {
          return 1;
        }
      });
    };
    _this.createImgTag = function(cellSize, margin, alt) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      let img = "";
      img += "<img";
      img += ' src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += ' width="';
      img += size;
      img += '"';
      img += ' height="';
      img += size;
      img += '"';
      if (alt) {
        img += ' alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += "/>";
      return img;
    };
    const escapeXml = function(s) {
      let escaped = "";
      for (let i = 0; i < s.length; i += 1) {
        const c = s.charAt(i);
        switch (c) {
          case "<":
            escaped += "&lt;";
            break;
          case ">":
            escaped += "&gt;";
            break;
          case "&":
            escaped += "&amp;";
            break;
          case '"':
            escaped += "&quot;";
            break;
          default:
            escaped += c;
            break;
        }
      }
      return escaped;
    };
    const _createHalfASCII = function(margin) {
      const cellSize = 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      const min = margin;
      const max = size - margin;
      let y, x, r1, r2, p;
      const blocks = {
        "\u2588\u2588": "\u2588",
        "\u2588 ": "\u2580",
        " \u2588": "\u2584",
        "  ": " "
      };
      const blocksLastLineNoMargin = {
        "\u2588\u2588": "\u2580",
        "\u2588 ": "\u2580",
        " \u2588": " ",
        "  ": " "
      };
      let ascii = "";
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = "\u2588";
          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = " ";
          }
          if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += " ";
          } else {
            p += "\u2588";
          }
          ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
        }
        ascii += "\n";
      }
      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("\u2580");
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;
      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }
      cellSize -= 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      const size = _this.getModuleCount() * cellSize + margin * 2;
      const min = margin;
      const max = size - margin;
      let y, x, r, p;
      const white = Array(cellSize + 1).join("\u2588\u2588");
      const black = Array(cellSize + 1).join("  ");
      let ascii = "";
      let line = "";
      for (y = 0; y < size; y += 1) {
        r = Math.floor((y - min) / cellSize);
        line = "";
        for (x = 0; x < size; x += 1) {
          p = 1;
          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }
          line += p ? white : black;
        }
        for (r = 0; r < cellSize; r += 1) {
          ascii += line + "\n";
        }
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      const length = _this.getModuleCount();
      for (let row = 0; row < length; row++) {
        for (let col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? "black" : "white";
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    };
    return _this;
  };
  qrcode.stringToBytes = function(s) {
    const bytes = [];
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charCodeAt(i);
      bytes.push(c & 255);
    }
    return bytes;
  };
  qrcode.createStringToBytes = function(unicodeData, numChars) {
    const unicodeMap = (function() {
      const bin = base64DecodeInputStream(unicodeData);
      const read = function() {
        const b = bin.read();
        if (b == -1) throw "eof";
        return b;
      };
      let count = 0;
      const unicodeMap2 = {};
      while (true) {
        const b0 = bin.read();
        if (b0 == -1) break;
        const b1 = read();
        const b2 = read();
        const b3 = read();
        const k = String.fromCharCode(b0 << 8 | b1);
        const v = b2 << 8 | b3;
        unicodeMap2[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + " != " + numChars;
      }
      return unicodeMap2;
    })();
    const unknownChar = "?".charCodeAt(0);
    return function(s) {
      const bytes = [];
      for (let i = 0; i < s.length; i += 1) {
        const c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          const b = unicodeMap[s.charAt(i)];
          if (typeof b == "number") {
            if ((b & 255) == b) {
              bytes.push(b);
            } else {
              bytes.push(b >>> 8);
              bytes.push(b & 255);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };
  var QRMode = {
    MODE_NUMBER: 1 << 0,
    MODE_ALPHA_NUM: 1 << 1,
    MODE_8BIT_BYTE: 1 << 2,
    MODE_KANJI: 1 << 3
  };
  var QRErrorCorrectionLevel = {
    L: 1,
    M: 0,
    Q: 3,
    H: 2
  };
  var QRMaskPattern = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7
  };
  var QRUtil = (function() {
    const PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    const G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    const G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    const G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    const _this = {};
    const getBCHDigit = function(data) {
      let digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };
    _this.getBCHTypeInfo = function(data) {
      let d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
      }
      return (data << 10 | d) ^ G15_MASK;
    };
    _this.getBCHTypeNumber = function(data) {
      let d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
      }
      return data << 12 | d;
    };
    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };
    _this.getMaskFunction = function(maskPattern) {
      switch (maskPattern) {
        case QRMaskPattern.PATTERN000:
          return function(i, j) {
            return (i + j) % 2 == 0;
          };
        case QRMaskPattern.PATTERN001:
          return function(i, j) {
            return i % 2 == 0;
          };
        case QRMaskPattern.PATTERN010:
          return function(i, j) {
            return j % 3 == 0;
          };
        case QRMaskPattern.PATTERN011:
          return function(i, j) {
            return (i + j) % 3 == 0;
          };
        case QRMaskPattern.PATTERN100:
          return function(i, j) {
            return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
          };
        case QRMaskPattern.PATTERN101:
          return function(i, j) {
            return i * j % 2 + i * j % 3 == 0;
          };
        case QRMaskPattern.PATTERN110:
          return function(i, j) {
            return (i * j % 2 + i * j % 3) % 2 == 0;
          };
        case QRMaskPattern.PATTERN111:
          return function(i, j) {
            return (i * j % 3 + (i + j) % 2) % 2 == 0;
          };
        default:
          throw "bad maskPattern:" + maskPattern;
      }
    };
    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      let a = qrPolynomial([1], 0);
      for (let i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
      }
      return a;
    };
    _this.getLengthInBits = function(mode, type) {
      if (1 <= type && type < 10) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 10;
          case QRMode.MODE_ALPHA_NUM:
            return 9;
          case QRMode.MODE_8BIT_BYTE:
            return 8;
          case QRMode.MODE_KANJI:
            return 8;
          default:
            throw "mode:" + mode;
        }
      } else if (type < 27) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 12;
          case QRMode.MODE_ALPHA_NUM:
            return 11;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 10;
          default:
            throw "mode:" + mode;
        }
      } else if (type < 41) {
        switch (mode) {
          case QRMode.MODE_NUMBER:
            return 14;
          case QRMode.MODE_ALPHA_NUM:
            return 13;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 12;
          default:
            throw "mode:" + mode;
        }
      } else {
        throw "type:" + type;
      }
    };
    _this.getLostPoint = function(qrcode2) {
      const moduleCount = qrcode2.getModuleCount();
      let lostPoint = 0;
      for (let row = 0; row < moduleCount; row += 1) {
        for (let col = 0; col < moduleCount; col += 1) {
          let sameCount = 0;
          const dark = qrcode2.isDark(row, col);
          for (let r = -1; r <= 1; r += 1) {
            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }
            for (let c = -1; c <= 1; c += 1) {
              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }
              if (r == 0 && c == 0) {
                continue;
              }
              if (dark == qrcode2.isDark(row + r, col + c)) {
                sameCount += 1;
              }
            }
          }
          if (sameCount > 5) {
            lostPoint += 3 + sameCount - 5;
          }
        }
      }
      ;
      for (let row = 0; row < moduleCount - 1; row += 1) {
        for (let col = 0; col < moduleCount - 1; col += 1) {
          let count = 0;
          if (qrcode2.isDark(row, col)) count += 1;
          if (qrcode2.isDark(row + 1, col)) count += 1;
          if (qrcode2.isDark(row, col + 1)) count += 1;
          if (qrcode2.isDark(row + 1, col + 1)) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }
      for (let row = 0; row < moduleCount; row += 1) {
        for (let col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode2.isDark(row, col) && !qrcode2.isDark(row, col + 1) && qrcode2.isDark(row, col + 2) && qrcode2.isDark(row, col + 3) && qrcode2.isDark(row, col + 4) && !qrcode2.isDark(row, col + 5) && qrcode2.isDark(row, col + 6)) {
            lostPoint += 40;
          }
        }
      }
      for (let col = 0; col < moduleCount; col += 1) {
        for (let row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode2.isDark(row, col) && !qrcode2.isDark(row + 1, col) && qrcode2.isDark(row + 2, col) && qrcode2.isDark(row + 3, col) && qrcode2.isDark(row + 4, col) && !qrcode2.isDark(row + 5, col) && qrcode2.isDark(row + 6, col)) {
            lostPoint += 40;
          }
        }
      }
      let darkCount = 0;
      for (let col = 0; col < moduleCount; col += 1) {
        for (let row = 0; row < moduleCount; row += 1) {
          if (qrcode2.isDark(row, col)) {
            darkCount += 1;
          }
        }
      }
      const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;
      return lostPoint;
    };
    return _this;
  })();
  var QRMath = (function() {
    const EXP_TABLE = new Array(256);
    const LOG_TABLE = new Array(256);
    for (let i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (let i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
    }
    for (let i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i]] = i;
    }
    const _this = {};
    _this.glog = function(n) {
      if (n < 1) {
        throw "glog(" + n + ")";
      }
      return LOG_TABLE[n];
    };
    _this.gexp = function(n) {
      while (n < 0) {
        n += 255;
      }
      while (n >= 256) {
        n -= 255;
      }
      return EXP_TABLE[n];
    };
    return _this;
  })();
  var qrPolynomial = function(num, shift) {
    if (typeof num.length == "undefined") {
      throw num.length + "/" + shift;
    }
    const _num = (function() {
      let offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      const _num2 = new Array(num.length - offset + shift);
      for (let i = 0; i < num.length - offset; i += 1) {
        _num2[i] = num[i + offset];
      }
      return _num2;
    })();
    const _this = {};
    _this.getAt = function(index) {
      return _num[index];
    };
    _this.getLength = function() {
      return _num.length;
    };
    _this.multiply = function(e) {
      const num2 = new Array(_this.getLength() + e.getLength() - 1);
      for (let i = 0; i < _this.getLength(); i += 1) {
        for (let j = 0; j < e.getLength(); j += 1) {
          num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
        }
      }
      return qrPolynomial(num2, 0);
    };
    _this.mod = function(e) {
      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }
      const ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
      const num2 = new Array(_this.getLength());
      for (let i = 0; i < _this.getLength(); i += 1) {
        num2[i] = _this.getAt(i);
      }
      for (let i = 0; i < e.getLength(); i += 1) {
        num2[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
      }
      return qrPolynomial(num2, 0).mod(e);
    };
    return _this;
  };
  var QRRSBlock = (function() {
    const RS_BLOCK_TABLE = [
      // L
      // M
      // Q
      // H
      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],
      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],
      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],
      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],
      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],
      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],
      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],
      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],
      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],
      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],
      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],
      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],
      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],
      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],
      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],
      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],
      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],
      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],
      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],
      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],
      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],
      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],
      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],
      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],
      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],
      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],
      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],
      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],
      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],
      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],
      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],
      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],
      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],
      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],
      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],
      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],
      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],
      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],
      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],
      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];
    const qrRSBlock = function(totalCount, dataCount) {
      const _this2 = {};
      _this2.totalCount = totalCount;
      _this2.dataCount = dataCount;
      return _this2;
    };
    const _this = {};
    const getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case QRErrorCorrectionLevel.L:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
        case QRErrorCorrectionLevel.M:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
        case QRErrorCorrectionLevel.Q:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
        case QRErrorCorrectionLevel.H:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
      const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
      if (typeof rsBlock == "undefined") {
        throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
      }
      const length = rsBlock.length / 3;
      const list = [];
      for (let i = 0; i < length; i += 1) {
        const count = rsBlock[i * 3 + 0];
        const totalCount = rsBlock[i * 3 + 1];
        const dataCount = rsBlock[i * 3 + 2];
        for (let j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount));
        }
      }
      return list;
    };
    return _this;
  })();
  var qrBitBuffer = function() {
    const _buffer = [];
    let _length = 0;
    const _this = {};
    _this.getBuffer = function() {
      return _buffer;
    };
    _this.getAt = function(index) {
      const bufIndex = Math.floor(index / 8);
      return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
    };
    _this.put = function(num, length) {
      for (let i = 0; i < length; i += 1) {
        _this.putBit((num >>> length - i - 1 & 1) == 1);
      }
    };
    _this.getLengthInBits = function() {
      return _length;
    };
    _this.putBit = function(bit) {
      const bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }
      if (bit) {
        _buffer[bufIndex] |= 128 >>> _length % 8;
      }
      _length += 1;
    };
    return _this;
  };
  var qrNumber = function(data) {
    const _mode = QRMode.MODE_NUMBER;
    const _data = data;
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _data.length;
    };
    _this.write = function(buffer) {
      const data2 = _data;
      let i = 0;
      while (i + 2 < data2.length) {
        buffer.put(strToNum(data2.substring(i, i + 3)), 10);
        i += 3;
      }
      if (i < data2.length) {
        if (data2.length - i == 1) {
          buffer.put(strToNum(data2.substring(i, i + 1)), 4);
        } else if (data2.length - i == 2) {
          buffer.put(strToNum(data2.substring(i, i + 2)), 7);
        }
      }
    };
    const strToNum = function(s) {
      let num = 0;
      for (let i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i));
      }
      return num;
    };
    const chatToNum = function(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      }
      throw "illegal char :" + c;
    };
    return _this;
  };
  var qrAlphaNum = function(data) {
    const _mode = QRMode.MODE_ALPHA_NUM;
    const _data = data;
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _data.length;
    };
    _this.write = function(buffer) {
      const s = _data;
      let i = 0;
      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
          11
        );
        i += 2;
      }
      if (i < s.length) {
        buffer.put(getCode(s.charAt(i)), 6);
      }
    };
    const getCode = function(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      } else if ("A" <= c && c <= "Z") {
        return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
      } else {
        switch (c) {
          case " ":
            return 36;
          case "$":
            return 37;
          case "%":
            return 38;
          case "*":
            return 39;
          case "+":
            return 40;
          case "-":
            return 41;
          case ".":
            return 42;
          case "/":
            return 43;
          case ":":
            return 44;
          default:
            throw "illegal char :" + c;
        }
      }
    };
    return _this;
  };
  var qr8BitByte = function(data) {
    const _mode = QRMode.MODE_8BIT_BYTE;
    const _data = data;
    const _bytes = qrcode.stringToBytes(data);
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _bytes.length;
    };
    _this.write = function(buffer) {
      for (let i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };
    return _this;
  };
  var qrKanji = function(data) {
    const _mode = QRMode.MODE_KANJI;
    const _data = data;
    const stringToBytes2 = qrcode.stringToBytes;
    !(function(c, code) {
      const test = stringToBytes2(c);
      if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
        throw "sjis not supported.";
      }
    })("\u53CB", 38726);
    const _bytes = stringToBytes2(data);
    const _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };
    _this.write = function(buffer) {
      const data2 = _bytes;
      let i = 0;
      while (i + 1 < data2.length) {
        let c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
        if (33088 <= c && c <= 40956) {
          c -= 33088;
        } else if (57408 <= c && c <= 60351) {
          c -= 49472;
        } else {
          throw "illegal char at " + (i + 1) + "/" + c;
        }
        c = (c >>> 8 & 255) * 192 + (c & 255);
        buffer.put(c, 13);
        i += 2;
      }
      if (i < data2.length) {
        throw "illegal char at " + (i + 1);
      }
    };
    return _this;
  };
  var byteArrayOutputStream = function() {
    const _bytes = [];
    const _this = {};
    _this.writeByte = function(b) {
      _bytes.push(b & 255);
    };
    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };
    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (let i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };
    _this.writeString = function(s) {
      for (let i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i));
      }
    };
    _this.toByteArray = function() {
      return _bytes;
    };
    _this.toString = function() {
      let s = "";
      s += "[";
      for (let i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ",";
        }
        s += _bytes[i];
      }
      s += "]";
      return s;
    };
    return _this;
  };
  var base64EncodeOutputStream = function() {
    let _buffer = 0;
    let _buflen = 0;
    let _length = 0;
    let _base64 = "";
    const _this = {};
    const writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 63));
    };
    const encode = function(n) {
      if (n < 0) {
        throw "n:" + n;
      } else if (n < 26) {
        return 65 + n;
      } else if (n < 52) {
        return 97 + (n - 26);
      } else if (n < 62) {
        return 48 + (n - 52);
      } else if (n == 62) {
        return 43;
      } else if (n == 63) {
        return 47;
      } else {
        throw "n:" + n;
      }
    };
    _this.writeByte = function(n) {
      _buffer = _buffer << 8 | n & 255;
      _buflen += 8;
      _length += 1;
      while (_buflen >= 6) {
        writeEncoded(_buffer >>> _buflen - 6);
        _buflen -= 6;
      }
    };
    _this.flush = function() {
      if (_buflen > 0) {
        writeEncoded(_buffer << 6 - _buflen);
        _buffer = 0;
        _buflen = 0;
      }
      if (_length % 3 != 0) {
        const padlen = 3 - _length % 3;
        for (let i = 0; i < padlen; i += 1) {
          _base64 += "=";
        }
      }
    };
    _this.toString = function() {
      return _base64;
    };
    return _this;
  };
  var base64DecodeInputStream = function(str) {
    const _str = str;
    let _pos = 0;
    let _buffer = 0;
    let _buflen = 0;
    const _this = {};
    _this.read = function() {
      while (_buflen < 8) {
        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw "unexpected end of file./" + _buflen;
        }
        const c = _str.charAt(_pos);
        _pos += 1;
        if (c == "=") {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/)) {
          continue;
        }
        _buffer = _buffer << 6 | decode(c.charCodeAt(0));
        _buflen += 6;
      }
      const n = _buffer >>> _buflen - 8 & 255;
      _buflen -= 8;
      return n;
    };
    const decode = function(c) {
      if (65 <= c && c <= 90) {
        return c - 65;
      } else if (97 <= c && c <= 122) {
        return c - 97 + 26;
      } else if (48 <= c && c <= 57) {
        return c - 48 + 52;
      } else if (c == 43) {
        return 62;
      } else if (c == 47) {
        return 63;
      } else {
        throw "c:" + c;
      }
    };
    return _this;
  };
  var gifImage = function(width, height) {
    const _width = width;
    const _height = height;
    const _data = new Array(width * height);
    const _this = {};
    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };
    _this.write = function(out) {
      out.writeString("GIF87a");
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(128);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(255);
      out.writeByte(255);
      out.writeByte(255);
      out.writeString(",");
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);
      const lzwMinCodeSize = 2;
      const raster = getLZWRaster(lzwMinCodeSize);
      out.writeByte(lzwMinCodeSize);
      let offset = 0;
      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }
      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0);
      out.writeString(";");
    };
    const bitOutputStream = function(out) {
      const _out = out;
      let _bitLength = 0;
      let _bitBuffer = 0;
      const _this2 = {};
      _this2.write = function(data, length) {
        if (data >>> length != 0) {
          throw "length over";
        }
        while (_bitLength + length >= 8) {
          _out.writeByte(255 & (data << _bitLength | _bitBuffer));
          length -= 8 - _bitLength;
          data >>>= 8 - _bitLength;
          _bitBuffer = 0;
          _bitLength = 0;
        }
        _bitBuffer = data << _bitLength | _bitBuffer;
        _bitLength = _bitLength + length;
      };
      _this2.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };
      return _this2;
    };
    const getLZWRaster = function(lzwMinCodeSize) {
      const clearCode = 1 << lzwMinCodeSize;
      const endCode = (1 << lzwMinCodeSize) + 1;
      let bitLength = lzwMinCodeSize + 1;
      const table = lzwTable();
      for (let i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i));
      }
      table.add(String.fromCharCode(clearCode));
      table.add(String.fromCharCode(endCode));
      const byteOut = byteArrayOutputStream();
      const bitOut = bitOutputStream(byteOut);
      bitOut.write(clearCode, bitLength);
      let dataIndex = 0;
      let s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;
      while (dataIndex < _data.length) {
        const c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;
        if (table.contains(s + c)) {
          s = s + c;
        } else {
          bitOut.write(table.indexOf(s), bitLength);
          if (table.size() < 4095) {
            if (table.size() == 1 << bitLength) {
              bitLength += 1;
            }
            table.add(s + c);
          }
          s = c;
        }
      }
      bitOut.write(table.indexOf(s), bitLength);
      bitOut.write(endCode, bitLength);
      bitOut.flush();
      return byteOut.toByteArray();
    };
    const lzwTable = function() {
      const _map = {};
      let _size = 0;
      const _this2 = {};
      _this2.add = function(key) {
        if (_this2.contains(key)) {
          throw "dup key:" + key;
        }
        _map[key] = _size;
        _size += 1;
      };
      _this2.size = function() {
        return _size;
      };
      _this2.indexOf = function(key) {
        return _map[key];
      };
      _this2.contains = function(key) {
        return typeof _map[key] != "undefined";
      };
      return _this2;
    };
    return _this;
  };
  var createDataURL = function(width, height, getPixel) {
    const gif = gifImage(width, height);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y));
      }
    }
    const b = byteArrayOutputStream();
    gif.write(b);
    const base64 = base64EncodeOutputStream();
    const bytes = b.toByteArray();
    for (let i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();
    return "data:image/gif;base64," + base64;
  };
  var qrcode_default = qrcode;
  var stringToBytes = qrcode.stringToBytes;

  // src/components/QR.jsx
  function QR({ value, size = 168 }) {
    const qr = qrcode_default(0, "M");
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();
    let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
    return /* @__PURE__ */ import_react8.default.createElement("svg", { className: "qr", width: size, height: size, viewBox: `-2 -2 ${n + 4} ${n + 4}`, shapeRendering: "crispEdges", role: "img", "aria-label": "Delivery QR code" }, /* @__PURE__ */ import_react8.default.createElement("rect", { x: "-2", y: "-2", width: n + 4, height: n + 4, fill: "#fff" }), /* @__PURE__ */ import_react8.default.createElement("path", { d, fill: "#201A15" }));
  }

  // src/components/RouteMap.jsx
  var import_react9 = __toESM(require_react());

  // src/lib/tracking.js
  var TRIP_MS = 6e4;
  var tripProgress = (o, now) => {
    if (o.status === "ARRIVED" || o.status === "COMPLETED") return 1;
    if (o.status !== "OUT_FOR_DELIVERY" || !o.outAt) return 0;
    return Math.min(1, Math.max(0, (now - o.outAt) / TRIP_MS));
  };
  var etaMinutes = (p) => Math.max(0, Math.round(210 * (1 - p)));
  var P0 = { x: 44, y: 206 };
  var P1 = { x: 130, y: 60 };
  var P2 = { x: 318, y: 58 };
  function routePoint(t) {
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    return { x: a * P0.x + b * P1.x + c * P2.x, y: a * P0.y + b * P1.y + c * P2.y };
  }
  var ROUTE_D = `M${P0.x} ${P0.y} Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`;
  var ALT_D = "M44 206 L62 130 L150 158 L236 98 L318 58";

  // src/components/RouteMap.jsx
  function RouteMap({ progress = 0, fromLabel = "Penang", toLabel = "Kuala Lumpur", avoid = false, riderVisible = true }) {
    const p = routePoint(progress);
    const jam = routePoint(0.42);
    return /* @__PURE__ */ import_react9.default.createElement("svg", { className: "map", viewBox: "0 0 360 250", role: "img", "aria-label": "Delivery route map" }, /* @__PURE__ */ import_react9.default.createElement("rect", { width: "360", height: "250", className: "map__bg" }), [50, 100, 150, 200].map((y) => /* @__PURE__ */ import_react9.default.createElement("line", { key: "h" + y, x1: "0", x2: "360", y1: y, y2: y, className: "map__grid" })), [60, 120, 180, 240, 300].map((x) => /* @__PURE__ */ import_react9.default.createElement("line", { key: "v" + x, x1: x, x2: x, y1: "0", y2: "250", className: "map__grid" })), /* @__PURE__ */ import_react9.default.createElement("path", { d: ALT_D, className: "map__alt" }), /* @__PURE__ */ import_react9.default.createElement("path", { d: ROUTE_D, className: "map__road" }), /* @__PURE__ */ import_react9.default.createElement("path", { d: ROUTE_D, className: "map__core" }), /* @__PURE__ */ import_react9.default.createElement("path", { d: ROUTE_D, className: "map__done", pathLength: "100", strokeDasharray: `${progress * 100} 100` }), avoid && /* @__PURE__ */ import_react9.default.createElement("g", null, /* @__PURE__ */ import_react9.default.createElement("circle", { cx: jam.x, cy: jam.y, r: "9", className: "map__jam" }), /* @__PURE__ */ import_react9.default.createElement("text", { x: jam.x + 14, y: jam.y - 12, className: "map__tag map__tag--bad" }, "Traffic ahead")), /* @__PURE__ */ import_react9.default.createElement("circle", { cx: "44", cy: "206", r: "7", className: "map__from" }), /* @__PURE__ */ import_react9.default.createElement("text", { x: "44", y: "228", textAnchor: "middle", className: "map__label" }, fromLabel), /* @__PURE__ */ import_react9.default.createElement("circle", { cx: "318", cy: "58", r: "7", className: "map__to" }), /* @__PURE__ */ import_react9.default.createElement("text", { x: "318", y: "42", textAnchor: "middle", className: "map__label" }, toLabel), riderVisible && /* @__PURE__ */ import_react9.default.createElement("g", { transform: `translate(${p.x} ${p.y})` }, /* @__PURE__ */ import_react9.default.createElement("circle", { r: "11", className: "map__rider-halo" }), /* @__PURE__ */ import_react9.default.createElement("circle", { r: "5.5", className: "map__rider" })));
  }

  // src/screens/customer/Orders.jsx
  function OrdersScreen({ ctx: ctx2 }) {
    const { db, user, go } = ctx2;
    const mine = db.orders.filter((o) => o.customerId === user.id).sort((a, b) => b.createdAt - a.createdAt);
    const active = mine.filter((o) => isActive(o.status));
    const past = mine.filter((o) => !isActive(o.status));
    const vname = (id) => db.vendors.find((v) => v.id === id).name;
    const Row = ({ o }) => /* @__PURE__ */ import_react10.default.createElement("li", null, /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "list__item list__item--order", onClick: () => go(o.status === "PENDING_PAYMENT" ? "pay" : "track", { orderId: o.id }) }, /* @__PURE__ */ import_react10.default.createElement("span", null, /* @__PURE__ */ import_react10.default.createElement("b", null, o.id, " \xB7 ", vname(o.vendorId)), /* @__PURE__ */ import_react10.default.createElement("small", null, o.items.map((i) => `${i.qty}\xD7 ${i.name}`).join(", ")), /* @__PURE__ */ import_react10.default.createElement("small", null, fmtDateTime(o.createdAt))), /* @__PURE__ */ import_react10.default.createElement("span", { className: "list__end" }, /* @__PURE__ */ import_react10.default.createElement(StatusPill, { status: o.status }), /* @__PURE__ */ import_react10.default.createElement("span", { className: "price" }, rm(o.total)))));
    return /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("header", { className: "topbar" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "topbar__title" }, "My orders")), /* @__PURE__ */ import_react10.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "pad" }, mine.length === 0 && /* @__PURE__ */ import_react10.default.createElement(Empty, { title: "No orders yet", text: "Your orders and receipts will appear here." }, /* @__PURE__ */ import_react10.default.createElement(Button, { onClick: () => go("home") }, "Browse vendors")), active.length > 0 && /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("h2", { className: "section__label" }, "In progress"), /* @__PURE__ */ import_react10.default.createElement("ul", { className: "list" }, active.map((o) => /* @__PURE__ */ import_react10.default.createElement(Row, { key: o.id, o })))), past.length > 0 && /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("h2", { className: "section__label" }, "Past orders"), /* @__PURE__ */ import_react10.default.createElement("ul", { className: "list" }, past.map((o) => /* @__PURE__ */ import_react10.default.createElement(Row, { key: o.id, o })))))));
  }
  function TrackScreen({ ctx: ctx2 }) {
    const { db, user, go, route } = ctx2;
    const now = useNow(1e3);
    const order = db.orders.find((o) => o.id === route.orderId && o.customerId === user.id);
    const [rating, setRating] = (0, import_react10.useState)(0);
    const [comment, setComment] = (0, import_react10.useState)("");
    const [fbErr, setFbErr] = (0, import_react10.useState)("");
    if (!order) return /* @__PURE__ */ import_react10.default.createElement(Empty, { title: "Order not found" });
    const vendor = db.vendors.find((v) => v.id === order.vendorId);
    const rider = order.riderId && db.riders.find((r) => r.userId === order.riderId);
    const riderUser = rider && db.users.find((u) => u.id === rider.userId);
    const feedback = order.feedbackId && db.feedback.find((f) => f.id === order.feedbackId);
    const idx = stepIndex(order.status);
    const p = tripProgress(order, now);
    const showMap = ["ASSIGNED", "OUT_FOR_DELIVERY", "ARRIVED"].includes(order.status);
    function sendFeedback() {
      const r = submitFeedback({ customerId: user.id, orderId: order.id, rating, comments: comment });
      if (!r.ok) {
        setFbErr(r.message);
        return;
      }
      setFbErr("");
      toast(r.message);
    }
    return /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("header", { className: "topbar topbar--back" }, /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "iconbtn", onClick: () => go("orders"), "aria-label": "Back" }, /* @__PURE__ */ import_react10.default.createElement(Icon, { name: "back" })), /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement("div", { className: "topbar__title" }, "Order ", order.id), /* @__PURE__ */ import_react10.default.createElement("div", { className: "eyebrow" }, vendor.name)), /* @__PURE__ */ import_react10.default.createElement(StatusPill, { status: order.status })), /* @__PURE__ */ import_react10.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "pad" }, order.status === "REJECTED" && /* @__PURE__ */ import_react10.default.createElement(Notice, { tone: "bad" }, "The vendor could not accept this order. A refund will be arranged by KandarGo."), showMap && /* @__PURE__ */ import_react10.default.createElement("div", { className: "card card--map" }, /* @__PURE__ */ import_react10.default.createElement(RouteMap, { progress: p, fromLabel: "Penang", toLabel: "You", riderVisible: order.status !== "ASSIGNED" }), /* @__PURE__ */ import_react10.default.createElement("div", { className: "mapinfo" }, /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement("span", { className: "eyebrow" }, "Status"), /* @__PURE__ */ import_react10.default.createElement("b", null, order.status === "OUT_FOR_DELIVERY" ? "Out for delivery" : order.status === "ARRIVED" ? "Rider has arrived" : "Rider heading to vendor")), /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement("span", { className: "eyebrow" }, "ETA"), /* @__PURE__ */ import_react10.default.createElement("b", null, order.status === "ARRIVED" ? "Now" : order.status === "OUT_FOR_DELIVERY" ? fmtDuration(etaMinutes(p)) : "\u2014")))), riderUser && order.status !== "COMPLETED" && /* @__PURE__ */ import_react10.default.createElement("div", { className: "card rider-card" }, /* @__PURE__ */ import_react10.default.createElement(Icon, { name: "truck", size: 22 }), /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement("b", null, riderUser.name), /* @__PURE__ */ import_react10.default.createElement("small", null, rider.vehicle, " \xB7 ", rider.plate))), order.status === "ARRIVED" && /* @__PURE__ */ import_react10.default.createElement("div", { className: "card qrcard" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "eyebrow" }, "Delivery verification"), /* @__PURE__ */ import_react10.default.createElement(QR, { value: `kandargo://deliver/${order.id}/${order.qrToken}` }), /* @__PURE__ */ import_react10.default.createElement("div", { className: "qrcard__code" }, formatToken(order.qrToken)), /* @__PURE__ */ import_react10.default.createElement("p", { className: "small muted" }, "Show this code to your rider to confirm delivery.")), ["PAID", "RECEIVED", "PREPARING", "READY_FOR_DELIVERY", "ASSIGNED", "OUT_FOR_DELIVERY"].includes(order.status) && /* @__PURE__ */ import_react10.default.createElement("div", { className: "card qrcard qrcard--wait" }, /* @__PURE__ */ import_react10.default.createElement(Icon, { name: "qr", size: 22 }), /* @__PURE__ */ import_react10.default.createElement("span", null, "Your delivery QR code appears here when the rider arrives.")), order.status !== "REJECTED" && order.status !== "PENDING_PAYMENT" && /* @__PURE__ */ import_react10.default.createElement("div", { className: "card" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "card__title" }, "Progress"), /* @__PURE__ */ import_react10.default.createElement("ol", { className: "timeline" }, STEPS.map(([key, label], i) => {
      const h = order.history.find((x) => x.status === key);
      const state2 = i < idx || order.status === "COMPLETED" ? "done" : i === idx ? "now" : "todo";
      return /* @__PURE__ */ import_react10.default.createElement("li", { key, className: "timeline__" + state2 }, /* @__PURE__ */ import_react10.default.createElement("i", null, state2 === "done" ? /* @__PURE__ */ import_react10.default.createElement(Icon, { name: "check", size: 12 }) : null), /* @__PURE__ */ import_react10.default.createElement("span", null, label), /* @__PURE__ */ import_react10.default.createElement("small", null, h ? fmtTime(h.at) : ""));
    }))), /* @__PURE__ */ import_react10.default.createElement("div", { className: "card" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "card__title" }, "Order details"), /* @__PURE__ */ import_react10.default.createElement(OrderLines, { order }), order.note && /* @__PURE__ */ import_react10.default.createElement("p", { className: "small" }, /* @__PURE__ */ import_react10.default.createElement("b", null, "Note:"), " ", order.note), /* @__PURE__ */ import_react10.default.createElement("div", { className: "totals" }, /* @__PURE__ */ import_react10.default.createElement("div", null, /* @__PURE__ */ import_react10.default.createElement("span", null, "Interstate delivery"), /* @__PURE__ */ import_react10.default.createElement("span", null, rm(order.fee))), /* @__PURE__ */ import_react10.default.createElement("div", { className: "totals__sum" }, /* @__PURE__ */ import_react10.default.createElement("span", null, "Total"), /* @__PURE__ */ import_react10.default.createElement("span", null, rm(order.total)))), /* @__PURE__ */ import_react10.default.createElement("p", { className: "small muted" }, "Deliver to: ", order.address), order.paymentStatus === "Successful" && /* @__PURE__ */ import_react10.default.createElement(Button, { variant: "ghost", size: "sm", onClick: () => go("receipt", { orderId: order.id }) }, "View receipt")), order.status === "PENDING_PAYMENT" && /* @__PURE__ */ import_react10.default.createElement(Button, { block: true, onClick: () => go("pay", { orderId: order.id }) }, "Pay now"), order.status === "COMPLETED" && /* @__PURE__ */ import_react10.default.createElement("div", { className: "card" }, /* @__PURE__ */ import_react10.default.createElement("h3", { className: "card__title" }, "Delivery completed"), feedback ? /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement(Stars, { value: feedback.rating }), feedback.comment && /* @__PURE__ */ import_react10.default.createElement("p", null, "\u201C", feedback.comment, "\u201D"), feedback.reply ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "reply" }, /* @__PURE__ */ import_react10.default.createElement("b", null, "KandarGo replied"), /* @__PURE__ */ import_react10.default.createElement("p", null, feedback.reply)) : /* @__PURE__ */ import_react10.default.createElement("p", { className: "small muted" }, "Thanks for your feedback. We will reply soon.")) : /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("p", { className: "muted" }, "How was your order?"), /* @__PURE__ */ import_react10.default.createElement(Stars, { value: rating, onChange: setRating, size: 28 }), /* @__PURE__ */ import_react10.default.createElement(Field, { label: "Comments (optional)" }, /* @__PURE__ */ import_react10.default.createElement("textarea", { className: "input", rows: 3, value: comment, onChange: (e) => setComment(e.target.value) })), fbErr && /* @__PURE__ */ import_react10.default.createElement(Notice, { tone: "bad" }, fbErr), /* @__PURE__ */ import_react10.default.createElement(Button, { block: true, onClick: sendFeedback }, "Submit feedback"))))));
  }

  // src/screens/customer/Profile.jsx
  var import_react12 = __toESM(require_react());

  // src/components/DemoTools.jsx
  var import_react11 = __toESM(require_react());
  var GROUPS = [["customer", "Customers"], ["vendor", "Vendors"], ["rider", "Riders"], ["admin", "Admin"]];
  function DemoTools({ user, signIn }) {
    const db = useDB();
    return /* @__PURE__ */ import_react11.default.createElement("details", { className: "demo" }, /* @__PURE__ */ import_react11.default.createElement("summary", null, /* @__PURE__ */ import_react11.default.createElement(Icon, { name: "tool", size: 16 }), " Prototype tools"), /* @__PURE__ */ import_react11.default.createElement("div", { className: "demo__body" }, /* @__PURE__ */ import_react11.default.createElement("label", { className: "check" }, /* @__PURE__ */ import_react11.default.createElement("input", { type: "checkbox", checked: db.settings.failNextPayment, onChange: (e) => setFailNextPayment(e.target.checked) }), "Make the next payment fail"), GROUPS.map(([role, title]) => /* @__PURE__ */ import_react11.default.createElement("div", { key: role }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "eyebrow" }, title), /* @__PURE__ */ import_react11.default.createElement("div", { className: "chips" }, db.users.filter((u) => u.role === role).map((u) => /* @__PURE__ */ import_react11.default.createElement("button", { key: u.id, type: "button", className: "chip" + (user && u.id === user.id ? " is-active" : ""), onClick: () => signIn(u.id) }, u.name))))), /* @__PURE__ */ import_react11.default.createElement(Button, { variant: "ghost", size: "sm", onClick: () => {
      resetDemoData();
      toast("Demo data reset", "info");
    } }, "Reset demo data"), /* @__PURE__ */ import_react11.default.createElement("p", { className: "small muted" }, "Every role shares the same data on this device, so you can place an order as a customer and handle it as the vendor or rider. Passwords for all demo accounts: pass1234")));
  }

  // src/screens/customer/Profile.jsx
  function ProfileScreen({ ctx: ctx2 }) {
    const { user, signOut, signIn } = ctx2;
    const [f, setF] = (0, import_react12.useState)({ name: user.name, phone: user.phone || "", address: user.address || "" });
    const [msg, setMsg] = (0, import_react12.useState)(null);
    const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
    const save = () => {
      const r = manageProfile(user.id, f);
      setMsg({ tone: r.ok ? "ok" : "bad", text: r.message });
    };
    return /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement("header", { className: "topbar" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "topbar__title" }, "Account")), /* @__PURE__ */ import_react12.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "pad" }, /* @__PURE__ */ import_react12.default.createElement(Field, { label: "Full name" }, /* @__PURE__ */ import_react12.default.createElement("input", { className: "input", value: f.name, onChange: set("name") })), /* @__PURE__ */ import_react12.default.createElement(Field, { label: "Email" }, /* @__PURE__ */ import_react12.default.createElement("input", { className: "input", value: user.email, disabled: true })), /* @__PURE__ */ import_react12.default.createElement(Field, { label: "Phone" }, /* @__PURE__ */ import_react12.default.createElement("input", { className: "input", value: f.phone, onChange: set("phone"), placeholder: "012-3456789" })), /* @__PURE__ */ import_react12.default.createElement(Field, { label: "Default delivery address" }, /* @__PURE__ */ import_react12.default.createElement("textarea", { className: "input", rows: 3, value: f.address, onChange: set("address") })), msg && /* @__PURE__ */ import_react12.default.createElement(Notice, { tone: msg.tone }, msg.text), /* @__PURE__ */ import_react12.default.createElement(Button, { block: true, onClick: save }, "Save changes"), /* @__PURE__ */ import_react12.default.createElement(Button, { block: true, variant: "ghost", icon: "logout", onClick: signOut }, "Log out"), /* @__PURE__ */ import_react12.default.createElement(DemoTools, { user, signIn }))));
  }

  // src/screens/customer/CustomerApp.jsx
  var TABS = [["home", "Browse", "home"], ["orders", "Orders", "receipt"], ["cart", "Cart", "cart"], ["profile", "Account", "user"]];
  var TAB_OF = { home: "home", vendor: "home", orders: "orders", track: "orders", receipt: "orders", cart: "cart", pay: "cart", profile: "profile" };
  function CustomerApp({ user, signOut, signIn }) {
    const db = useDB();
    const [route, setRoute] = (0, import_react13.useState)({ name: "home" });
    const [cart, setCart] = (0, import_react13.useState)({ vendorId: null, lines: {} });
    const [note, setNote] = (0, import_react13.useState)("");
    const [switchAsk, setSwitchAsk] = (0, import_react13.useState)(null);
    const count = Object.values(cart.lines).reduce((a, b) => a + b, 0);
    const go = (name, params = {}) => setRoute({ name, ...params });
    function add(item, delta = 1) {
      if (delta > 0 && cart.vendorId && cart.vendorId !== item.vendorId && count > 0) {
        setSwitchAsk(item);
        return;
      }
      setCart((c) => {
        const lines = { ...c.lines };
        const q = (lines[item.id] || 0) + delta;
        if (q <= 0) delete lines[item.id];
        else lines[item.id] = q;
        return { vendorId: Object.keys(lines).length ? item.vendorId : null, lines };
      });
    }
    const ctx2 = { db, user, go, route, cart, setCart, note, setNote, count, add, signOut, signIn };
    const screens = { home: HomeScreen, vendor: VendorScreen, cart: CartScreen, pay: PayScreen, receipt: ReceiptScreen, orders: OrdersScreen, track: TrackScreen, profile: ProfileScreen };
    const Screen = screens[route.name] || HomeScreen;
    const active = TAB_OF[route.name];
    const vendorName = (id) => (db.vendors.find((v) => v.id === id) || {}).name;
    return /* @__PURE__ */ import_react13.default.createElement("div", { className: "app-phone" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "view" }, /* @__PURE__ */ import_react13.default.createElement(Screen, { ctx: ctx2 })), /* @__PURE__ */ import_react13.default.createElement("nav", { className: "tabbar", "aria-label": "Main" }, TABS.map(([key, label, icon]) => /* @__PURE__ */ import_react13.default.createElement("button", { key, type: "button", className: "tabbar__btn" + (active === key ? " is-active" : ""), onClick: () => go(key) }, /* @__PURE__ */ import_react13.default.createElement(Icon, { name: icon, size: 22 }), /* @__PURE__ */ import_react13.default.createElement("span", null, label), key === "cart" && count > 0 && /* @__PURE__ */ import_react13.default.createElement("i", { className: "badge" }, count)))), switchAsk && /* @__PURE__ */ import_react13.default.createElement(Modal, { title: "Start a new cart?", onClose: () => setSwitchAsk(null) }, /* @__PURE__ */ import_react13.default.createElement("p", null, "Your cart has items from ", vendorName(cart.vendorId), ". Adding from ", vendorName(switchAsk.vendorId), " will clear it."), /* @__PURE__ */ import_react13.default.createElement("div", { className: "row row--gap" }, /* @__PURE__ */ import_react13.default.createElement(Button, { variant: "ghost", onClick: () => setSwitchAsk(null) }, "Keep my cart"), /* @__PURE__ */ import_react13.default.createElement(Button, { onClick: () => {
      setCart({ vendorId: switchAsk.vendorId, lines: { [switchAsk.id]: 1 } });
      setSwitchAsk(null);
    } }, "Start new cart"))));
  }

  // src/screens/vendor/VendorApp.jsx
  var import_react14 = __toESM(require_react());
  function OrderCard({ o, db, children }) {
    const customer = db.users.find((u) => u.id === o.customerId);
    return /* @__PURE__ */ import_react14.default.createElement("article", { className: "card ordercard" }, /* @__PURE__ */ import_react14.default.createElement("header", null, /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("b", null, o.id), " ", /* @__PURE__ */ import_react14.default.createElement("span", { className: "muted" }, "\xB7 ", customer.name)), /* @__PURE__ */ import_react14.default.createElement(StatusPill, { status: o.status })), /* @__PURE__ */ import_react14.default.createElement(OrderLines, { order: o }), o.note && /* @__PURE__ */ import_react14.default.createElement("p", { className: "ordercard__note" }, /* @__PURE__ */ import_react14.default.createElement("b", null, "Customisation:"), " ", o.note), /* @__PURE__ */ import_react14.default.createElement("footer", null, /* @__PURE__ */ import_react14.default.createElement("span", { className: "muted small" }, "Paid ", ago(o.paidAt), " \xB7 ", rm(o.total)), /* @__PURE__ */ import_react14.default.createElement("div", { className: "row row--gap" }, children)));
  }
  function Queue({ vendor, db }) {
    const mine = db.orders.filter((o) => o.vendorId === vendor.id);
    const incoming = mine.filter((o) => o.status === "PAID");
    const kitchen = mine.filter((o) => ["RECEIVED", "PREPARING"].includes(o.status));
    const dispatch = mine.filter((o) => ["READY_FOR_DELIVERY", "ASSIGNED", "OUT_FOR_DELIVERY", "ARRIVED"].includes(o.status));
    const todayStart = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0);
    const doneToday = mine.filter((o) => o.status === "COMPLETED" && o.completedAt >= todayStart);
    const riderName = (o) => {
      const u = db.users.find((x) => x.id === o.riderId);
      return u ? u.name : null;
    };
    const act = (fn) => {
      const r = fn();
      toast(r.message, r.ok ? "ok" : "bad");
      const a = r.assignment;
      if (a) toast(a.ok ? `${a.riderName} assigned automatically` : a.message, a.ok ? "ok" : "bad");
    };
    return /* @__PURE__ */ import_react14.default.createElement("div", { className: "grid grid--queue" }, /* @__PURE__ */ import_react14.default.createElement("section", null, /* @__PURE__ */ import_react14.default.createElement("h2", { className: "section__label" }, "Incoming paid orders ", /* @__PURE__ */ import_react14.default.createElement("span", { className: "count" }, incoming.length)), incoming.length === 0 && /* @__PURE__ */ import_react14.default.createElement(Empty, { icon: "bell", title: "No new orders", text: "Paid orders appear here with a sound alert." }), incoming.map((o) => /* @__PURE__ */ import_react14.default.createElement(OrderCard, { key: o.id, o, db }, /* @__PURE__ */ import_react14.default.createElement(Button, { variant: "danger", size: "sm", onClick: () => act(() => receiveOrder(o.id, false)) }, "Reject Order"), /* @__PURE__ */ import_react14.default.createElement(Button, { size: "sm", icon: "check", onClick: () => act(() => receiveOrder(o.id, true)) }, "Accept Order"))), /* @__PURE__ */ import_react14.default.createElement("h2", { className: "section__label" }, "Food preparation ", /* @__PURE__ */ import_react14.default.createElement("span", { className: "count" }, kitchen.length)), kitchen.length === 0 && /* @__PURE__ */ import_react14.default.createElement("p", { className: "muted" }, "Nothing in the kitchen right now."), kitchen.map((o) => /* @__PURE__ */ import_react14.default.createElement(OrderCard, { key: o.id, o, db }, o.status === "RECEIVED" ? /* @__PURE__ */ import_react14.default.createElement(Button, { size: "sm", variant: "accent", onClick: () => act(() => updatePreparationStatus(o.id, "Preparing")) }, "Status: Preparing") : /* @__PURE__ */ import_react14.default.createElement(Button, { size: "sm", icon: "check", onClick: () => act(() => updatePreparationStatus(o.id, "Ready")) }, "Mark: Ready for Delivery")))), /* @__PURE__ */ import_react14.default.createElement("aside", null, /* @__PURE__ */ import_react14.default.createElement("h2", { className: "section__label" }, "Dispatch ", /* @__PURE__ */ import_react14.default.createElement("span", { className: "count" }, dispatch.length)), dispatch.length === 0 && /* @__PURE__ */ import_react14.default.createElement("p", { className: "muted" }, "Orders marked ready are assigned to the nearest online rider automatically."), dispatch.map((o) => /* @__PURE__ */ import_react14.default.createElement("article", { key: o.id, className: "card dispatch" }, /* @__PURE__ */ import_react14.default.createElement("header", null, /* @__PURE__ */ import_react14.default.createElement("b", null, o.id), /* @__PURE__ */ import_react14.default.createElement(StatusPill, { status: o.status })), o.status === "READY_FOR_DELIVERY" && o.awaitingRider ? /* @__PURE__ */ import_react14.default.createElement(import_react14.default.Fragment, null, /* @__PURE__ */ import_react14.default.createElement(Notice, { tone: "warn" }, "No rider is online yet. This order will be assigned as soon as one is."), /* @__PURE__ */ import_react14.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => act(() => assignDeliveryTask(o.id)) }, "Retry assignment")) : /* @__PURE__ */ import_react14.default.createElement("p", { className: "small" }, /* @__PURE__ */ import_react14.default.createElement(Icon, { name: "truck", size: 14 }), " ", riderName(o) || "Assigning rider\u2026"))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "card stat-card" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "eyebrow" }, "Delivered today"), /* @__PURE__ */ import_react14.default.createElement("div", { className: "stat-card__n" }, doneToday.length), /* @__PURE__ */ import_react14.default.createElement("div", { className: "muted small" }, rm(doneToday.reduce((s, o) => s + o.subtotal, 0)), " food sales"))));
  }
  var blank = { name: "", category: "Sets", price: "", desc: "", available: true };
  function MenuManager({ vendor, db }) {
    const items2 = db.menu.filter((m) => m.vendorId === vendor.id);
    const [form, setForm] = (0, import_react14.useState)(null);
    const [err, setErr] = (0, import_react14.useState)("");
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
    function save() {
      const r = manageMenu({ vendorId: vendor.id, item: form });
      if (!r.ok) {
        setErr(r.message);
        return;
      }
      toast(r.message);
      setForm(null);
      setErr("");
    }
    return /* @__PURE__ */ import_react14.default.createElement("section", null, /* @__PURE__ */ import_react14.default.createElement("div", { className: "row row--between" }, /* @__PURE__ */ import_react14.default.createElement("h2", { className: "section__label" }, "Menu items ", /* @__PURE__ */ import_react14.default.createElement("span", { className: "count" }, items2.length)), /* @__PURE__ */ import_react14.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => {
      setForm({ ...blank });
      setErr("");
    } }, "Add item")), form && /* @__PURE__ */ import_react14.default.createElement("div", { className: "card form-card" }, /* @__PURE__ */ import_react14.default.createElement("h3", { className: "card__title" }, form.id ? "Edit menu item" : "New menu item"), /* @__PURE__ */ import_react14.default.createElement("div", { className: "grid grid--form" }, /* @__PURE__ */ import_react14.default.createElement(Field, { label: "Name" }, /* @__PURE__ */ import_react14.default.createElement("input", { className: "input", value: form.name, onChange: set("name") })), /* @__PURE__ */ import_react14.default.createElement(Field, { label: "Category" }, /* @__PURE__ */ import_react14.default.createElement("select", { className: "input", value: form.category, onChange: set("category") }, CATEGORIES.map((c) => /* @__PURE__ */ import_react14.default.createElement("option", { key: c }, c)))), /* @__PURE__ */ import_react14.default.createElement(Field, { label: "Price (RM)" }, /* @__PURE__ */ import_react14.default.createElement("input", { className: "input", type: "number", min: "0", step: "0.5", value: form.price, onChange: set("price") })), /* @__PURE__ */ import_react14.default.createElement(Field, { label: "Description" }, /* @__PURE__ */ import_react14.default.createElement("input", { className: "input", value: form.desc, onChange: set("desc") }))), /* @__PURE__ */ import_react14.default.createElement("label", { className: "check" }, /* @__PURE__ */ import_react14.default.createElement("input", { type: "checkbox", checked: form.available, onChange: (e) => setForm((f) => ({ ...f, available: e.target.checked })) }), " Available to customers"), err && /* @__PURE__ */ import_react14.default.createElement(Notice, { tone: "bad" }, err), /* @__PURE__ */ import_react14.default.createElement("div", { className: "row row--gap" }, /* @__PURE__ */ import_react14.default.createElement(Button, { variant: "ghost", onClick: () => setForm(null) }, "Cancel"), /* @__PURE__ */ import_react14.default.createElement(Button, { onClick: save }, "Save item"))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "tablewrap" }, /* @__PURE__ */ import_react14.default.createElement("table", { className: "table" }, /* @__PURE__ */ import_react14.default.createElement("thead", null, /* @__PURE__ */ import_react14.default.createElement("tr", null, /* @__PURE__ */ import_react14.default.createElement("th", null, "Item"), /* @__PURE__ */ import_react14.default.createElement("th", null, "Category"), /* @__PURE__ */ import_react14.default.createElement("th", { className: "num" }, "Price"), /* @__PURE__ */ import_react14.default.createElement("th", null, "Available"), /* @__PURE__ */ import_react14.default.createElement("th", null))), /* @__PURE__ */ import_react14.default.createElement("tbody", null, items2.map((m) => /* @__PURE__ */ import_react14.default.createElement("tr", { key: m.id, className: m.available ? "" : "is-off" }, /* @__PURE__ */ import_react14.default.createElement("td", null, /* @__PURE__ */ import_react14.default.createElement("b", null, m.name), /* @__PURE__ */ import_react14.default.createElement("div", { className: "small muted" }, m.desc)), /* @__PURE__ */ import_react14.default.createElement("td", null, m.category), /* @__PURE__ */ import_react14.default.createElement("td", { className: "num" }, rm(m.price)), /* @__PURE__ */ import_react14.default.createElement("td", null, /* @__PURE__ */ import_react14.default.createElement(Switch, { on: m.available, label: "Availability of " + m.name, onChange: (v) => {
      setItemAvailability(m.id, v);
      toast("Menu updated successfully");
    } })), /* @__PURE__ */ import_react14.default.createElement("td", null, /* @__PURE__ */ import_react14.default.createElement(Button, { size: "sm", variant: "ghost", icon: "edit", onClick: () => {
      setForm({ ...m });
      setErr("");
    } }, "Edit"))))))));
  }
  function VendorApp({ user, signOut, signIn }) {
    const db = useDB();
    const vendor = db.vendors.find((v) => v.userId === user.id);
    const [tab, setTab] = (0, import_react14.useState)("queue");
    const [sound, setS] = (0, import_react14.useState)(soundOn());
    if (!vendor) return /* @__PURE__ */ import_react14.default.createElement(Empty, { title: "No vendor profile" });
    const waiting = db.orders.filter((o) => o.vendorId === vendor.id && o.status === "PAID").length;
    return /* @__PURE__ */ import_react14.default.createElement("div", { className: "app-desk" }, /* @__PURE__ */ import_react14.default.createElement("header", { className: "desk-top" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "desk-top__brand" }, /* @__PURE__ */ import_react14.default.createElement(Brand, null), /* @__PURE__ */ import_react14.default.createElement("span", { className: "desk-top__role" }, "Vendor")), /* @__PURE__ */ import_react14.default.createElement("nav", { className: "desk-nav", "aria-label": "Vendor" }, /* @__PURE__ */ import_react14.default.createElement("button", { type: "button", className: tab === "queue" ? "is-active" : "", onClick: () => setTab("queue") }, "Active Order Queue", waiting > 0 && /* @__PURE__ */ import_react14.default.createElement("i", { className: "badge" }, waiting)), /* @__PURE__ */ import_react14.default.createElement("button", { type: "button", className: tab === "menu" ? "is-active" : "", onClick: () => setTab("menu") }, "Manage Menu")), /* @__PURE__ */ import_react14.default.createElement("div", { className: "desk-top__end" }, /* @__PURE__ */ import_react14.default.createElement("button", { type: "button", className: "iconbtn", "aria-label": sound ? "Mute order alerts" : "Unmute order alerts", onClick: () => {
      setSound(!sound);
      setS(!sound);
    } }, /* @__PURE__ */ import_react14.default.createElement(Icon, { name: sound ? "volume" : "mute" })), /* @__PURE__ */ import_react14.default.createElement("span", { className: "desk-top__user" }, vendor.name), /* @__PURE__ */ import_react14.default.createElement(Button, { variant: "ghost", size: "sm", icon: "logout", onClick: signOut }, "Log out"))), /* @__PURE__ */ import_react14.default.createElement("main", { className: "desk-main" }, tab === "queue" ? /* @__PURE__ */ import_react14.default.createElement(Queue, { vendor, db }) : /* @__PURE__ */ import_react14.default.createElement(MenuManager, { vendor, db }), /* @__PURE__ */ import_react14.default.createElement(DemoTools, { user, signIn })));
  }

  // src/screens/rider/RiderApp.jsx
  var import_react15 = __toESM(require_react());
  function NavView({ order, vendor, onClose }) {
    const now = useNow(1e3);
    const p = tripProgress(order, now);
    const toVendor = order.status === "ASSIGNED";
    return /* @__PURE__ */ import_react15.default.createElement(import_react15.default.Fragment, null, /* @__PURE__ */ import_react15.default.createElement("header", { className: "topbar topbar--back" }, /* @__PURE__ */ import_react15.default.createElement("button", { type: "button", className: "iconbtn", onClick: onClose, "aria-label": "Close navigation" }, /* @__PURE__ */ import_react15.default.createElement(Icon, { name: "back" })), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "topbar__title" }, "GPS navigation"), /* @__PURE__ */ import_react15.default.createElement("div", { className: "eyebrow" }, toVendor ? "To pickup" : "To delivery address"))), /* @__PURE__ */ import_react15.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "pad" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "card card--map" }, /* @__PURE__ */ import_react15.default.createElement(RouteMap, { progress: p, fromLabel: "Penang", toLabel: toVendor ? "Pickup" : "Drop-off", avoid: true, riderVisible: true }), /* @__PURE__ */ import_react15.default.createElement("div", { className: "mapinfo" }, /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("span", { className: "eyebrow" }, "Route"), /* @__PURE__ */ import_react15.default.createElement("b", null, "PLUS Highway \xB7 fastest")), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("span", { className: "eyebrow" }, "ETA"), /* @__PURE__ */ import_react15.default.createElement("b", null, toVendor ? "8 min" : fmtDuration(etaMinutes(p)))))), /* @__PURE__ */ import_react15.default.createElement(Notice, { tone: "warn" }, /* @__PURE__ */ import_react15.default.createElement("b", null, "Traffic ahead near Tapah."), " Rerouted via the old trunk road, saving about 35 minutes."), /* @__PURE__ */ import_react15.default.createElement("div", { className: "card" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "eyebrow" }, toVendor ? "Pickup" : "Drop-off"), /* @__PURE__ */ import_react15.default.createElement("b", null, toVendor ? `${vendor.name}, ${vendor.area}` : order.address)))));
  }
  function RiderApp({ user, signOut, signIn }) {
    const db = useDB();
    const rider = db.riders.find((r) => r.userId === user.id);
    const [tab, setTab] = (0, import_react15.useState)("task");
    const [nav, setNav] = (0, import_react15.useState)(false);
    const [code, setCode] = (0, import_react15.useState)("");
    const [err, setErr] = (0, import_react15.useState)("");
    if (!rider) return /* @__PURE__ */ import_react15.default.createElement(Empty, { title: "No rider profile" });
    const task = db.orders.find((o) => o.riderId === user.id && RIDER_TASK.includes(o.status));
    const vendor = task && db.vendors.find((v) => v.id === task.vendorId);
    const customer = task && db.users.find((u) => u.id === task.customerId);
    const done = db.orders.filter((o) => o.riderId === user.id && o.status === "COMPLETED");
    const toggle = (on) => {
      const r = setRiderAvailability(user.id, on);
      toast(r.message, r.ok ? "ok" : "bad");
    };
    const status = (s) => {
      const r = updateDeliveryStatus(task.id, user.id, s);
      toast(r.message, r.ok ? "ok" : "bad");
    };
    const scan = () => {
      const r = verifyDelivery(task.id, user.id, code);
      if (!r.ok) {
        setErr(r.message);
        return;
      }
      setErr("");
      setCode("");
      toast(r.message);
    };
    if (nav && task) return /* @__PURE__ */ import_react15.default.createElement("div", { className: "app-phone" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "view" }, /* @__PURE__ */ import_react15.default.createElement(NavView, { order: task, vendor, onClose: () => setNav(false) })));
    return /* @__PURE__ */ import_react15.default.createElement("div", { className: "app-phone" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "view" }, /* @__PURE__ */ import_react15.default.createElement("header", { className: "topbar" }, /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "eyebrow" }, "Rider dashboard"), /* @__PURE__ */ import_react15.default.createElement("div", { className: "topbar__title" }, user.name)), /* @__PURE__ */ import_react15.default.createElement("label", { className: "status-toggle" }, /* @__PURE__ */ import_react15.default.createElement("span", { className: rider.online ? "is-online" : "" }, rider.online ? "ONLINE" : "OFFLINE"), /* @__PURE__ */ import_react15.default.createElement(Switch, { on: rider.online, label: "Availability", onChange: toggle }))), /* @__PURE__ */ import_react15.default.createElement("div", { className: "view__body" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "pad" }, tab === "task" && !task && /* @__PURE__ */ import_react15.default.createElement(Empty, { icon: "truck", title: rider.online ? "Waiting for a task" : "You are offline", text: rider.online ? "Ready orders are assigned to the nearest online rider. You will get an alert here." : "Switch to online to receive delivery tasks." }), tab === "task" && task && /* @__PURE__ */ import_react15.default.createElement(import_react15.default.Fragment, null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "card taskcard" }, /* @__PURE__ */ import_react15.default.createElement("header", null, /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "eyebrow" }, "Assigned delivery task"), /* @__PURE__ */ import_react15.default.createElement("b", null, task.id)), /* @__PURE__ */ import_react15.default.createElement(StatusPill, { status: task.status })), /* @__PURE__ */ import_react15.default.createElement("dl", { className: "kv" }, /* @__PURE__ */ import_react15.default.createElement("dt", null, "Pickup"), /* @__PURE__ */ import_react15.default.createElement("dd", null, vendor.name, /* @__PURE__ */ import_react15.default.createElement("small", null, vendor.area, ", ", vendor.city)), /* @__PURE__ */ import_react15.default.createElement("dt", null, "Drop-off"), /* @__PURE__ */ import_react15.default.createElement("dd", null, task.address), /* @__PURE__ */ import_react15.default.createElement("dt", null, "Customer"), /* @__PURE__ */ import_react15.default.createElement("dd", null, customer.name, customer.phone ? ` \xB7 ${customer.phone}` : "")), /* @__PURE__ */ import_react15.default.createElement(OrderLines, { order: task }), task.note && /* @__PURE__ */ import_react15.default.createElement("p", { className: "small" }, /* @__PURE__ */ import_react15.default.createElement("b", null, "Note:"), " ", task.note), /* @__PURE__ */ import_react15.default.createElement("p", { className: "small muted" }, "Order total ", rm(task.total), " \xB7 paid online")), /* @__PURE__ */ import_react15.default.createElement(Button, { block: true, variant: "ghost", icon: "nav", onClick: () => setNav(true) }, "Open GPS navigation route"), task.status === "ASSIGNED" && /* @__PURE__ */ import_react15.default.createElement(Button, { block: true, variant: "accent", onClick: () => status("OUT_FOR_DELIVERY") }, "Update status: Out for delivery"), task.status === "OUT_FOR_DELIVERY" && /* @__PURE__ */ import_react15.default.createElement(Button, { block: true, variant: "accent", onClick: () => status("ARRIVED") }, "I have arrived at the address"), task.status === "ARRIVED" && /* @__PURE__ */ import_react15.default.createElement("div", { className: "card scan" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "eyebrow" }, "QR code delivery verification"), /* @__PURE__ */ import_react15.default.createElement("div", { className: "viewfinder" }, /* @__PURE__ */ import_react15.default.createElement("span", null), /* @__PURE__ */ import_react15.default.createElement("span", null), /* @__PURE__ */ import_react15.default.createElement("span", null), /* @__PURE__ */ import_react15.default.createElement("span", null), /* @__PURE__ */ import_react15.default.createElement("p", null, "Align the customer\u2019s QR code here")), /* @__PURE__ */ import_react15.default.createElement("p", { className: "small muted" }, "Camera scanning needs a secure device. In this prototype, type the code shown under the customer\u2019s QR."), /* @__PURE__ */ import_react15.default.createElement(Field, { label: "Code from customer" }, /* @__PURE__ */ import_react15.default.createElement("input", { className: "input input--code", value: code, onChange: (e) => setCode(e.target.value), placeholder: "ABC-123", autoCapitalize: "characters" })), err && /* @__PURE__ */ import_react15.default.createElement(Notice, { tone: "bad" }, err), /* @__PURE__ */ import_react15.default.createElement(Button, { block: true, onClick: scan }, "Scan QR Code & Complete Delivery"), /* @__PURE__ */ import_react15.default.createElement("button", { type: "button", className: "linkbtn", onClick: () => setCode(formatToken(task.qrToken)) }, "Demo shortcut: fill in the customer\u2019s code"))), tab === "account" && /* @__PURE__ */ import_react15.default.createElement(import_react15.default.Fragment, null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "card" }, /* @__PURE__ */ import_react15.default.createElement("dl", { className: "kv" }, /* @__PURE__ */ import_react15.default.createElement("dt", null, "Vehicle"), /* @__PURE__ */ import_react15.default.createElement("dd", null, rider.vehicle), /* @__PURE__ */ import_react15.default.createElement("dt", null, "Plate"), /* @__PURE__ */ import_react15.default.createElement("dd", null, rider.plate), /* @__PURE__ */ import_react15.default.createElement("dt", null, "Rating"), /* @__PURE__ */ import_react15.default.createElement("dd", null, rider.rating), /* @__PURE__ */ import_react15.default.createElement("dt", null, "Deliveries"), /* @__PURE__ */ import_react15.default.createElement("dd", null, rider.trips), /* @__PURE__ */ import_react15.default.createElement("dt", null, "Done in this demo"), /* @__PURE__ */ import_react15.default.createElement("dd", null, done.length))), /* @__PURE__ */ import_react15.default.createElement(Button, { block: true, variant: "ghost", icon: "logout", onClick: signOut }, "Log out"), /* @__PURE__ */ import_react15.default.createElement(DemoTools, { user, signIn }))))), /* @__PURE__ */ import_react15.default.createElement("nav", { className: "tabbar", "aria-label": "Rider" }, /* @__PURE__ */ import_react15.default.createElement("button", { type: "button", className: "tabbar__btn" + (tab === "task" ? " is-active" : ""), onClick: () => setTab("task") }, /* @__PURE__ */ import_react15.default.createElement(Icon, { name: "truck", size: 22 }), /* @__PURE__ */ import_react15.default.createElement("span", null, "Task"), task && /* @__PURE__ */ import_react15.default.createElement("i", { className: "badge" }, "1")), /* @__PURE__ */ import_react15.default.createElement("button", { type: "button", className: "tabbar__btn" + (tab === "account" ? " is-active" : ""), onClick: () => setTab("account") }, /* @__PURE__ */ import_react15.default.createElement(Icon, { name: "user", size: 22 }), /* @__PURE__ */ import_react15.default.createElement("span", null, "Account"))));
  }

  // src/screens/admin/AdminApp.jsx
  var import_react16 = __toESM(require_react());
  var Kpi = ({ label, value, sub }) => /* @__PURE__ */ import_react16.default.createElement("div", { className: "kpi" }, /* @__PURE__ */ import_react16.default.createElement("span", { className: "eyebrow" }, label), /* @__PURE__ */ import_react16.default.createElement("b", null, value), sub && /* @__PURE__ */ import_react16.default.createElement("small", null, sub));
  function Overview({ db }) {
    const m = overview(db);
    const max = Math.max(1, ...m.months.map((x) => x.revenue));
    const vname = (id) => db.vendors.find((v) => v.id === id).name;
    const rname = (id) => {
      const u = db.users.find((x) => x.id === id);
      return u ? u.name : "Not assigned";
    };
    return /* @__PURE__ */ import_react16.default.createElement(import_react16.default.Fragment, null, /* @__PURE__ */ import_react16.default.createElement("div", { className: "kpis" }, /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Total revenue", value: rm(m.totalRevenue), sub: "All paid orders" }), /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Active orders", value: m.activeOrders, sub: "Paid, not yet delivered" }), /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Avg delivery time", value: fmtDuration(m.avgDeliveryMin), sub: "Payment to doorstep" }), /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Riders online", value: `${m.ridersOnline} / ${m.ridersTotal}`, sub: "Available for tasks" })), /* @__PURE__ */ import_react16.default.createElement("div", { className: "grid grid--two" }, /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, "Monthly revenue"), /* @__PURE__ */ import_react16.default.createElement("div", { className: "bars" }, m.months.map((x) => /* @__PURE__ */ import_react16.default.createElement("div", { key: x.key, className: "bars__col", title: `${x.orders} orders` }, /* @__PURE__ */ import_react16.default.createElement("span", { className: "bars__val" }, x.revenue ? Math.round(x.revenue) : ""), /* @__PURE__ */ import_react16.default.createElement("i", { style: { height: Math.max(2, x.revenue / max * 150) + "px" } }), /* @__PURE__ */ import_react16.default.createElement("span", null, x.label)))), /* @__PURE__ */ import_react16.default.createElement("p", { className: "small muted" }, "Revenue in RM, including delivery fees.")), /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, "Customer feedback"), /* @__PURE__ */ import_react16.default.createElement("div", { className: "feedsum" }, /* @__PURE__ */ import_react16.default.createElement("b", null, m.fbAvg.toFixed(1)), /* @__PURE__ */ import_react16.default.createElement(Stars, { value: m.fbAvg }), /* @__PURE__ */ import_react16.default.createElement("small", null, db.feedback.length, " reviews \xB7 ", m.fbUnreplied, " awaiting a reply")))), /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, "Active orders and rider assignments"), m.activeList.length === 0 ? /* @__PURE__ */ import_react16.default.createElement(Empty, { icon: "receipt", title: "No active orders" }) : /* @__PURE__ */ import_react16.default.createElement("div", { className: "tablewrap" }, /* @__PURE__ */ import_react16.default.createElement("table", { className: "table" }, /* @__PURE__ */ import_react16.default.createElement("thead", null, /* @__PURE__ */ import_react16.default.createElement("tr", null, /* @__PURE__ */ import_react16.default.createElement("th", null, "Order"), /* @__PURE__ */ import_react16.default.createElement("th", null, "Vendor"), /* @__PURE__ */ import_react16.default.createElement("th", null, "Customer"), /* @__PURE__ */ import_react16.default.createElement("th", null, "Status"), /* @__PURE__ */ import_react16.default.createElement("th", null, "Rider"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Total"))), /* @__PURE__ */ import_react16.default.createElement("tbody", null, m.activeList.map((o) => /* @__PURE__ */ import_react16.default.createElement("tr", { key: o.id }, /* @__PURE__ */ import_react16.default.createElement("td", null, /* @__PURE__ */ import_react16.default.createElement("b", null, o.id)), /* @__PURE__ */ import_react16.default.createElement("td", null, vname(o.vendorId)), /* @__PURE__ */ import_react16.default.createElement("td", null, db.users.find((u) => u.id === o.customerId).name), /* @__PURE__ */ import_react16.default.createElement("td", null, /* @__PURE__ */ import_react16.default.createElement(StatusPill, { status: o.status })), /* @__PURE__ */ import_react16.default.createElement("td", null, rname(o.riderId)), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, rm(o.total)))))))), /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, "Riders"), /* @__PURE__ */ import_react16.default.createElement("div", { className: "tablewrap" }, /* @__PURE__ */ import_react16.default.createElement("table", { className: "table" }, /* @__PURE__ */ import_react16.default.createElement("thead", null, /* @__PURE__ */ import_react16.default.createElement("tr", null, /* @__PURE__ */ import_react16.default.createElement("th", null, "Rider"), /* @__PURE__ */ import_react16.default.createElement("th", null, "Vehicle"), /* @__PURE__ */ import_react16.default.createElement("th", null, "Status"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Rating"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Deliveries"))), /* @__PURE__ */ import_react16.default.createElement("tbody", null, db.riders.map((r) => {
      const busy = db.orders.some((o) => o.riderId === r.userId && ["ASSIGNED", "OUT_FOR_DELIVERY", "ARRIVED"].includes(o.status));
      return /* @__PURE__ */ import_react16.default.createElement("tr", { key: r.userId }, /* @__PURE__ */ import_react16.default.createElement("td", null, /* @__PURE__ */ import_react16.default.createElement("b", null, rname(r.userId))), /* @__PURE__ */ import_react16.default.createElement("td", null, r.vehicle, " \xB7 ", r.plate), /* @__PURE__ */ import_react16.default.createElement("td", null, !r.online ? /* @__PURE__ */ import_react16.default.createElement(Pill, { tone: "muted" }, "Offline") : busy ? /* @__PURE__ */ import_react16.default.createElement(Pill, { tone: "accent" }, "On a delivery") : /* @__PURE__ */ import_react16.default.createElement(Pill, { tone: "ok" }, "Available")), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, r.rating), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, r.trips));
    }))))));
  }
  function Reports() {
    const today = Date.now();
    const [type, setType] = (0, import_react16.useState)("Monthly Revenue Summary");
    const [start, setStart] = (0, import_react16.useState)(toInputDate(today - 30 * 864e5));
    const [end, setEnd] = (0, import_react16.useState)(toInputDate(today));
    const [err, setErr] = (0, import_react16.useState)("");
    const [rep, setRep] = (0, import_react16.useState)(null);
    const run = () => {
      const r = generateReports({ reportType: type, startDate: start, endDate: end });
      if (!r.ok) {
        setErr(r.message);
        setRep(null);
        return;
      }
      setErr("");
      setRep(r.data);
    };
    return /* @__PURE__ */ import_react16.default.createElement(import_react16.default.Fragment, null, /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel no-print" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, "Operational & sales report generator"), /* @__PURE__ */ import_react16.default.createElement("div", { className: "grid grid--form" }, /* @__PURE__ */ import_react16.default.createElement(Field, { label: "Report type" }, /* @__PURE__ */ import_react16.default.createElement("select", { className: "input", value: type, onChange: (e) => setType(e.target.value) }, /* @__PURE__ */ import_react16.default.createElement("option", null, "Monthly Revenue Summary"), /* @__PURE__ */ import_react16.default.createElement("option", null, "Vendor Sales Summary"), /* @__PURE__ */ import_react16.default.createElement("option", null, "Rider Performance"))), /* @__PURE__ */ import_react16.default.createElement(Field, { label: "Start date" }, /* @__PURE__ */ import_react16.default.createElement("input", { className: "input", type: "date", value: start, onChange: (e) => setStart(e.target.value) })), /* @__PURE__ */ import_react16.default.createElement(Field, { label: "End date" }, /* @__PURE__ */ import_react16.default.createElement("input", { className: "input", type: "date", value: end, onChange: (e) => setEnd(e.target.value) }))), err && /* @__PURE__ */ import_react16.default.createElement(Notice, { tone: "bad" }, err), /* @__PURE__ */ import_react16.default.createElement("div", { className: "row row--gap" }, /* @__PURE__ */ import_react16.default.createElement(Button, { onClick: run }, "Generate report"), /* @__PURE__ */ import_react16.default.createElement(Button, { variant: "ghost", icon: "print", disabled: !rep, onClick: () => window.print() }, "Export report (PDF)"))), rep && /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel print-area" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, rep.reportType), /* @__PURE__ */ import_react16.default.createElement("p", { className: "muted small" }, fmtDate(/* @__PURE__ */ new Date(rep.startDate + "T00:00:00")), " to ", fmtDate(/* @__PURE__ */ new Date(rep.endDate + "T00:00:00")), " \xB7 generated ", fmtDateTime(rep.generatedAt)), /* @__PURE__ */ import_react16.default.createElement("div", { className: "kpis" }, /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Total revenue", value: rm(rep.totalRevenue), sub: `${rep.orderCount} paid orders` }), /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Active orders", value: rep.activeOrders }), /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Workers", value: `${rep.workers.online} online / ${rep.workers.total}` }), /* @__PURE__ */ import_react16.default.createElement(Kpi, { label: "Avg delivery time", value: fmtDuration(rep.avgDeliveryMin) })), rep.reportType === "Monthly Revenue Summary" && (rep.monthly.length === 0 ? /* @__PURE__ */ import_react16.default.createElement("p", { className: "muted" }, "No paid orders in this range.") : /* @__PURE__ */ import_react16.default.createElement("div", { className: "tablewrap" }, /* @__PURE__ */ import_react16.default.createElement("table", { className: "table" }, /* @__PURE__ */ import_react16.default.createElement("thead", null, /* @__PURE__ */ import_react16.default.createElement("tr", null, /* @__PURE__ */ import_react16.default.createElement("th", null, "Month"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Orders"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Revenue"))), /* @__PURE__ */ import_react16.default.createElement("tbody", null, rep.monthly.map((m) => /* @__PURE__ */ import_react16.default.createElement("tr", { key: m.key }, /* @__PURE__ */ import_react16.default.createElement("td", null, m.label), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, m.orders), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, rm(m.revenue)))))))), rep.reportType === "Vendor Sales Summary" && /* @__PURE__ */ import_react16.default.createElement("div", { className: "tablewrap" }, /* @__PURE__ */ import_react16.default.createElement("table", { className: "table" }, /* @__PURE__ */ import_react16.default.createElement("thead", null, /* @__PURE__ */ import_react16.default.createElement("tr", null, /* @__PURE__ */ import_react16.default.createElement("th", null, "Vendor"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Orders"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Revenue"))), /* @__PURE__ */ import_react16.default.createElement("tbody", null, rep.vendors.map((v) => /* @__PURE__ */ import_react16.default.createElement("tr", { key: v.name }, /* @__PURE__ */ import_react16.default.createElement("td", null, v.name), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, v.orders), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, rm(v.revenue))))))), rep.reportType === "Rider Performance" && /* @__PURE__ */ import_react16.default.createElement("div", { className: "tablewrap" }, /* @__PURE__ */ import_react16.default.createElement("table", { className: "table" }, /* @__PURE__ */ import_react16.default.createElement("thead", null, /* @__PURE__ */ import_react16.default.createElement("tr", null, /* @__PURE__ */ import_react16.default.createElement("th", null, "Rider"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Deliveries"), /* @__PURE__ */ import_react16.default.createElement("th", { className: "num" }, "Avg time"))), /* @__PURE__ */ import_react16.default.createElement("tbody", null, rep.riderStats.map((r) => /* @__PURE__ */ import_react16.default.createElement("tr", { key: r.name }, /* @__PURE__ */ import_react16.default.createElement("td", null, r.name), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, r.deliveries), /* @__PURE__ */ import_react16.default.createElement("td", { className: "num" }, fmtDuration(r.avgMin))))))), /* @__PURE__ */ import_react16.default.createElement("p", { className: "small muted" }, "Customer feedback in range: ", rep.feedback.count, " reviews, average ", rep.feedback.avg ? rep.feedback.avg.toFixed(1) : "\u2014", ", ", rep.feedback.unreplied, " awaiting reply.")));
  }
  function Feedback({ db }) {
    const [filter, setFilter] = (0, import_react16.useState)("all");
    const [sel, setSel] = (0, import_react16.useState)(null);
    const [text, setText] = (0, import_react16.useState)("");
    const [err, setErr] = (0, import_react16.useState)("");
    const list = [...db.feedback].sort((a, b) => b.createdAt - a.createdAt).filter((f) => filter === "all" || !f.reply);
    const cur = db.feedback.find((f) => f.id === sel) || null;
    const submit = () => {
      const r = replyToFeedback(cur.id, text);
      if (!r.ok) {
        setErr(r.message);
        return;
      }
      setErr("");
      setText("");
      toast(r.message);
    };
    return /* @__PURE__ */ import_react16.default.createElement("div", { className: "grid grid--split" }, /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "row row--between" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, "Customer feedback"), /* @__PURE__ */ import_react16.default.createElement("div", { className: "chips" }, /* @__PURE__ */ import_react16.default.createElement("button", { type: "button", className: "chip" + (filter === "all" ? " is-active" : ""), onClick: () => setFilter("all") }, "All"), /* @__PURE__ */ import_react16.default.createElement("button", { type: "button", className: "chip" + (filter === "open" ? " is-active" : ""), onClick: () => setFilter("open") }, "Needs reply"))), list.length === 0 && /* @__PURE__ */ import_react16.default.createElement(Empty, { icon: "chat", title: "Nothing to show" }), /* @__PURE__ */ import_react16.default.createElement("ul", { className: "list" }, list.map((f) => /* @__PURE__ */ import_react16.default.createElement("li", { key: f.id }, /* @__PURE__ */ import_react16.default.createElement("button", { type: "button", className: "list__item" + (sel === f.id ? " is-selected" : ""), onClick: () => {
      setSel(f.id);
      setText("");
      setErr("");
    } }, /* @__PURE__ */ import_react16.default.createElement("span", null, /* @__PURE__ */ import_react16.default.createElement("b", null, f.customerName), /* @__PURE__ */ import_react16.default.createElement("small", null, f.id, " \xB7 ", f.orderId, " \xB7 ", fmtDate(f.createdAt)), /* @__PURE__ */ import_react16.default.createElement("small", { className: "clip" }, f.comment || "No comment")), /* @__PURE__ */ import_react16.default.createElement("span", { className: "list__end" }, /* @__PURE__ */ import_react16.default.createElement(Stars, { value: f.rating, size: 14 }), f.reply ? /* @__PURE__ */ import_react16.default.createElement(Pill, { tone: "ok" }, "Replied") : /* @__PURE__ */ import_react16.default.createElement(Pill, { tone: "warn" }, "Needs reply"))))))), /* @__PURE__ */ import_react16.default.createElement("section", { className: "panel" }, !cur ? /* @__PURE__ */ import_react16.default.createElement(Empty, { icon: "chat", title: "Select a feedback record", text: "Choose one from the list to read it and reply." }) : /* @__PURE__ */ import_react16.default.createElement(import_react16.default.Fragment, null, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "panel__title" }, "Feedback ", cur.id), /* @__PURE__ */ import_react16.default.createElement("dl", { className: "kv" }, /* @__PURE__ */ import_react16.default.createElement("dt", null, "Customer"), /* @__PURE__ */ import_react16.default.createElement("dd", null, cur.customerName), /* @__PURE__ */ import_react16.default.createElement("dt", null, "Order"), /* @__PURE__ */ import_react16.default.createElement("dd", null, cur.orderId), /* @__PURE__ */ import_react16.default.createElement("dt", null, "Rating"), /* @__PURE__ */ import_react16.default.createElement("dd", null, /* @__PURE__ */ import_react16.default.createElement(Stars, { value: cur.rating }), " ", cur.rating, " / 5"), /* @__PURE__ */ import_react16.default.createElement("dt", null, "Received"), /* @__PURE__ */ import_react16.default.createElement("dd", null, fmtDateTime(cur.createdAt))), /* @__PURE__ */ import_react16.default.createElement("blockquote", { className: "quote" }, cur.comment || "The customer left no comment."), cur.reply && /* @__PURE__ */ import_react16.default.createElement("div", { className: "reply" }, /* @__PURE__ */ import_react16.default.createElement("b", null, "Administrator reply \xB7 ", fmtDate(cur.repliedAt)), /* @__PURE__ */ import_react16.default.createElement("p", null, cur.reply)), /* @__PURE__ */ import_react16.default.createElement(Field, { label: cur.reply ? "Update reply" : "Admin reply" }, /* @__PURE__ */ import_react16.default.createElement("textarea", { className: "input", rows: 4, value: text, onChange: (e) => setText(e.target.value), placeholder: "Thank you for your feedback!" })), err && /* @__PURE__ */ import_react16.default.createElement(Notice, { tone: "bad" }, err), /* @__PURE__ */ import_react16.default.createElement(Button, { onClick: submit }, "Submit reply & update"))));
  }
  function AdminApp({ user, signOut, signIn }) {
    const db = useDB();
    const [tab, setTab] = (0, import_react16.useState)("overview");
    const open = db.feedback.filter((f) => !f.reply).length;
    const tabs = [["overview", "Overview"], ["reports", "Reports"], ["feedback", "Feedback"]];
    return /* @__PURE__ */ import_react16.default.createElement("div", { className: "app-desk" }, /* @__PURE__ */ import_react16.default.createElement("header", { className: "desk-top" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "desk-top__brand" }, /* @__PURE__ */ import_react16.default.createElement(Brand, null), /* @__PURE__ */ import_react16.default.createElement("span", { className: "desk-top__role" }, "Administrator")), /* @__PURE__ */ import_react16.default.createElement("nav", { className: "desk-nav", "aria-label": "Admin" }, tabs.map(([k, l]) => /* @__PURE__ */ import_react16.default.createElement("button", { key: k, type: "button", className: tab === k ? "is-active" : "", onClick: () => setTab(k) }, l, k === "feedback" && open > 0 && /* @__PURE__ */ import_react16.default.createElement("i", { className: "badge" }, open)))), /* @__PURE__ */ import_react16.default.createElement("div", { className: "desk-top__end" }, /* @__PURE__ */ import_react16.default.createElement("span", { className: "desk-top__user" }, user.name), /* @__PURE__ */ import_react16.default.createElement(Button, { variant: "ghost", size: "sm", icon: "logout", onClick: signOut }, "Log out"))), /* @__PURE__ */ import_react16.default.createElement("main", { className: "desk-main" }, tab === "overview" && /* @__PURE__ */ import_react16.default.createElement(Overview, { db }), tab === "reports" && /* @__PURE__ */ import_react16.default.createElement(Reports, null), tab === "feedback" && /* @__PURE__ */ import_react16.default.createElement(Feedback, { db }), /* @__PURE__ */ import_react16.default.createElement(DemoTools, { user, signIn })));
  }

  // src/App.jsx
  var SKEY = "kandargo.session";
  var memory = null;
  var readSession = () => {
    try {
      return sessionStorage.getItem(SKEY);
    } catch (e) {
      return memory;
    }
  };
  var writeSession = (id) => {
    memory = id;
    try {
      id ? sessionStorage.setItem(SKEY, id) : sessionStorage.removeItem(SKEY);
    } catch (e) {
    }
  };
  var SHELLS = { customer: CustomerApp, vendor: VendorApp, rider: RiderApp, admin: AdminApp };
  function App() {
    const db = useDB();
    const [session, setSession] = (0, import_react17.useState)(readSession);
    const user = db.users.find((u) => u.id === session) || null;
    const signIn = (id) => {
      writeSession(id);
      setSession(id);
    };
    const signOut = () => {
      writeSession(null);
      setSession(null);
    };
    useNotifier(user);
    const Shell = user && SHELLS[user.role];
    return /* @__PURE__ */ import_react17.default.createElement(import_react17.default.Fragment, null, /* @__PURE__ */ import_react17.default.createElement(Toasts, null), Shell ? /* @__PURE__ */ import_react17.default.createElement(Shell, { key: user.id, user, signOut, signIn }) : /* @__PURE__ */ import_react17.default.createElement(AuthScreen, { onSignIn: signIn }));
  }

  // src/main.jsx
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ import_react18.default.createElement(App, null));
  var loader = document.getElementById("loader");
  if (loader) {
    loader.classList.add("hide");
    setTimeout(() => loader.remove(), 400);
  }
  window.__appReady = true;
})();
