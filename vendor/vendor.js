(function () {
  'use strict';

  var React = window.React;
  var useState = React.useState;
  var KG = window.KandarGo;
  var h = KG.h;
  var F = KG.F;

  var Icon = KG.components.Icon;
  var Brand = KG.components.Brand;
  var Button = KG.components.Button;
  var Empty = KG.components.Empty;
  var Field = KG.components.Field;
  var Notice = KG.components.Notice;
  var OrderLines = KG.components.OrderLines;
  var StatusPill = KG.components.StatusPill;
  var Switch = KG.components.Switch;
  var DemoTools = KG.components.DemoTools;

  var useDB = KG.store.useDB;
  var actions = KG.actions;
  var CATEGORIES = KG.selectors.CATEGORIES;
  var sound = KG.lib.sound;
  var toast = KG.lib.toast.toast;
  var fmt = KG.lib.format;

  function OrderCard(props) {
    var o = props.o, db = props.db, children = props.children;
    var customer = db.users.find(function (u) { return u.id === o.customerId; });
    return h('article', { className: 'card ordercard' },
      h('header', null,
        h('div', null, h('b', null, o.id), ' ', h('span', { className: 'muted' }, '· ' + customer.name)),
        h(StatusPill, { status: o.status })
      ),
      h(OrderLines, { order: o }),
      o.note && h('p', { className: 'ordercard__note' }, h('b', null, 'Customisation:'), ' ', o.note),
      h('footer', null,
        h('span', { className: 'muted small' }, 'Paid ' + fmt.ago(o.paidAt) + ' · ' + fmt.rm(o.total)),
        h('div', { className: 'row row--gap' }, children)
      )
    );
  }

  function Queue(props) {
    var vendor = props.vendor, db = props.db;
    var mine = db.orders.filter(function (o) { return o.vendorId === vendor.id; });
    var incoming = mine.filter(function (o) { return o.status === 'PAID'; });
    var kitchen = mine.filter(function (o) { return ['RECEIVED', 'PREPARING'].includes(o.status); });
    var dispatch = mine.filter(function (o) { return ['READY_FOR_DELIVERY', 'ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'].includes(o.status); });
    var todayStart = new Date().setHours(0, 0, 0, 0);
    var doneToday = mine.filter(function (o) { return o.status === 'COMPLETED' && o.completedAt >= todayStart; });
    var riderName = function (o) { var u = db.users.find(function (x) { return x.id === o.riderId; }); return u ? u.name : null; };

    var act = function (fn) {
      var r = fn();
      toast(r.message, r.ok ? 'ok' : 'bad');
      var a = r.assignment;
      if (a) toast(a.ok ? (a.riderName + ' assigned automatically') : a.message, a.ok ? 'ok' : 'bad');
    };

    return h('div', { className: 'grid grid--queue' },
      h('section', null,
        h('h2', { className: 'section__label' }, 'Incoming paid orders ', h('span', { className: 'count' }, incoming.length)),
        incoming.length === 0 && h(Empty, { icon: 'bell', title: 'No new orders', text: 'Paid orders appear here with a sound alert.' }),
        incoming.map(function (o) {
          return h(OrderCard, { key: o.id, o: o, db: db },
            h(Button, { variant: 'danger', size: 'sm', onClick: function () { act(function () { return actions.receiveOrder(o.id, false); }); } }, 'Reject Order'),
            h(Button, { size: 'sm', icon: 'check', onClick: function () { act(function () { return actions.receiveOrder(o.id, true); }); } }, 'Accept Order')
          );
        }),
        h('h2', { className: 'section__label' }, 'Food preparation ', h('span', { className: 'count' }, kitchen.length)),
        kitchen.length === 0 && h('p', { className: 'muted' }, 'Nothing in the kitchen right now.'),
        kitchen.map(function (o) {
          return h(OrderCard, { key: o.id, o: o, db: db },
            o.status === 'RECEIVED'
              ? h(Button, { size: 'sm', variant: 'accent', onClick: function () { act(function () { return actions.updatePreparationStatus(o.id, 'Preparing'); }); } }, 'Status: Preparing')
              : h(Button, { size: 'sm', icon: 'check', onClick: function () { act(function () { return actions.updatePreparationStatus(o.id, 'Ready'); }); } }, 'Mark: Ready for Delivery')
          );
        })
      ),
      h('aside', null,
        h('h2', { className: 'section__label' }, 'Dispatch ', h('span', { className: 'count' }, dispatch.length)),
        dispatch.length === 0 && h('p', { className: 'muted' }, 'Orders marked ready are assigned to the nearest online rider automatically.'),
        dispatch.map(function (o) {
          return h('article', { key: o.id, className: 'card dispatch' },
            h('header', null, h('b', null, o.id), h(StatusPill, { status: o.status })),
            o.status === 'READY_FOR_DELIVERY' && o.awaitingRider
              ? h(F, null,
                  h(Notice, { tone: 'warn' }, 'No rider is online yet. This order will be assigned as soon as one is.'),
                  h(Button, { size: 'sm', variant: 'ghost', onClick: function () { act(function () { return actions.assignDeliveryTask(o.id); }); } }, 'Retry assignment')
                )
              : h('p', { className: 'small' }, h(Icon, { name: 'truck', size: 14 }), ' ', riderName(o) || 'Assigning rider…')
          );
        }),
        h('div', { className: 'card stat-card' },
          h('div', { className: 'eyebrow' }, 'Delivered today'),
          h('div', { className: 'stat-card__n' }, doneToday.length),
          h('div', { className: 'muted small' }, fmt.rm(doneToday.reduce(function (s, o) { return s + o.subtotal; }, 0)) + ' food sales')
        )
      )
    );
  }

  var blank = { name: '', category: 'Sets', price: '', desc: '', available: true };
  function MenuManager(props) {
    var vendor = props.vendor, db = props.db;
    var items = db.menu.filter(function (m) { return m.vendorId === vendor.id; });
    var _form = useState(null), form = _form[0], setForm = _form[1];
    var _err = useState(''), err = _err[0], setErr = _err[1];
    var set = function (k) { return function (e) { var v = e.target.value; setForm(function (f) { return Object.assign({}, f, { [k]: v }); }); }; };
    function save() {
      var r = actions.manageMenu({ vendorId: vendor.id, item: form });
      if (!r.ok) { setErr(r.message); return; }
      toast(r.message); setForm(null); setErr('');
    }
    return h('section', null,
      h('div', { className: 'row row--between' },
        h('h2', { className: 'section__label' }, 'Menu items ', h('span', { className: 'count' }, items.length)),
        h(Button, { size: 'sm', icon: 'plus', onClick: function () { setForm(Object.assign({}, blank)); setErr(''); } }, 'Add item')
      ),
      form && h('div', { className: 'card form-card' },
        h('h3', { className: 'card__title' }, form.id ? 'Edit menu item' : 'New menu item'),
        h('div', { className: 'grid grid--form' },
          h(Field, { label: 'Name' }, h('input', { className: 'input', value: form.name, onChange: set('name') })),
          h(Field, { label: 'Category' },
            h('select', { className: 'input', value: form.category, onChange: set('category') },
              CATEGORIES.map(function (c) { return h('option', { key: c }, c); })
            )
          ),
          h(Field, { label: 'Price (RM)' }, h('input', { className: 'input', type: 'number', min: '0', step: '0.5', value: form.price, onChange: set('price') })),
          h(Field, { label: 'Description' }, h('input', { className: 'input', value: form.desc, onChange: set('desc') }))
        ),
        h('label', { className: 'check' },
          h('input', { type: 'checkbox', checked: form.available, onChange: function (e) { var ch = e.target.checked; setForm(function (f) { return Object.assign({}, f, { available: ch }); }); } }),
          ' Available to customers'
        ),
        err && h(Notice, { tone: 'bad' }, err),
        h('div', { className: 'row row--gap' },
          h(Button, { variant: 'ghost', onClick: function () { setForm(null); } }, 'Cancel'),
          h(Button, { onClick: save }, 'Save item')
        )
      ),
      h('div', { className: 'tablewrap' },
        h('table', { className: 'table' },
          h('thead', null, h('tr', null, h('th', null, 'Item'), h('th', null, 'Category'), h('th', { className: 'num' }, 'Price'), h('th', null, 'Available'), h('th', null))),
          h('tbody', null,
            items.map(function (m) {
              return h('tr', { key: m.id, className: m.available ? '' : 'is-off' },
                h('td', null, h('b', null, m.name), h('div', { className: 'small muted' }, m.desc)),
                h('td', null, m.category),
                h('td', { className: 'num' }, fmt.rm(m.price)),
                h('td', null, h(Switch, { on: m.available, label: 'Availability of ' + m.name, onChange: function (v) { actions.setItemAvailability(m.id, v); toast('Menu updated successfully'); } })),
                h('td', null, h(Button, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: function () { setForm(Object.assign({}, m)); setErr(''); } }, 'Edit'))
              );
            })
          )
        )
      )
    );
  }

  function VendorApp(props) {
    var user = props.user, signOut = props.signOut, signIn = props.signIn;
    var db = useDB();
    var vendor = db.vendors.find(function (v) { return v.userId === user.id; });
    var _tab = useState('queue'), tab = _tab[0], setTab = _tab[1];
    var _s = useState(sound.soundOn()), snd = _s[0], setS = _s[1];
    if (!vendor) return h(Empty, { title: 'No vendor profile' });
    var waiting = db.orders.filter(function (o) { return o.vendorId === vendor.id && o.status === 'PAID'; }).length;

    return h('div', { className: 'app-desk' },
      h('header', { className: 'desk-top' },
        h('div', { className: 'desk-top__brand' }, h(Brand, null), h('span', { className: 'desk-top__role' }, 'Vendor')),
        h('nav', { className: 'desk-nav', 'aria-label': 'Vendor' },
          h('button', { type: 'button', className: tab === 'queue' ? 'is-active' : '', onClick: function () { setTab('queue'); } },
            'Active Order Queue', waiting > 0 && h('i', { className: 'badge' }, waiting)
          ),
          h('button', { type: 'button', className: tab === 'menu' ? 'is-active' : '', onClick: function () { setTab('menu'); } }, 'Manage Menu')
        ),
        h('div', { className: 'desk-top__end' },
          h('button', { type: 'button', className: 'iconbtn', 'aria-label': snd ? 'Mute order alerts' : 'Unmute order alerts', onClick: function () { sound.setSound(!snd); setS(!snd); } }, h(Icon, { name: snd ? 'volume' : 'mute' })),
          h('span', { className: 'desk-top__user' }, vendor.name),
          h(Button, { variant: 'ghost', size: 'sm', icon: 'logout', onClick: signOut }, 'Log out')
        )
      ),
      h('main', { className: 'desk-main' },
        tab === 'queue' ? h(Queue, { vendor: vendor, db: db }) : h(MenuManager, { vendor: vendor, db: db }),
        h(DemoTools, { user: user, signIn: signIn })
      )
    );
  }

  KG.session.mountRoleApp('vendor', VendorApp);
})();
