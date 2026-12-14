(function () {
  'use strict';

  var React = window.React;
  var useState = React.useState;
  var KG = window.KandarGo;
  var h = KG.h;
  var F = KG.F;

  var Icon = KG.components.Icon;
  var RouteMap = KG.components.RouteMap;
  var Button = KG.components.Button;
  var Empty = KG.components.Empty;
  var Field = KG.components.Field;
  var Notice = KG.components.Notice;
  var OrderLines = KG.components.OrderLines;
  var StatusPill = KG.components.StatusPill;
  var Switch = KG.components.Switch;
  var DemoTools = KG.components.DemoTools;

  var useDB = KG.store.useDB;
  var useNow = KG.hooks.useNow;
  var actions = KG.actions;
  var sm = KG.lib.stateMachine;
  var tracking = KG.lib.tracking;
  var fmt = KG.lib.format;
  var toast = KG.lib.toast.toast;

  function NavView(props) {
    var order = props.order, vendor = props.vendor, onClose = props.onClose;
    var now = useNow(1000);
    var p = tracking.tripProgress(order, now);
    var toVendor = order.status === 'ASSIGNED';
    return h(F, null,
      h('header', { className: 'topbar topbar--back' },
        h('button', { type: 'button', className: 'iconbtn', onClick: onClose, 'aria-label': 'Close navigation' }, h(Icon, { name: 'back' })),
        h('div', null,
          h('div', { className: 'topbar__title' }, 'GPS navigation'),
          h('div', { className: 'eyebrow' }, toVendor ? 'To pickup' : 'To delivery address')
        )
      ),
      h('div', { className: 'view__body' },
        h('div', { className: 'pad' },
          h('div', { className: 'card card--map' },
            h(RouteMap, { progress: p, fromLabel: 'Penang', toLabel: toVendor ? 'Pickup' : 'Drop-off', avoid: true, riderVisible: true }),
            h('div', { className: 'mapinfo' },
              h('div', null, h('span', { className: 'eyebrow' }, 'Route'), h('b', null, 'PLUS Highway · fastest')),
              h('div', null, h('span', { className: 'eyebrow' }, 'ETA'), h('b', null, toVendor ? '8 min' : fmt.fmtDuration(tracking.etaMinutes(p))))
            )
          ),
          h(Notice, { tone: 'warn' }, h('b', null, 'Traffic ahead near Tapah.'), ' Rerouted via the old trunk road, saving about 35 minutes.'),
          h('div', { className: 'card' },
            h('div', { className: 'eyebrow' }, toVendor ? 'Pickup' : 'Drop-off'),
            h('b', null, toVendor ? (vendor.name + ', ' + vendor.area) : order.address)
          )
        )
      )
    );
  }

  function RiderApp(props) {
    var user = props.user, signOut = props.signOut, signIn = props.signIn;
    var db = useDB();
    var rider = db.riders.find(function (r) { return r.userId === user.id; });
    var _tab = useState('task'), tab = _tab[0], setTab = _tab[1];
    var _nav = useState(false), nav = _nav[0], setNav = _nav[1];
    var _code = useState(''), code = _code[0], setCode = _code[1];
    var _err = useState(''), err = _err[0], setErr = _err[1];
    if (!rider) return h(Empty, { title: 'No rider profile' });

    var task = db.orders.find(function (o) { return o.riderId === user.id && sm.RIDER_TASK.includes(o.status); });
    var vendor = task && db.vendors.find(function (v) { return v.id === task.vendorId; });
    var customer = task && db.users.find(function (u) { return u.id === task.customerId; });
    var done = db.orders.filter(function (o) { return o.riderId === user.id && o.status === 'COMPLETED'; });

    var toggle = function (on) { var r = actions.setRiderAvailability(user.id, on); toast(r.message, r.ok ? 'ok' : 'bad'); };
    var status = function (s) { var r = actions.updateDeliveryStatus(task.id, user.id, s); toast(r.message, r.ok ? 'ok' : 'bad'); };
    var scan = function () {
      var r = actions.verifyDelivery(task.id, user.id, code);
      if (!r.ok) { setErr(r.message); return; }
      setErr(''); setCode(''); toast(r.message);
    };

    if (nav && task) {
      return h('div', { className: 'app-phone' },
        h('div', { className: 'view' }, h(NavView, { order: task, vendor: vendor, onClose: function () { setNav(false); } }))
      );
    }

    return h('div', { className: 'app-phone' },
      h('div', { className: 'view' },
        h('header', { className: 'topbar' },
          h('div', null, h('div', { className: 'eyebrow' }, 'Rider dashboard'), h('div', { className: 'topbar__title' }, user.name)),
          h('label', { className: 'status-toggle' },
            h('span', { className: rider.online ? 'is-online' : '' }, rider.online ? 'ONLINE' : 'OFFLINE'),
            h(Switch, { on: rider.online, label: 'Availability', onChange: toggle })
          )
        ),
        h('div', { className: 'view__body' },
          h('div', { className: 'pad' },
            tab === 'task' && !task && h(Empty, {
              icon: 'truck',
              title: rider.online ? 'Waiting for a task' : 'You are offline',
              text: rider.online ? 'Ready orders are assigned to the nearest online rider. You will get an alert here.' : 'Switch to online to receive delivery tasks.'
            }),
            tab === 'task' && task && h(F, null,
              h('div', { className: 'card taskcard' },
                h('header', null,
                  h('div', null, h('div', { className: 'eyebrow' }, 'Assigned delivery task'), h('b', null, task.id)),
                  h(StatusPill, { status: task.status })
                ),
                h('dl', { className: 'kv' },
                  h('dt', null, 'Pickup'), h('dd', null, vendor.name, h('small', null, vendor.area + ', ' + vendor.city)),
                  h('dt', null, 'Drop-off'), h('dd', null, task.address),
                  h('dt', null, 'Customer'), h('dd', null, customer.name + (customer.phone ? (' · ' + customer.phone) : ''))
                ),
                h(OrderLines, { order: task }),
                task.note && h('p', { className: 'small' }, h('b', null, 'Note:'), ' ', task.note),
                h('p', { className: 'small muted' }, 'Order total ' + fmt.rm(task.total) + ' · paid online')
              ),
              h(Button, { block: true, variant: 'ghost', icon: 'nav', onClick: function () { setNav(true); } }, 'Open GPS navigation route'),
              task.status === 'ASSIGNED' && h(Button, { block: true, variant: 'accent', onClick: function () { status('OUT_FOR_DELIVERY'); } }, 'Update status: Out for delivery'),
              task.status === 'OUT_FOR_DELIVERY' && h(Button, { block: true, variant: 'accent', onClick: function () { status('ARRIVED'); } }, 'I have arrived at the address'),
              task.status === 'ARRIVED' && h('div', { className: 'card scan' },
                h('div', { className: 'eyebrow' }, 'QR code delivery verification'),
                h('div', { className: 'viewfinder' }, h('span'), h('span'), h('span'), h('span'), h('p', null, 'Align the customer’s QR code here')),
                h('p', { className: 'small muted' }, 'Camera scanning needs a secure device. In this prototype, type the code shown under the customer’s QR.'),
                h(Field, { label: 'Code from customer' },
                  h('input', { className: 'input input--code', value: code, onChange: function (e) { setCode(e.target.value); }, placeholder: 'ABC-123', autoCapitalize: 'characters' })
                ),
                err && h(Notice, { tone: 'bad' }, err),
                h(Button, { block: true, onClick: scan }, 'Scan QR Code & Complete Delivery'),
                h('button', { type: 'button', className: 'linkbtn', onClick: function () { setCode(fmt.formatToken(task.qrToken)); } }, 'Demo shortcut: fill in the customer’s code')
              )
            ),
            tab === 'account' && h(F, null,
              h('div', { className: 'card' },
                h('dl', { className: 'kv' },
                  h('dt', null, 'Vehicle'), h('dd', null, rider.vehicle),
                  h('dt', null, 'Plate'), h('dd', null, rider.plate),
                  h('dt', null, 'Rating'), h('dd', null, rider.rating),
                  h('dt', null, 'Deliveries'), h('dd', null, rider.trips),
                  h('dt', null, 'Done in this demo'), h('dd', null, done.length)
                )
              ),
              h(Button, { block: true, variant: 'ghost', icon: 'logout', onClick: signOut }, 'Log out'),
              h(DemoTools, { user: user, signIn: signIn })
            )
          )
        )
      ),
      h('nav', { className: 'tabbar', 'aria-label': 'Rider' },
        h('button', { type: 'button', className: 'tabbar__btn' + (tab === 'task' ? ' is-active' : ''), onClick: function () { setTab('task'); } },
          h(Icon, { name: 'truck', size: 22 }), h('span', null, 'Task'), task && h('i', { className: 'badge' }, '1')
        ),
        h('button', { type: 'button', className: 'tabbar__btn' + (tab === 'account' ? ' is-active' : ''), onClick: function () { setTab('account'); } },
          h(Icon, { name: 'user', size: 22 }), h('span', null, 'Account')
        )
      )
    );
  }

  KG.session.mountRoleApp('rider', RiderApp);
})();
