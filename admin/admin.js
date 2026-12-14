(function () {
  'use strict';

  var React = window.React;
  var useState = React.useState;
  var KG = window.KandarGo;
  var h = KG.h;
  var F = KG.F;

  var Brand = KG.components.Brand;
  var Button = KG.components.Button;
  var Empty = KG.components.Empty;
  var Field = KG.components.Field;
  var Notice = KG.components.Notice;
  var Pill = KG.components.Pill;
  var StatusPill = KG.components.StatusPill;
  var Stars = KG.components.Stars;
  var DemoTools = KG.components.DemoTools;

  var useDB = KG.store.useDB;
  var overview = KG.selectors.overview;
  var actions = KG.actions;
  var fmt = KG.lib.format;
  var toast = KG.lib.toast.toast;

  function Kpi(props) {
    return h('div', { className: 'kpi' },
      h('span', { className: 'eyebrow' }, props.label),
      h('b', null, props.value),
      props.sub && h('small', null, props.sub)
    );
  }

  function Overview(props) {
    var db = props.db;
    var m = overview(db);
    var max = Math.max.apply(null, [1].concat(m.months.map(function (x) { return x.revenue; })));
    var vname = function (id) { return db.vendors.find(function (v) { return v.id === id; }).name; };
    var rname = function (id) { var u = db.users.find(function (x) { return x.id === id; }); return u ? u.name : 'Not assigned'; };

    return h(F, null,
      h('div', { className: 'kpis' },
        h(Kpi, { label: 'Total revenue', value: fmt.rm(m.totalRevenue), sub: 'All paid orders' }),
        h(Kpi, { label: 'Active orders', value: m.activeOrders, sub: 'Paid, not yet delivered' }),
        h(Kpi, { label: 'Avg delivery time', value: fmt.fmtDuration(m.avgDeliveryMin), sub: 'Payment to doorstep' }),
        h(Kpi, { label: 'Riders online', value: m.ridersOnline + ' / ' + m.ridersTotal, sub: 'Available for tasks' })
      ),
      h('div', { className: 'grid grid--two' },
        h('section', { className: 'panel' },
          h('h2', { className: 'panel__title' }, 'Monthly revenue'),
          h('div', { className: 'bars' },
            m.months.map(function (x) {
              return h('div', { key: x.key, className: 'bars__col', title: x.orders + ' orders' },
                h('span', { className: 'bars__val' }, x.revenue ? Math.round(x.revenue) : ''),
                h('i', { style: { height: Math.max(2, (x.revenue / max) * 150) + 'px' } }),
                h('span', null, x.label)
              );
            })
          ),
          h('p', { className: 'small muted' }, 'Revenue in RM, including delivery fees.')
        ),
        h('section', { className: 'panel' },
          h('h2', { className: 'panel__title' }, 'Customer feedback'),
          h('div', { className: 'feedsum' },
            h('b', null, m.fbAvg.toFixed(1)),
            h(Stars, { value: m.fbAvg }),
            h('small', null, db.feedback.length + ' reviews · ' + m.fbUnreplied + ' awaiting a reply')
          )
        )
      ),
      h('section', { className: 'panel' },
        h('h2', { className: 'panel__title' }, 'Active orders and rider assignments'),
        m.activeList.length === 0
          ? h(Empty, { icon: 'receipt', title: 'No active orders' })
          : h('div', { className: 'tablewrap' },
              h('table', { className: 'table' },
                h('thead', null, h('tr', null, h('th', null, 'Order'), h('th', null, 'Vendor'), h('th', null, 'Customer'), h('th', null, 'Status'), h('th', null, 'Rider'), h('th', { className: 'num' }, 'Total'))),
                h('tbody', null, m.activeList.map(function (o) {
                  return h('tr', { key: o.id },
                    h('td', null, h('b', null, o.id)),
                    h('td', null, vname(o.vendorId)),
                    h('td', null, db.users.find(function (u) { return u.id === o.customerId; }).name),
                    h('td', null, h(StatusPill, { status: o.status })),
                    h('td', null, rname(o.riderId)),
                    h('td', { className: 'num' }, fmt.rm(o.total))
                  );
                }))
              )
            )
      ),
      h('section', { className: 'panel' },
        h('h2', { className: 'panel__title' }, 'Riders'),
        h('div', { className: 'tablewrap' },
          h('table', { className: 'table' },
            h('thead', null, h('tr', null, h('th', null, 'Rider'), h('th', null, 'Vehicle'), h('th', null, 'Status'), h('th', { className: 'num' }, 'Rating'), h('th', { className: 'num' }, 'Deliveries'))),
            h('tbody', null, db.riders.map(function (r) {
              var busy = db.orders.some(function (o) { return o.riderId === r.userId && ['ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'].includes(o.status); });
              return h('tr', { key: r.userId },
                h('td', null, h('b', null, rname(r.userId))),
                h('td', null, r.vehicle + ' · ' + r.plate),
                h('td', null, !r.online ? h(Pill, { tone: 'muted' }, 'Offline') : busy ? h(Pill, { tone: 'accent' }, 'On a delivery') : h(Pill, { tone: 'ok' }, 'Available')),
                h('td', { className: 'num' }, r.rating),
                h('td', { className: 'num' }, r.trips)
              );
            }))
          )
        )
      )
    );
  }

  function Reports() {
    var today = Date.now();
    var _type = useState('Monthly Revenue Summary'), type = _type[0], setType = _type[1];
    var _start = useState(fmt.toInputDate(today - 30 * 86400000)), start = _start[0], setStart = _start[1];
    var _end = useState(fmt.toInputDate(today)), end = _end[0], setEnd = _end[1];
    var _err = useState(''), err = _err[0], setErr = _err[1];
    var _rep = useState(null), rep = _rep[0], setRep = _rep[1];
    var run = function () {
      var r = actions.generateReports({ reportType: type, startDate: start, endDate: end });
      if (!r.ok) { setErr(r.message); setRep(null); return; }
      setErr(''); setRep(r.data);
    };
    return h(F, null,
      h('section', { className: 'panel no-print' },
        h('h2', { className: 'panel__title' }, 'Operational & sales report generator'),
        h('div', { className: 'grid grid--form' },
          h(Field, { label: 'Report type' },
            h('select', { className: 'input', value: type, onChange: function (e) { setType(e.target.value); } },
              h('option', null, 'Monthly Revenue Summary'),
              h('option', null, 'Vendor Sales Summary'),
              h('option', null, 'Rider Performance')
            )
          ),
          h(Field, { label: 'Start date' }, h('input', { className: 'input', type: 'date', value: start, onChange: function (e) { setStart(e.target.value); } })),
          h(Field, { label: 'End date' }, h('input', { className: 'input', type: 'date', value: end, onChange: function (e) { setEnd(e.target.value); } }))
        ),
        err && h(Notice, { tone: 'bad' }, err),
        h('div', { className: 'row row--gap' },
          h(Button, { onClick: run }, 'Generate report'),
          h(Button, { variant: 'ghost', icon: 'print', disabled: !rep, onClick: function () { window.print(); } }, 'Export report (PDF)')
        )
      ),
      rep && h('section', { className: 'panel print-area' },
        h('h2', { className: 'panel__title' }, rep.reportType),
        h('p', { className: 'muted small' }, fmt.fmtDate(new Date(rep.startDate + 'T00:00:00')) + ' to ' + fmt.fmtDate(new Date(rep.endDate + 'T00:00:00')) + ' · generated ' + fmt.fmtDateTime(rep.generatedAt)),
        h('div', { className: 'kpis' },
          h(Kpi, { label: 'Total revenue', value: fmt.rm(rep.totalRevenue), sub: rep.orderCount + ' paid orders' }),
          h(Kpi, { label: 'Active orders', value: rep.activeOrders }),
          h(Kpi, { label: 'Workers', value: rep.workers.online + ' online / ' + rep.workers.total }),
          h(Kpi, { label: 'Avg delivery time', value: fmt.fmtDuration(rep.avgDeliveryMin) })
        ),
        rep.reportType === 'Monthly Revenue Summary' && (rep.monthly.length === 0
          ? h('p', { className: 'muted' }, 'No paid orders in this range.')
          : h('div', { className: 'tablewrap' },
              h('table', { className: 'table' },
                h('thead', null, h('tr', null, h('th', null, 'Month'), h('th', { className: 'num' }, 'Orders'), h('th', { className: 'num' }, 'Revenue'))),
                h('tbody', null, rep.monthly.map(function (m) {
                  return h('tr', { key: m.key }, h('td', null, m.label), h('td', { className: 'num' }, m.orders), h('td', { className: 'num' }, fmt.rm(m.revenue)));
                }))
              )
            )),
        rep.reportType === 'Vendor Sales Summary' && h('div', { className: 'tablewrap' },
          h('table', { className: 'table' },
            h('thead', null, h('tr', null, h('th', null, 'Vendor'), h('th', { className: 'num' }, 'Orders'), h('th', { className: 'num' }, 'Revenue'))),
            h('tbody', null, rep.vendors.map(function (v) {
              return h('tr', { key: v.name }, h('td', null, v.name), h('td', { className: 'num' }, v.orders), h('td', { className: 'num' }, fmt.rm(v.revenue)));
            }))
          )
        ),
        rep.reportType === 'Rider Performance' && h('div', { className: 'tablewrap' },
          h('table', { className: 'table' },
            h('thead', null, h('tr', null, h('th', null, 'Rider'), h('th', { className: 'num' }, 'Deliveries'), h('th', { className: 'num' }, 'Avg time'))),
            h('tbody', null, rep.riderStats.map(function (r) {
              return h('tr', { key: r.name }, h('td', null, r.name), h('td', { className: 'num' }, r.deliveries), h('td', { className: 'num' }, fmt.fmtDuration(r.avgMin)));
            }))
          )
        ),
        h('p', { className: 'small muted' }, 'Customer feedback in range: ' + rep.feedback.count + ' reviews, average ' + (rep.feedback.avg ? rep.feedback.avg.toFixed(1) : '—') + ', ' + rep.feedback.unreplied + ' awaiting reply.')
      )
    );
  }

  function Feedback(props) {
    var db = props.db;
    var _filter = useState('all'), filter = _filter[0], setFilter = _filter[1];
    var _sel = useState(null), sel = _sel[0], setSel = _sel[1];
    var _text = useState(''), text = _text[0], setText = _text[1];
    var _err = useState(''), err = _err[0], setErr = _err[1];
    var list = db.feedback.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).filter(function (f) { return filter === 'all' || !f.reply; });
    var cur = db.feedback.find(function (f) { return f.id === sel; }) || null;
    var submit = function () {
      var r = actions.replyToFeedback(cur.id, text);
      if (!r.ok) { setErr(r.message); return; }
      setErr(''); setText(''); toast(r.message);
    };
    return h('div', { className: 'grid grid--split' },
      h('section', { className: 'panel' },
        h('div', { className: 'row row--between' },
          h('h2', { className: 'panel__title' }, 'Customer feedback'),
          h('div', { className: 'chips' },
            h('button', { type: 'button', className: 'chip' + (filter === 'all' ? ' is-active' : ''), onClick: function () { setFilter('all'); } }, 'All'),
            h('button', { type: 'button', className: 'chip' + (filter === 'open' ? ' is-active' : ''), onClick: function () { setFilter('open'); } }, 'Needs reply')
          )
        ),
        list.length === 0 && h(Empty, { icon: 'chat', title: 'Nothing to show' }),
        h('ul', { className: 'list' },
          list.map(function (f) {
            return h('li', { key: f.id },
              h('button', { type: 'button', className: 'list__item' + (sel === f.id ? ' is-selected' : ''), onClick: function () { setSel(f.id); setText(''); setErr(''); } },
                h('span', null,
                  h('b', null, f.customerName),
                  h('small', null, f.id + ' · ' + f.orderId + ' · ' + fmt.fmtDate(f.createdAt)),
                  h('small', { className: 'clip' }, f.comment || 'No comment')
                ),
                h('span', { className: 'list__end' },
                  h(Stars, { value: f.rating, size: 14 }),
                  f.reply ? h(Pill, { tone: 'ok' }, 'Replied') : h(Pill, { tone: 'warn' }, 'Needs reply')
                )
              )
            );
          })
        )
      ),
      h('section', { className: 'panel' },
        !cur
          ? h(Empty, { icon: 'chat', title: 'Select a feedback record', text: 'Choose one from the list to read it and reply.' })
          : h(F, null,
              h('h2', { className: 'panel__title' }, 'Feedback ' + cur.id),
              h('dl', { className: 'kv' },
                h('dt', null, 'Customer'), h('dd', null, cur.customerName),
                h('dt', null, 'Order'), h('dd', null, cur.orderId),
                h('dt', null, 'Rating'), h('dd', null, h(Stars, { value: cur.rating }), ' ', cur.rating + ' / 5'),
                h('dt', null, 'Received'), h('dd', null, fmt.fmtDateTime(cur.createdAt))
              ),
              h('blockquote', { className: 'quote' }, cur.comment || 'The customer left no comment.'),
              cur.reply && h('div', { className: 'reply' }, h('b', null, 'Administrator reply · ' + fmt.fmtDate(cur.repliedAt)), h('p', null, cur.reply)),
              h(Field, { label: cur.reply ? 'Update reply' : 'Admin reply' },
                h('textarea', { className: 'input', rows: 4, value: text, onChange: function (e) { setText(e.target.value); }, placeholder: 'Thank you for your feedback!' })
              ),
              err && h(Notice, { tone: 'bad' }, err),
              h(Button, { onClick: submit }, 'Submit reply & update')
            )
      )
    );
  }

  function AdminApp(props) {
    var user = props.user, signOut = props.signOut, signIn = props.signIn;
    var db = useDB();
    var _tab = useState('overview'), tab = _tab[0], setTab = _tab[1];
    var open = db.feedback.filter(function (f) { return !f.reply; }).length;
    var tabs = [['overview', 'Overview'], ['reports', 'Reports'], ['feedback', 'Feedback']];
    return h('div', { className: 'app-desk' },
      h('header', { className: 'desk-top' },
        h('div', { className: 'desk-top__brand' }, h(Brand, null), h('span', { className: 'desk-top__role' }, 'Administrator')),
        h('nav', { className: 'desk-nav', 'aria-label': 'Admin' },
          tabs.map(function (t) {
            var k = t[0], l = t[1];
            return h('button', { key: k, type: 'button', className: tab === k ? 'is-active' : '', onClick: function () { setTab(k); } },
              l, k === 'feedback' && open > 0 && h('i', { className: 'badge' }, open)
            );
          })
        ),
        h('div', { className: 'desk-top__end' },
          h('span', { className: 'desk-top__user' }, user.name),
          h(Button, { variant: 'ghost', size: 'sm', icon: 'logout', onClick: signOut }, 'Log out')
        )
      ),
      h('main', { className: 'desk-main' },
        tab === 'overview' && h(Overview, { db: db }),
        tab === 'reports' && h(Reports, null),
        tab === 'feedback' && h(Feedback, { db: db }),
        h(DemoTools, { user: user, signIn: signIn })
      )
    );
  }

  KG.session.mountRoleApp('admin', AdminApp);
})();
