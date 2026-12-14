(function () {
  'use strict';

  var React = window.React;
  var useState = React.useState;
  var useMemo = React.useMemo;
  var KG = window.KandarGo;
  var h = KG.h;
  var F = KG.F;

  var Icon = KG.components.Icon;
  var Brand = KG.components.Brand;
  var Button = KG.components.Button;
  var Empty = KG.components.Empty;
  var Field = KG.components.Field;
  var Modal = KG.components.Modal;
  var Notice = KG.components.Notice;
  var OrderLines = KG.components.OrderLines;
  var QR = KG.components.QR;
  var RouteMap = KG.components.RouteMap;
  var Stars = KG.components.Stars;
  var StatusPill = KG.components.StatusPill;
  var Stepper = KG.components.Stepper;
  var DemoTools = KG.components.DemoTools;

  var useDB = KG.store.useDB;
  var useNow = KG.hooks.useNow;
  var browseMenu = KG.selectors.browseMenu;
  var CATEGORIES = KG.selectors.CATEGORIES;

  var actions = KG.actions;
  var cartTotals = KG.lib.pricing.cartTotals;
  var fmt = KG.lib.format;
  var sm = KG.lib.stateMachine;
  var tracking = KG.lib.tracking;
  var toast = KG.lib.toast.toast;

  /* ───────── Browse: Home & Vendor Menu ───────── */
  var CATS = ['All'].concat(CATEGORIES);
  function Chips(props) {
    return h('div', { className: 'chips chips--scroll' },
      CATS.map(function (c) {
        return h('button', {
          key: c, type: 'button',
          className: 'chip' + (props.value === c ? ' is-active' : ''),
          onClick: function () { props.onChange(c); }
        }, c);
      })
    );
  }

  function HomeScreen(props) {
    var ctx = props.ctx;
    var db = ctx.db, go = ctx.go, user = ctx.user;
    var _q = useState(''), q = _q[0], setQ = _q[1];
    var _cat = useState('All'), cat = _cat[0], setCat = _cat[1];
    var filtering = q.trim() !== '' || cat !== 'All';
    var kw = q.trim().toLowerCase();
    var matches = function (v) {
      return browseMenu(db, { vendorId: v.id, category: cat, keyword: q }).items.filter(function (i) { return i.available; });
    };
    var vendors = db.vendors.filter(function (v) {
      return !filtering || (cat === 'All' && v.name.toLowerCase().includes(kw)) || matches(v).length > 0;
    });
    var dishes = filtering ? db.vendors.reduce(function (acc, v) {
      return acc.concat(matches(v).map(function (i) { return Object.assign({}, i, { vendor: v }); }));
    }, []) : [];
    var where = (user.address || 'Set your address in Account').split(',').slice(0, 2).join(',');

    return h(F, null,
      h('header', { className: 'topbar' },
        h('div', null,
          h('div', { className: 'eyebrow' }, 'Delivering to'),
          h('div', { className: 'topbar__title' }, where)
        ),
        h(Brand, null)
      ),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          h('div', { className: 'search' },
            h(Icon, { name: 'search', size: 18 }),
            h('input', { value: q, onChange: function (e) { setQ(e.target.value); }, placeholder: 'Search vendors or dishes', 'aria-label': 'Search' })
          ),
          h(Chips, { value: cat, onChange: setCat }),
          h('div', { className: 'notice notice--info' },
            h('b', null, 'Interstate delivery.'), ' Every order travels from Penang to your door. Allow 3 to 4 hours.'
          ),
          h('h2', { className: 'section__label' }, 'Vendors in Penang'),
          vendors.length === 0 && h(Empty, { icon: 'search', title: 'Nothing matches', text: 'Try another dish name or category.' }),
          h('div', { className: 'stack' },
            vendors.map(function (v) {
              return h('button', { type: 'button', key: v.id, className: 'card vendor', onClick: function () { go('vendor', { vendorId: v.id }); } },
                h('div', { className: 'vendor__top' },
                  h('h3', null, v.name),
                  h('span', { className: 'vendor__rating' }, h(Icon, { name: 'star', size: 14, fill: true }), ' ', v.rating)
                ),
                h('p', { className: 'muted' }, v.area, ', ', v.city),
                h('p', { className: 'vendor__blurb' }, v.blurb),
                h('div', { className: 'vendor__meta' },
                  h('span', null, h(Icon, { name: 'clock', size: 14 }), ' Prep ', v.prep),
                  h('span', null, v.tag)
                )
              );
            })
          ),
          filtering && dishes.length > 0 && h(F, null,
            h('h2', { className: 'section__label' }, 'Matching dishes'),
            h('ul', { className: 'list' },
              dishes.map(function (i) {
                return h('li', { key: i.id },
                  h('button', { type: 'button', className: 'list__item', onClick: function () { go('vendor', { vendorId: i.vendor.id }); } },
                    h('span', null, h('b', null, i.name), h('small', null, i.vendor.name + ' · ' + i.category)),
                    h('span', { className: 'price' }, fmt.rm(i.price))
                  )
                );
              })
            )
          )
        )
      )
    );
  }

  function VendorScreen(props) {
    var ctx = props.ctx;
    var db = ctx.db, go = ctx.go, route = ctx.route, cart = ctx.cart, add = ctx.add, count = ctx.count;
    var vendor = db.vendors.find(function (v) { return v.id === route.vendorId; });
    var _cat = useState('All'), cat = _cat[0], setCat = _cat[1];
    var _q = useState(''), q = _q[0], setQ = _q[1];
    if (!vendor) return h(Empty, { title: 'Vendor not found' });
    var res = browseMenu(db, { vendorId: vendor.id, category: cat, keyword: q });
    var menuById = Object.fromEntries(db.menu.map(function (m) { return [m.id, m]; }));
    var totals = cartTotals(menuById, cart.lines);

    return h(F, null,
      h('header', { className: 'topbar topbar--back' },
        h('button', { type: 'button', className: 'iconbtn', onClick: function () { go('home'); }, 'aria-label': 'Back' }, h(Icon, { name: 'back' })),
        h('div', null,
          h('div', { className: 'topbar__title' }, vendor.name),
          h('div', { className: 'eyebrow' }, vendor.area + ' · ' + vendor.prep)
        )
      ),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          h('p', { className: 'muted' }, vendor.blurb),
          h('div', { className: 'search' },
            h(Icon, { name: 'search', size: 18 }),
            h('input', { value: q, onChange: function (e) { setQ(e.target.value); }, placeholder: 'Search this menu', 'aria-label': 'Search menu' })
          ),
          h(Chips, { value: cat, onChange: setCat }),
          res.message && h(Empty, { icon: 'search', title: res.message }),
          h('ul', { className: 'menu' },
            res.items.map(function (i) {
              var qty = cart.lines[i.id] || 0;
              return h('li', { key: i.id, className: i.available ? '' : 'is-off' },
                h('div', { className: 'menu__text' },
                  h('b', null, i.name),
                  h('small', null, i.desc),
                  h('span', { className: 'price' }, fmt.rm(i.price))
                ),
                !i.available
                  ? h('span', { className: 'soldout' }, 'Sold out')
                  : qty > 0
                    ? h(Stepper, { value: qty, onMinus: function () { add(i, -1); }, onPlus: function () { add(i, 1); } })
                    : h(Button, { size: 'sm', variant: 'ghost', icon: 'plus', onClick: function () { add(i, 1); } }, 'Add')
              );
            })
          )
        )
      ),
      count > 0 && cart.vendorId === vendor.id && h('footer', { className: 'view__foot' },
        h(Button, { block: true, onClick: function () { go('cart'); } },
          'View cart · ' + count + ' ' + (count === 1 ? 'item' : 'items') + ' · ' + fmt.rm(totals.subtotal)
        )
      )
    );
  }

  /* ───────── Checkout: Cart, Pay, Receipt ───────── */
  var NOTE_CHIPS = ['Kuah campur banjir', 'Extra telur masin', 'Less spicy', 'No sambal', 'Separate gravy'];
  function TopBack(props) {
    return h('header', { className: 'topbar topbar--back' },
      h('button', { type: 'button', className: 'iconbtn', onClick: props.onBack, 'aria-label': 'Back' }, h(Icon, { name: 'back' })),
      h('div', null, h('div', { className: 'topbar__title' }, props.title), props.sub && h('div', { className: 'eyebrow' }, props.sub))
    );
  }

  function CartScreen(props) {
    var ctx = props.ctx;
    var db = ctx.db, user = ctx.user, go = ctx.go, cart = ctx.cart, setCart = ctx.setCart, note = ctx.note, setNote = ctx.setNote, add = ctx.add;
    var _addr = useState(user.address || ''), address = _addr[0], setAddress = _addr[1];
    var _err = useState(''), err = _err[0], setErr = _err[1];
    var menuById = useMemo(function () { return Object.fromEntries(db.menu.map(function (m) { return [m.id, m]; })); }, [db.menu]);
    var t = cartTotals(menuById, cart.lines);
    var vendor = db.vendors.find(function (v) { return v.id === cart.vendorId; });

    function submit() {
      var r = actions.placeOrder({
        customerId: user.id, vendorId: cart.vendorId,
        cartItems: Object.entries(cart.lines).map(function (p) { return { menuId: p[0], qty: p[1] }; }),
        deliveryAddress: address, note: note
      });
      if (!r.ok) { setErr(r.unavailable ? (r.message + ': ' + r.unavailable.join(', ')) : r.message); return; }
      setCart({ vendorId: null, lines: {} });
      setNote('');
      go('pay', { orderId: r.orderId });
    }
    var addNote = function (c) {
      setNote(function (n) { return n.toLowerCase().includes(c.toLowerCase()) ? n : (n ? n + ', ' : '') + c; });
    };

    if (!t.rows.length) {
      return h(F, null,
        h(TopBack, { title: 'Your cart', onBack: function () { go('home'); } }),
        h('div', { className: 'view__body' },
          h(Empty, { icon: 'cart', title: 'Your cart is empty', text: 'Pick a vendor and add a few dishes.' },
            h(Button, { onClick: function () { go('home'); } }, 'Browse vendors')
          )
        )
      );
    }
    return h(F, null,
      h(TopBack, { title: 'Your cart', sub: vendor && vendor.name, onBack: function () { go('home'); } }),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          h('ul', { className: 'menu menu--cart' },
            t.rows.map(function (r) {
              return h('li', { key: r.id },
                h('div', { className: 'menu__text' }, h('b', null, r.name), h('span', { className: 'price' }, fmt.rm(r.line))),
                h(Stepper, { value: r.qty, onMinus: function () { add(r, -1); }, onPlus: function () { add(r, 1); } })
              );
            })
          ),
          h(Field, { label: 'Customisation note', hint: 'Sent to the vendor with your order' },
            h('textarea', { className: 'input', rows: 2, value: note, onChange: function (e) { setNote(e.target.value); }, placeholder: 'e.g. Kuah campur banjir' })
          ),
          h('div', { className: 'chips chips--scroll' },
            NOTE_CHIPS.map(function (c) {
              return h('button', { key: c, type: 'button', className: 'chip', onClick: function () { addNote(c); } }, c);
            })
          ),
          h(Field, { label: 'Delivery address' },
            h('textarea', { className: 'input', rows: 2, value: address, onChange: function (e) { setAddress(e.target.value); } })
          ),
          h('div', { className: 'card totals' },
            h('div', null, h('span', null, 'Items'), h('span', null, fmt.rm(t.subtotal))),
            h('div', null, h('span', null, 'Interstate delivery'), h('span', null, fmt.rm(t.fee))),
            h('div', { className: 'totals__sum' }, h('span', null, 'Total'), h('span', null, fmt.rm(t.total)))
          ),
          err && h(Notice, { tone: 'bad' }, err)
        )
      ),
      h('footer', { className: 'view__foot' },
        h(Button, { block: true, onClick: submit }, 'Continue to payment · ' + fmt.rm(t.total))
      )
    );
  }

  function PayScreen(props) {
    var ctx = props.ctx;
    var db = ctx.db, go = ctx.go, route = ctx.route;
    var order = db.orders.find(function (o) { return o.id === route.orderId; });
    var _method = useState('ewallet'), method = _method[0], setMethod = _method[1];
    var _busy = useState(false), busy = _busy[0], setBusy = _busy[1];
    var _err = useState(''), err = _err[0], setErr = _err[1];
    if (!order) return h(Empty, { title: 'Order not found' });
    if (order.status !== 'PENDING_PAYMENT') {
      return h(F, null,
        h(TopBack, { title: 'Payment', onBack: function () { go('orders'); } }),
        h('div', { className: 'view__body' },
          h(Empty, { icon: 'check', title: 'Already paid' },
            h(Button, { onClick: function () { go('track', { orderId: order.id }); } }, 'Track order')
          )
        )
      );
    }

    function pay() {
      var sel = actions.selectPaymentMethod(method);
      if (!sel.ok) { setErr(sel.message); return; }
      setErr(''); setBusy(true);
      setTimeout(function () {
        var r = actions.processPayment(order.id, method, order.total);
        setBusy(false);
        if (!r.ok) { setErr(r.message); return; }
        go('receipt', { orderId: order.id });
      }, 1100);
    }

    return h(F, null,
      h(TopBack, { title: 'Payment', sub: 'Order ' + order.id, onBack: function () { go('orders'); } }),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          h('div', { className: 'card' },
            h('h3', { className: 'card__title' }, 'Order summary'),
            h(OrderLines, { order: order }),
            h('div', { className: 'totals' },
              h('div', null, h('span', null, 'Interstate delivery'), h('span', null, fmt.rm(order.fee))),
              h('div', { className: 'totals__sum' }, h('span', null, 'Total'), h('span', null, fmt.rm(order.total)))
            )
          ),
          h('h2', { className: 'section__label' }, 'Pay with'),
          h('div', { className: 'stack' },
            actions.PAYMENT_METHODS.map(function (pm) {
              var key = pm[0], label = pm[1], hint = pm[2];
              return h('button', { key: key, type: 'button', className: 'radio' + (method === key ? ' is-on' : ''), onClick: function () { setMethod(key); } },
                h(Icon, { name: key === 'card' ? 'card' : 'wallet', size: 22 }),
                h('span', null, h('b', null, label), h('small', null, hint)),
                h('i', null)
              );
            })
          ),
          h('p', { className: 'small muted' }, 'Your order is sent to the vendor only after payment succeeds.'),
          err && h(Notice, { tone: 'bad' }, err)
        )
      ),
      h('footer', { className: 'view__foot' },
        h(Button, { block: true, disabled: busy, onClick: pay }, busy ? 'Processing payment…' : ('Pay now · ' + fmt.rm(order.total)))
      )
    );
  }

  function ReceiptScreen(props) {
    var ctx = props.ctx;
    var go = ctx.go, route = ctx.route;
    var r = actions.generateReceipt(route.orderId);
    if (!r.ok) {
      return h(F, null,
        h(TopBack, { title: 'Receipt', onBack: function () { go('orders'); } }),
        h('div', { className: 'view__body' }, h(Empty, { icon: 'receipt', title: r.message }))
      );
    }
    var receipt = r.receipt, o = receipt.order;
    var pmLabel = (actions.PAYMENT_METHODS.find(function (x) { return x[0] === o.paymentMethod; }) || [])[1];
    return h(F, null,
      h(TopBack, { title: 'Payment receipt', onBack: function () { go('orders'); } }),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          h(Notice, { tone: 'ok' }, h('b', null, 'Payment successful.'), ' ', receipt.vendor.name, ' has received your order.'),
          h('div', { className: 'ticket' },
            h('div', { className: 'ticket__head' }, h('b', null, 'KandarGo'), h('span', null, receipt.no)),
            h('dl', { className: 'kv' },
              h('dt', null, 'Order'), h('dd', null, o.id),
              h('dt', null, 'Paid on'), h('dd', null, fmt.fmtDateTime(o.paidAt)),
              h('dt', null, 'Method'), h('dd', null, pmLabel),
              h('dt', null, 'Payment ID'), h('dd', null, o.paymentId),
              h('dt', null, 'Vendor'), h('dd', null, receipt.vendor.name)
            ),
            h(OrderLines, { order: o }),
            h('div', { className: 'totals' },
              h('div', null, h('span', null, 'Interstate delivery'), h('span', null, fmt.rm(o.fee))),
              h('div', { className: 'totals__sum' }, h('span', null, 'Total paid'), h('span', null, fmt.rm(o.total)))
            )
          )
        )
      ),
      h('footer', { className: 'view__foot' },
        h(Button, { block: true, onClick: function () { go('track', { orderId: o.id }); } }, 'Track my order')
      )
    );
  }

  /* ───────── Orders & Tracking ───────── */
  function OrdersScreen(props) {
    var ctx = props.ctx;
    var db = ctx.db, user = ctx.user, go = ctx.go;
    var mine = db.orders.filter(function (o) { return o.customerId === user.id; }).sort(function (a, b) { return b.createdAt - a.createdAt; });
    var active = mine.filter(function (o) { return sm.isActive(o.status); });
    var past = mine.filter(function (o) { return !sm.isActive(o.status); });
    var vname = function (id) { return db.vendors.find(function (v) { return v.id === id; }).name; };
    function Row(p) {
      var o = p.o;
      return h('li', null,
        h('button', { type: 'button', className: 'list__item list__item--order', onClick: function () { go(o.status === 'PENDING_PAYMENT' ? 'pay' : 'track', { orderId: o.id }); } },
          h('span', null,
            h('b', null, o.id + ' · ' + vname(o.vendorId)),
            h('small', null, o.items.map(function (i) { return i.qty + '× ' + i.name; }).join(', ')),
            h('small', null, fmt.fmtDateTime(o.createdAt))
          ),
          h('span', { className: 'list__end' }, h(StatusPill, { status: o.status }), h('span', { className: 'price' }, fmt.rm(o.total)))
        )
      );
    }
    return h(F, null,
      h('header', { className: 'topbar' }, h('div', { className: 'topbar__title' }, 'My orders')),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          mine.length === 0 && h(Empty, { title: 'No orders yet', text: 'Your orders and receipts will appear here.' },
            h(Button, { onClick: function () { go('home'); } }, 'Browse vendors')
          ),
          active.length > 0 && h(F, null,
            h('h2', { className: 'section__label' }, 'In progress'),
            h('ul', { className: 'list' }, active.map(function (o) { return h(Row, { key: o.id, o: o }); }))
          ),
          past.length > 0 && h(F, null,
            h('h2', { className: 'section__label' }, 'Past orders'),
            h('ul', { className: 'list' }, past.map(function (o) { return h(Row, { key: o.id, o: o }); }))
          )
        )
      )
    );
  }

  function TrackScreen(props) {
    var ctx = props.ctx;
    var db = ctx.db, user = ctx.user, go = ctx.go, route = ctx.route;
    var now = useNow(1000);
    var order = db.orders.find(function (o) { return o.id === route.orderId && o.customerId === user.id; });
    var _rating = useState(0), rating = _rating[0], setRating = _rating[1];
    var _comment = useState(''), comment = _comment[0], setComment = _comment[1];
    var _fbErr = useState(''), fbErr = _fbErr[0], setFbErr = _fbErr[1];
    if (!order) return h(Empty, { title: 'Order not found' });
    var vendor = db.vendors.find(function (v) { return v.id === order.vendorId; });
    var rider = order.riderId && db.riders.find(function (r) { return r.userId === order.riderId; });
    var riderUser = rider && db.users.find(function (u) { return u.id === rider.userId; });
    var feedback = order.feedbackId && db.feedback.find(function (f) { return f.id === order.feedbackId; });
    var idx = sm.stepIndex(order.status);
    var p = tracking.tripProgress(order, now);
    var showMap = ['ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'].includes(order.status);

    function sendFeedback() {
      var r = actions.submitFeedback({ customerId: user.id, orderId: order.id, rating: rating, comments: comment });
      if (!r.ok) { setFbErr(r.message); return; }
      setFbErr(''); toast(r.message);
    }

    return h(F, null,
      h('header', { className: 'topbar topbar--back' },
        h('button', { type: 'button', className: 'iconbtn', onClick: function () { go('orders'); }, 'aria-label': 'Back' }, h(Icon, { name: 'back' })),
        h('div', null, h('div', { className: 'topbar__title' }, 'Order ' + order.id), h('div', { className: 'eyebrow' }, vendor.name)),
        h(StatusPill, { status: order.status })
      ),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          order.status === 'REJECTED' && h(Notice, { tone: 'bad' }, 'The vendor could not accept this order. A refund will be arranged by KandarGo.'),
          showMap && h('div', { className: 'card card--map' },
            h(RouteMap, { progress: p, fromLabel: 'Penang', toLabel: 'You', riderVisible: order.status !== 'ASSIGNED' }),
            h('div', { className: 'mapinfo' },
              h('div', null, h('span', { className: 'eyebrow' }, 'Status'), h('b', null, order.status === 'OUT_FOR_DELIVERY' ? 'Out for delivery' : order.status === 'ARRIVED' ? 'Rider has arrived' : 'Rider heading to vendor')),
              h('div', null, h('span', { className: 'eyebrow' }, 'ETA'), h('b', null, order.status === 'ARRIVED' ? 'Now' : order.status === 'OUT_FOR_DELIVERY' ? fmt.fmtDuration(tracking.etaMinutes(p)) : '—'))
            )
          ),
          riderUser && order.status !== 'COMPLETED' && h('div', { className: 'card rider-card' },
            h(Icon, { name: 'truck', size: 22 }),
            h('div', null, h('b', null, riderUser.name), h('small', null, rider.vehicle + ' · ' + rider.plate))
          ),
          order.status === 'ARRIVED' && h('div', { className: 'card qrcard' },
            h('div', { className: 'eyebrow' }, 'Delivery verification'),
            h(QR, { value: 'kandargo://deliver/' + order.id + '/' + order.qrToken }),
            h('div', { className: 'qrcard__code' }, fmt.formatToken(order.qrToken)),
            h('p', { className: 'small muted' }, 'Show this code to your rider to confirm delivery.')
          ),
          ['PAID', 'RECEIVED', 'PREPARING', 'READY_FOR_DELIVERY', 'ASSIGNED', 'OUT_FOR_DELIVERY'].includes(order.status) && h('div', { className: 'card qrcard qrcard--wait' },
            h(Icon, { name: 'qr', size: 22 }),
            h('span', null, 'Your delivery QR code appears here when the rider arrives.')
          ),
          order.status !== 'REJECTED' && order.status !== 'PENDING_PAYMENT' && h('div', { className: 'card' },
            h('h3', { className: 'card__title' }, 'Progress'),
            h('ol', { className: 'timeline' },
              sm.STEPS.map(function (st, i) {
                var key = st[0], label = st[1];
                var hist = order.history.find(function (x) { return x.status === key; });
                var state = i < idx || order.status === 'COMPLETED' ? 'done' : i === idx ? 'now' : 'todo';
                return h('li', { key: key, className: 'timeline__' + state },
                  h('i', null, state === 'done' ? h(Icon, { name: 'check', size: 12 }) : null),
                  h('span', null, label),
                  h('small', null, hist ? fmt.fmtTime(hist.at) : '')
                );
              })
            )
          ),
          h('div', { className: 'card' },
            h('h3', { className: 'card__title' }, 'Order details'),
            h(OrderLines, { order: order }),
            order.note && h('p', { className: 'small' }, h('b', null, 'Note: '), order.note),
            h('div', { className: 'totals' },
              h('div', null, h('span', null, 'Interstate delivery'), h('span', null, fmt.rm(order.fee))),
              h('div', { className: 'totals__sum' }, h('span', null, 'Total'), h('span', null, fmt.rm(order.total)))
            ),
            h('p', { className: 'small muted' }, 'Deliver to: ' + order.address),
            order.paymentStatus === 'Successful' && h(Button, { variant: 'ghost', size: 'sm', onClick: function () { go('receipt', { orderId: order.id }); } }, 'View receipt')
          ),
          order.status === 'PENDING_PAYMENT' && h(Button, { block: true, onClick: function () { go('pay', { orderId: order.id }); } }, 'Pay now'),
          order.status === 'COMPLETED' && h('div', { className: 'card' },
            h('h3', { className: 'card__title' }, 'Delivery completed'),
            feedback
              ? h(F, null,
                  h(Stars, { value: feedback.rating }),
                  feedback.comment && h('p', null, '“' + feedback.comment + '”'),
                  feedback.reply
                    ? h('div', { className: 'reply' }, h('b', null, 'KandarGo replied'), h('p', null, feedback.reply))
                    : h('p', { className: 'small muted' }, 'Thanks for your feedback. We will reply soon.')
                )
              : h(F, null,
                  h('p', { className: 'muted' }, 'How was your order?'),
                  h(Stars, { value: rating, onChange: setRating, size: 28 }),
                  h(Field, { label: 'Comments (optional)' }, h('textarea', { className: 'input', rows: 3, value: comment, onChange: function (e) { setComment(e.target.value); } })),
                  fbErr && h(Notice, { tone: 'bad' }, fbErr),
                  h(Button, { block: true, onClick: sendFeedback }, 'Submit feedback')
                )
          )
        )
      )
    );
  }

  /* ───────── Profile ───────── */
  function ProfileScreen(props) {
    var ctx = props.ctx;
    var user = ctx.user, signOut = ctx.signOut, signIn = ctx.signIn;
    var _f = useState({ name: user.name, phone: user.phone || '', address: user.address || '' }), f = _f[0], setF = _f[1];
    var _msg = useState(null), msg = _msg[0], setMsg = _msg[1];
    var set = function (k) { return function (e) { var v = e.target.value; setF(function (x) { return Object.assign({}, x, { [k]: v }); }); }; };
    var save = function () {
      var r = actions.manageProfile(user.id, f);
      setMsg({ tone: r.ok ? 'ok' : 'bad', text: r.message });
    };
    return h(F, null,
      h('header', { className: 'topbar' }, h('div', { className: 'topbar__title' }, 'Account')),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          h(Field, { label: 'Full name' }, h('input', { className: 'input', value: f.name, onChange: set('name') })),
          h(Field, { label: 'Email' }, h('input', { className: 'input', value: user.email, disabled: true })),
          h(Field, { label: 'Phone' }, h('input', { className: 'input', value: f.phone, onChange: set('phone'), placeholder: '012-3456789' })),
          h(Field, { label: 'Default delivery address' }, h('textarea', { className: 'input', rows: 3, value: f.address, onChange: set('address') })),
          msg && h(Notice, { tone: msg.tone }, msg.text),
          h(Button, { block: true, onClick: save }, 'Save changes'),
          h(Button, { block: true, variant: 'ghost', icon: 'logout', onClick: signOut }, 'Log out'),
          h(DemoTools, { user: user, signIn: signIn })
        )
      )
    );
  }

  /* ───────── CustomerApp Shell ───────── */
  var TABS = [['home', 'Browse', 'home'], ['orders', 'Orders', 'receipt'], ['cart', 'Cart', 'cart'], ['profile', 'Account', 'user']];
  var TAB_OF = { home: 'home', vendor: 'home', orders: 'orders', track: 'orders', receipt: 'orders', cart: 'cart', pay: 'cart', profile: 'profile' };

  function CustomerApp(props) {
    var user = props.user, signOut = props.signOut, signIn = props.signIn;
    var db = useDB();
    var _route = useState({ name: 'home' }), route = _route[0], setRoute = _route[1];
    var _cart = useState({ vendorId: null, lines: {} }), cart = _cart[0], setCart = _cart[1];
    var _note = useState(''), note = _note[0], setNote = _note[1];
    var _ask = useState(null), switchAsk = _ask[0], setSwitchAsk = _ask[1];
    var count = Object.values(cart.lines).reduce(function (a, b) { return a + b; }, 0);
    var go = function (name, params) { setRoute(Object.assign({ name: name }, params || {})); };

    function add(item, delta) {
      if (delta === undefined) delta = 1;
      if (delta > 0 && cart.vendorId && cart.vendorId !== item.vendorId && count > 0) { setSwitchAsk(item); return; }
      setCart(function (c) {
        var lines = Object.assign({}, c.lines);
        var q = (lines[item.id] || 0) + delta;
        if (q <= 0) delete lines[item.id]; else lines[item.id] = q;
        return { vendorId: Object.keys(lines).length ? item.vendorId : null, lines: lines };
      });
    }

    var ctx = { db: db, user: user, go: go, route: route, cart: cart, setCart: setCart, note: note, setNote: setNote, count: count, add: add, signOut: signOut, signIn: signIn };
    var screens = { home: HomeScreen, vendor: VendorScreen, cart: CartScreen, pay: PayScreen, receipt: ReceiptScreen, orders: OrdersScreen, track: TrackScreen, profile: ProfileScreen };
    var Screen = screens[route.name] || HomeScreen;
    var active = TAB_OF[route.name];
    var vendorName = function (id) { return (db.vendors.find(function (v) { return v.id === id; }) || {}).name; };

    return h('div', { className: 'app-phone' },
      h('div', { className: 'view' }, h(Screen, { ctx: ctx })),
      h('nav', { className: 'tabbar', 'aria-label': 'Main' },
        TABS.map(function (t) {
          var key = t[0], label = t[1], icon = t[2];
          return h('button', { key: key, type: 'button', className: 'tabbar__btn' + (active === key ? ' is-active' : ''), onClick: function () { go(key); } },
            h(Icon, { name: icon, size: 22 }),
            h('span', null, label),
            key === 'cart' && count > 0 && h('i', { className: 'badge' }, count)
          );
        })
      ),
      switchAsk && h(Modal, { title: 'Start a new cart?', onClose: function () { setSwitchAsk(null); } },
        h('p', null, 'Your cart has items from ', vendorName(cart.vendorId), '. Adding from ', vendorName(switchAsk.vendorId), ' will clear it.'),
        h('div', { className: 'row row--gap' },
          h(Button, { variant: 'ghost', onClick: function () { setSwitchAsk(null); } }, 'Keep my cart'),
          h(Button, { onClick: function () { setCart({ vendorId: switchAsk.vendorId, lines: { [switchAsk.id]: 1 } }); setSwitchAsk(null); } }, 'Start new cart')
        )
      )
    );
  }

  KG.session.mountRoleApp('customer', CustomerApp);
})();
