/* OKR Management System demo - page shell, shared components, charts and the AI Assist drawer. */
(function () {
  'use strict';

  var O = window.OKR;
  var esc = O.esc;

  // Surface unexpected script errors instead of failing silently.
  window.addEventListener('error', function (e) {
    document.documentElement.setAttribute('data-js-error', String(e.message || 'error'));
    toast('Something went wrong on this page', 'error', String(e.message || ''));
  });

  // ---------------------------------------------------------------- icons (inline SVG, 24px grid)
  var P = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h5v-6h3v6h5V10"/>',
    explorer: '<rect x="3" y="3" width="7" height="5" rx="1.2"/><rect x="14" y="10" width="7" height="4.5" rx="1.2"/><rect x="14" y="16.5" width="7" height="4.5" rx="1.2"/><path d="M6.5 8v10.75H14M6.5 12.25H14"/>',
    checkin: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    meetings: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="9.5" cy="15" r="1.6"/><circle cx="14.5" cy="15" r="1.6"/>',
    people: '<rect x="9" y="3" width="6" height="4.5" rx="1"/><rect x="3" y="16.5" width="6" height="4.5" rx="1"/><rect x="15" y="16.5" width="6" height="4.5" rx="1"/><path d="M12 7.5v4.5M6 16.5v-4.5h12v4.5"/>',
    approvals: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.75h6V4"/><path d="m8.75 12.75 2.25 2.25 4.25-4.5"/>',
    reports: '<path d="M3 21h18"/><path d="M6.5 17v-5M11 17V6M15.5 17V9.5M20 17v-3"/>',
    notifications: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.75 2H4.25z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    teams: '<path d="M4 5h16v11H9.5L5 20v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    admin: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    ai: '<path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="m18.5 15 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4 19.5h16"/>',
    upload: '<path d="M12 16V5M7 9.5l5-5 5 5"/><path d="M4 19.5h16"/>',
    print: '<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8" rx="1.5"/><path d="M7 14h10v6.5H7z"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>',
    sync: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    tag: '<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z"/><circle cx="8" cy="8.5" r="1.4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
    table: '<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
    comment: '<path d="M4 5h16v11H9l-5 4z"/>',
    send: '<path d="M4 12 20 4l-4 16-4-6z"/><path d="m12 14 8-10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    more: '<circle cx="5.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18.5" cy="12" r="1.4"/>',
    flask: '<path d="M9 3h6M10 3v6.5L4.6 18.4A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.4-2.6L14 9.5V3"/><path d="M7.2 15h9.6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.75"/><circle cx="12" cy="12" r="1.2"/>',
    caret: '<path d="m7 10 5 5 5-5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.85.85c0 1.75-2.45 2.2-2.45 3.85"/><path d="M12 17.2v.3"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[name] || '') + '</svg>';
  }

  // ---------------------------------------------------------------- small components
  function statusBadge(s) {
    var st = O.STATUS[s] || O.STATUS.NotStarted;
    return '<span class="badge status-' + esc(s) + '"><span class="glyph" aria-hidden="true">' + st.glyph + '</span>' + esc(st.label) + '</span>';
  }
  function levelChip(level) { return '<span class="chip lvl lvl-' + esc(level) + '">' + esc(O.LEVEL_LABELS[level] || level) + '</span>'; }
  function approvalChip(state) {
    if (!state || state === 'Approved') return '';
    return '<span class="chip appr-' + esc(state) + '">' + esc(O.APPROVAL_STATES[state] || state) + '</span>';
  }
  function decisionChip(decision) { return '<span class="chip dec-' + esc(decision) + '">' + esc(decision) + '</span>'; }
  function labelChips(o) {
    return (o.labels || []).map(function (id) {
      var l = O.label(id);
      return l ? '<span class="chip label-chip" style="background:' + esc(l.bg) + ';color:' + esc(l.ink) + ';border-color:' + esc(l.bg) + '">' + esc(l.name) + '</span>' : '';
    }).join(' ');
  }
  function visibilityChip(o) {
    if (!o.visibility || o.visibility === 'Public') return '';
    return '<span class="chip vis-chip" title="' + (o.visibility === 'Private' ? 'Visible to the owner, co-owners, their managers and executives' : 'Visible to the owning department') + '">' + icon('lock') + esc(o.visibility === 'Private' ? 'Private' : 'Department only') + '</span>';
  }
  function sourceChip(o) {
    if (!o.dataSource) return '';
    var c = O.connection(o.dataSource.connectionId);
    return c ? '<span class="chip src-chip" title="' + esc(c.name + ' · ' + o.dataSource.field) + '">' + icon('sync') + esc(O.CONNECTION_TYPES[c.type]) + '</span>' : '';
  }
  function progress(value, status, labelText) {
    var v = Math.max(0, Math.min(100, Number(value) || 0));
    return '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(v) + '" aria-label="' + esc((labelText || 'Progress') + ': ' + Math.round(v) + '%') + '">' +
      '<span class="progress-track"><span class="progress-fill fill-' + esc(status || 'OnTrack') + '" style="inline-size:' + v + '%"></span></span>' +
      '<span class="progress-val">' + Math.round(v) + '%</span></div>';
  }
  var AVATAR_COLORS = ['#0B6A36', '#4F3E99', '#8E3A1E', '#00607A', '#7A2E62', '#5A5F00', '#1F4E9A', '#6B4A2B'];
  function initials(name) { return name.split(/\s+/).filter(Boolean).map(function (p) { return p[0]; }).slice(0, 2).join('').toUpperCase(); }
  function avatar(userId, size) {
    var u = O.user(userId);
    var name = u ? u.displayName : 'Unassigned';
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    var px = size || 28;
    var bg = userId === 'sys' ? '#5F5F5F' : AVATAR_COLORS[h % AVATAR_COLORS.length];
    return '<span class="avatar" aria-hidden="true" style="background:' + bg + ';inline-size:' + px + 'px;block-size:' + px + 'px;font-size:' + Math.round(px * 0.4) + 'px">' + (userId === 'sys' ? '⟳' : esc(initials(name))) + '</span>';
  }
  function person(userId, sub) {
    var u = O.user(userId);
    return '<span class="person">' + avatar(userId) + '<span><span class="person-name">' + esc(u ? u.displayName : 'Unassigned') + '</span>' +
      (sub && u ? '<span class="person-sub">' + esc(u.jobTitle) + '</span>' : '') + '</span></span>';
  }
  function owners(o) {
    var co = (o.coOwnerIds || []).map(function (id) { return O.user(id); }).filter(Boolean);
    return person(o.ownerId) + (co.length ? ' <span class="small muted" title="Co-owners: ' + esc(co.map(function (u) { return u.displayName; }).join(', ')) + '">+' + co.length + ' co-owner' + (co.length > 1 ? 's' : '') + '</span>' : '');
  }
  function flagChips(o) {
    return O.flags(o).map(function (f) {
      var cls = f === 'Overdue' ? 'flag-overdue' : f === 'Stale' ? 'flag-stale' : f === 'Due soon' ? 'flag-due' : /Carried|Closed|Dropped/.test(f) ? 'flag-closed' : 'flag-appr';
      return '<span class="chip ' + cls + '">' + esc(f) + '</span>';
    }).join(' ');
  }
  function okrLink(o, withTitle) {
    if (!o) return '–';
    return '<a href="okr.html?id=' + encodeURIComponent(o.id) + '" class="okr-link' + (withTitle === false ? ' code-only' : '') + '"><span class="code">' + esc(o.code) + '</span>' + (withTitle === false ? '' : ' ' + esc(o.title)) + '</a>';
  }
  function kpi(labelText, value, sub, tone) {
    return '<div class="kpi' + (tone ? ' kpi-' + tone : '') + '"><div class="kpi-label">' + esc(labelText) + '</div><div class="kpi-value">' + value + '</div>' + (sub ? '<div class="kpi-sub">' + sub + '</div>' : '') + '</div>';
  }
  function breadcrumb(o, rootLabel, rootHref) {
    var items = ['<li><a href="' + (rootHref || 'explorer.html') + '">' + esc(rootLabel || 'Goals & OKRs') + '</a></li>'];
    O.ancestors(o).forEach(function (a) { if (O.can.view(a)) items.push('<li><a href="okr.html?id=' + encodeURIComponent(a.id) + '" title="' + esc(a.title) + '">' + esc(a.code) + '</a></li>'); });
    items.push('<li><span aria-current="page">' + esc(o.code) + '</span></li>');
    return '<nav aria-label="Breadcrumb"><ol class="breadcrumb">' + items.join('') + '</ol></nav>';
  }
  function pageHeader(opts) {
    return '<div class="page-header">' + (opts.before || '') + '<div class="page-header-row"><div><h1>' + esc(opts.title) + '</h1>' + (opts.subtitle ? '<p class="subtitle">' + opts.subtitle + '</p>' : '') + '</div>' +
      (opts.actions ? '<div class="actions">' + opts.actions + '</div>' : '') + '</div></div>';
  }
  function empty(msg) { return '<div class="empty">' + msg + '</div>'; }
  function selectOptions(list, selected, placeholder) {
    var out = placeholder !== undefined ? '<option value="">' + esc(placeholder) + '</option>' : '';
    var sel = Array.isArray(selected) ? selected.map(String) : [String(selected)];
    return out + list.map(function (x) {
      var v = typeof x === 'string' ? x : x.value;
      var l = typeof x === 'string' ? x : x.label;
      return '<option value="' + esc(v) + '"' + (sel.indexOf(String(v)) >= 0 ? ' selected' : '') + '>' + esc(l) + '</option>';
    }).join('');
  }
  function tabButton(key, labelText, count) {
    return '<button type="button" role="tab" id="tab-' + key + '" data-tab="' + key + '" aria-controls="panel-' + key + '">' + labelText + (count !== undefined ? '<span class="tab-count">' + count + '</span>' : '') + '</button>';
  }
  function tabPanel(key, html) { return '<div role="tabpanel" id="panel-' + key + '" data-panel="' + key + '" aria-labelledby="tab-' + key + '">' + (html || '') + '</div>'; }

  // ---------------------------------------------------------------- charts
  function chartCard(opts) {
    var id = opts.id;
    return '<section class="card chart-card" aria-labelledby="' + id + '-t">' +
      '<div class="card-head"><div><h2 class="card-title" id="' + id + '-t">' + esc(opts.title) + '</h2>' + (opts.desc ? '<p class="card-desc">' + esc(opts.desc) + '</p>' : '') + '</div>' +
      (opts.table ? '<button type="button" class="btn btn-subtle btn-sm" data-toggle-table="' + id + '" aria-pressed="false">' + icon('table') + '<span>Show table</span></button>' : '') + '</div>' +
      '<div id="' + id + '-chart">' + opts.chart + '</div>' + (opts.table ? '<div id="' + id + '-table" hidden>' + opts.table + '</div>' : '') + '</section>';
  }
  function simpleTable(headers, rows, caption) {
    return '<div class="table-wrap"><table class="data">' + (caption ? '<caption class="sr-only">' + esc(caption) + '</caption>' : '') +
      '<thead><tr>' + headers.map(function (h, i) { return '<th scope="col"' + (i ? ' class="num"' : '') + '>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td class="num">' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function statusDonut(counts, centerLabel) {
    var rows = O.STATUSES.map(function (s) { return { status: s, value: counts[s] || 0 }; });
    var total = rows.reduce(function (s, r) { return s + r.value; }, 0);
    var r = 64, c = 2 * Math.PI * r, gap = total > 1 ? 3 : 0, offset = 0;
    var arcs = rows.filter(function (x) { return x.value > 0; }).map(function (x) {
      var len = (x.value / total) * c, st = O.STATUS[x.status];
      var tip = st.label + ': ' + x.value + ' (' + Math.round((x.value / total) * 100) + '%)';
      var seg = '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="' + st.color + '" stroke-width="22" stroke-dasharray="' + Math.max(len - gap, 0.5) + ' ' + (c - Math.max(len - gap, 0.5)) + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 90 90)" data-tip="' + esc(tip) + '"/>';
      offset += len;
      return seg;
    }).join('');
    var legend = rows.map(function (x) {
      var st = O.STATUS[x.status];
      return '<li><span class="swatch" style="background:' + st.color + '" aria-hidden="true"></span><span class="glyph" aria-hidden="true" style="color:' + st.color + '">' + st.glyph + '</span><span class="legend-label">' + esc(st.label) + '</span><span class="legend-val">' + x.value + '</span></li>';
    }).join('');
    return '<div class="donut-wrap"><svg class="donut" viewBox="0 0 180 180" role="img" aria-label="' + esc(rows.map(function (x) { return O.STATUS[x.status].label + ' ' + x.value; }).join(', ')) + '">' +
      '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="var(--surface-2)" stroke-width="22"/>' + arcs +
      '<text x="90" y="88" text-anchor="middle" class="donut-total">' + total + '</text><text x="90" y="108" text-anchor="middle" class="donut-label">' + esc(centerLabel || 'items') + '</text></svg><ul class="legend">' + legend + '</ul></div>';
  }
  function statusTable(counts) {
    var total = O.STATUSES.reduce(function (s, k) { return s + (counts[k] || 0); }, 0) || 1;
    return simpleTable(['Status', 'Items', 'Share'], O.STATUSES.map(function (s) { return [esc(O.STATUS[s].label), counts[s] || 0, Math.round(((counts[s] || 0) / total) * 100) + '%']; }), 'Items by status');
  }
  function hbars(rows, opts) {
    opts = opts || {};
    var max = opts.max || 100;
    return '<ul class="hbars">' + rows.map(function (r) {
      var w = Math.max(0, Math.min(100, (r.value / max) * 100));
      var lab = r.href ? '<a href="' + esc(r.href) + '">' + esc(r.label) + '</a>' : esc(r.label);
      return '<li data-tip="' + esc(r.tip || (r.label + ': ' + (opts.fmt ? opts.fmt(r.value) : Math.round(r.value) + '%'))) + '"><span class="hbar-label">' + lab + (r.sub ? '<span class="hbar-sub">' + esc(r.sub) + '</span>' : '') + '</span>' +
        '<span class="hbar-track"><span class="hbar-fill fill-' + esc(r.status || 'brand') + '" style="inline-size:' + w + '%"></span></span><span class="hbar-val">' + (opts.fmt ? opts.fmt(r.value) : Math.round(r.value) + '%') + '</span></li>';
    }).join('') + '</ul>';
  }
  function vbars(rows, unit) {
    var W = 560, H = 200, padL = 30, padB = 26, padT = 18;
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; }).concat([1]));
    var niceMax = Math.ceil(max / 10) * 10;
    var bw = (W - padL) / rows.length;
    var y = function (v) { return H - padB - (v / niceMax) * (H - padB - padT); };
    var grid = [0, niceMax / 2, niceMax].map(function (g) { return '<line x1="' + padL + '" x2="' + W + '" y1="' + y(g) + '" y2="' + y(g) + '" class="grid"/><text x="' + (padL - 6) + '" y="' + (y(g) + 4) + '" text-anchor="end" class="axis">' + g + '</text>'; }).join('');
    var peak = rows.reduce(function (m, r, i) { return r.value > rows[m].value ? i : m; }, 0);
    var bars = rows.map(function (r, i) {
      var x = padL + i * bw + 4, h = H - padB - y(r.value), w = Math.max(bw - 8, 4);
      var path = h > 0 ? roundedTopBar(x, y(r.value), w, h, Math.min(4, w / 2, h)) : '';
      var showVal = i === peak || i === rows.length - 1;
      return '<g data-tip="' + esc('Week from ' + r.label + ': ' + r.value + ' ' + (unit || '')) + '"><rect x="' + (padL + i * bw) + '" y="' + padT + '" width="' + bw + '" height="' + (H - padB - padT) + '" fill="transparent"/>' + (path ? '<path d="' + path + '" class="bar"/>' : '') +
        (showVal ? '<text x="' + (x + w / 2) + '" y="' + (y(r.value) - 5) + '" text-anchor="middle" class="val">' + r.value + '</text>' : '') +
        (i % 2 === 0 || i === rows.length - 1 ? '<text x="' + (x + w / 2) + '" y="' + (H - 8) + '" text-anchor="middle" class="axis">' + esc(r.label) + '</text>' : '') + '</g>';
    }).join('');
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(rows.map(function (r) { return r.label + ': ' + r.value; }).join('; ')) + '">' + grid + bars + '<line x1="' + padL + '" x2="' + W + '" y1="' + (H - padB) + '" y2="' + (H - padB) + '" class="baseline"/></svg>';
  }
  function roundedTopBar(x, y, w, h, r) {
    return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z';
  }
  function progressLine(points, o) {
    var W = 600, H = 220, padL = 36, padR = 12, padB = 26, padT = 12;
    var t0 = new Date(o.startDate + 'T00:00:00Z').getTime();
    var t1 = new Date(o.dueDate + 'T00:00:00Z').getTime() + 86400000;
    if (points.length) t0 = Math.min(t0, new Date(points[0].date).getTime());
    var x = function (t) { return padL + ((t - t0) / (t1 - t0)) * (W - padL - padR); };
    var y = function (v) { return H - padB - (v / 100) * (H - padB - padT); };
    var grid = [0, 25, 50, 75, 100].map(function (g) { return '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(g) + '" y2="' + y(g) + '" class="grid"/><text x="' + (padL - 6) + '" y="' + (y(g) + 4) + '" text-anchor="end" class="axis">' + g + '%</text>'; }).join('');
    var months = '';
    var start = new Date(t0);
    for (var m = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1)); m.getTime() < t1; m = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + 2, 1))) {
      months += '<text x="' + x(m.getTime()) + '" y="' + (H - 8) + '" text-anchor="middle" class="axis">' + O.fmtShort(m.toISOString()).replace(/^\d+\s/, '') + '</text>';
    }
    var asOfX = x(Math.min(O.asOf.getTime(), t1));
    var stay = O.isStay(o);
    var expected = stay ? '<line x1="' + padL + '" y1="' + y(100) + '" x2="' + (W - padR) + '" y2="' + y(100) + '" class="expected"/>' : '<line x1="' + x(new Date(o.startDate + 'T00:00:00Z').getTime()) + '" y1="' + y(0) + '" x2="' + x(t1) + '" y2="' + y(100) + '" class="expected"/>';
    var today = O.asOf.getTime() <= t1 ? '<line x1="' + asOfX + '" x2="' + asOfX + '" y1="' + padT + '" y2="' + (H - padB) + '" class="today"/><text x="' + (asOfX - 4) + '" y="' + (padT + 10) + '" text-anchor="end" class="axis">Today</text>' : '';
    var path = points.map(function (p, i) { return (i ? 'L' : 'M') + x(new Date(p.date).getTime()).toFixed(1) + ',' + y(p.value).toFixed(1); }).join('');
    var dots = points.map(function (p) { return '<circle cx="' + x(new Date(p.date).getTime()).toFixed(1) + '" cy="' + y(p.value).toFixed(1) + '" r="4.5" class="dot fill-' + esc(p.status || 'OnTrack') + '" data-tip="' + esc(p.tip) + '"/>'; }).join('');
    var last = points[points.length - 1];
    var lastLabel = last ? '<text x="' + (x(new Date(last.date).getTime()) + 8) + '" y="' + (y(last.value) - 8) + '" class="val">' + Math.round(last.value) + '%</text>' : '';
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Progress over time for ' + esc(o.code) + '">' + grid + months + expected + today +
      '<path d="' + path + '" class="line"/>' + dots + lastLabel + '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(0) + '" y2="' + y(0) + '" class="baseline"/></svg>' +
      '<p class="chart-key"><span class="key-line"></span> ' + (stay ? 'Share of threshold reached (100% = threshold met)' : 'Actual progress') + ' <span class="key-dash"></span> ' + (stay ? 'Threshold' : 'Expected (linear to due date)') + '</p>';
  }

  // ---------------------------------------------------------------- tooltip, toasts, dialogs, tabs
  var tipEl;
  function initTooltip() {
    tipEl = document.createElement('div');
    tipEl.className = 'tooltip';
    tipEl.setAttribute('role', 'tooltip');
    tipEl.hidden = true;
    document.body.appendChild(tipEl);
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest && e.target.closest('[data-tip]');
      if (!t) { tipEl.hidden = true; return; }
      tipEl.textContent = t.getAttribute('data-tip');
      tipEl.hidden = false;
    });
    document.addEventListener('mousemove', function (e) {
      if (tipEl.hidden) return;
      var x = e.clientX + 14, y = e.clientY + 14, r = tipEl.getBoundingClientRect();
      if (x + r.width > window.innerWidth - 8) x = e.clientX - r.width - 14;
      if (y + r.height > window.innerHeight - 8) y = e.clientY - r.height - 14;
      tipEl.style.left = x + 'px';
      tipEl.style.top = y + 'px';
    });
    document.addEventListener('mouseleave', function () { tipEl.hidden = true; });
  }
  function toast(message, kind, detail) {
    var host = document.getElementById('toasts');
    if (!host) return;
    var el = document.createElement('div');
    el.className = 'toast toast-' + (kind || 'success');
    el.innerHTML = '<strong>' + esc(message) + '</strong>' + (detail ? '<div>' + esc(detail) + '</div>' : '');
    host.appendChild(el);
    setTimeout(function () { el.classList.add('out'); }, 4200);
    setTimeout(function () { el.remove(); }, 4700);
  }
  function flash(message, kind, detail) {
    try { sessionStorage.setItem('okrDemo.flash', JSON.stringify({ message: message, kind: kind, detail: detail })); } catch (e) { /* ignore */ }
  }
  function showFlash() {
    try {
      var raw = sessionStorage.getItem('okrDemo.flash');
      if (!raw) return;
      sessionStorage.removeItem('okrDemo.flash');
      var f = JSON.parse(raw);
      toast(f.message, f.kind, f.detail);
    } catch (e) { /* ignore */ }
  }
  /** Modal dialog on the native <dialog> element. opts: {title, body, okLabel, okClass, cancelLabel, onOk(dlg) -> false keeps it open, wide} */
  function dialog(opts) {
    var dlg = document.createElement('dialog');
    dlg.className = 'dialog' + (opts.wide ? ' dialog-wide' : '');
    dlg.setAttribute('aria-labelledby', 'dlg-title');
    dlg.innerHTML = '<form method="dialog" novalidate><h2 id="dlg-title">' + esc(opts.title) + '</h2><div class="dialog-body">' + opts.body + '</div>' +
      '<div class="dialog-actions"><button type="button" class="btn" data-cancel>' + esc(opts.cancelLabel || 'Cancel') + '</button>' +
      (opts.okLabel ? '<button type="submit" class="btn ' + (opts.okClass || 'btn-primary') + '">' + esc(opts.okLabel) + '</button>' : '') + '</div></form>';
    document.body.appendChild(dlg);
    dlg.querySelector('[data-cancel]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () { dlg.remove(); });
    dlg.querySelector('form').addEventListener('submit', function (e) { if (opts.onOk && opts.onOk(dlg) === false) e.preventDefault(); });
    dlg.showModal();
    return dlg;
  }
  function tabs(root, onChange) {
    var tabEls = Array.prototype.slice.call(root.querySelectorAll(':scope > .tablist [role="tab"]'));
    if (!tabEls.length) tabEls = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function activate(name, focus, push) {
      tabEls.forEach(function (t) {
        var on = t.getAttribute('data-tab') === name;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
        var panel = root.querySelector('[data-panel="' + t.getAttribute('data-tab') + '"]');
        if (panel) panel.hidden = !on;
      });
      if (push) {
        var url = new URL(window.location.href);
        url.searchParams.set('tab', name);
        try { history.replaceState(null, '', url.toString()); } catch (e) { /* file:// in some browsers */ }
      }
      if (onChange) onChange(name);
    }
    tabEls.forEach(function (t, i) {
      t.addEventListener('click', function () { activate(t.getAttribute('data-tab'), false, true); });
      t.addEventListener('keydown', function (e) {
        var vertical = t.closest('[aria-orientation="vertical"]');
        var dir = vertical ? (e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0) : (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
        if (!vertical && document.documentElement.dir === 'rtl') dir = -dir;
        if (e.key === 'Home') { activate(tabEls[0].getAttribute('data-tab'), true, true); e.preventDefault(); }
        if (e.key === 'End') { activate(tabEls[tabEls.length - 1].getAttribute('data-tab'), true, true); e.preventDefault(); }
        if (dir) { activate(tabEls[(i + dir + tabEls.length) % tabEls.length].getAttribute('data-tab'), true, true); e.preventDefault(); }
      });
    });
    var wanted = O.param('tab');
    var first = tabEls.filter(function (t) { return t.getAttribute('data-tab') === wanted; })[0] || tabEls[0];
    activate(first.getAttribute('data-tab'), false, false);
    return { activate: function (n) { activate(n, false, true); } };
  }

  // ---------------------------------------------------------------- onboarding: hierarchy strip, glossary, help
  var HIER_CAPTION = { Goal: 'Division outcome', Objective: 'Department aim', KeyResult: 'Measurable result', Initiative: 'Project', ActionItem: 'Task' };
  /** The goal cascade as a strip of chips. opts: { current: level to highlight, captions: show a caption under each level } */
  function hierarchy(opts) {
    opts = opts || {};
    return '<div class="hier' + (opts.captions ? ' hier-captions' : '') + '"><ol aria-label="How goals fit together">' + O.LEVELS.map(function (l) {
      var on = l === opts.current;
      return '<li class="hier-step' + (on ? ' current' : '') + '"' + (on ? ' aria-current="step"' : '') + '><span class="chip lvl lvl-' + l + '">' + esc(O.LEVEL_LABELS[l]) + '</span>' +
        (opts.captions ? '<span class="hier-cap">' + esc(HIER_CAPTION[l]) + '</span>' : '') + '</li>';
    }).join('') + '</ol><p class="hier-note' + (opts.current === 'Personal' ? ' current' : '') + '"><span class="chip lvl lvl-Personal">' + esc(O.LEVEL_LABELS.Personal) + 's</span> can align to any of these</p></div>';
  }

  /** Plain-language definitions of the terms the screens use. Built on demand so they follow the admin settings. */
  function glossary() {
    var r = O.db.config.reminders, L = O.LEVEL_LABELS;
    return {
      goal: [L.Goal, 'A top-level outcome for the whole division in the cycle. Its progress rolls up from its objectives.'],
      objective: [L.Objective, 'What a department wants to achieve to support a company goal. It is described in words; its key results make it measurable.'],
      keyresult: [L.KeyResult, 'A measurable result that shows the objective is being achieved – a number moving from a baseline to a target, or a KPI kept above or below a threshold.'],
      initiative: [L.Initiative, 'A project or piece of work that moves a key result. Its progress can count towards the key result.'],
      actionitem: [L.ActionItem, 'A concrete task with one owner and a due date, usually under an initiative.'],
      personal: [L.Personal, 'A person’s own goal, for example a certificate. It can be aligned to any goal above to show contribution.'],
      rollup: ['Roll-up', 'A parent’s progress is worked out from its children: Σ(child progress × weight) ÷ Σ(weights). A check-in on a key result updates every goal above it.'],
      weight: ['Weight', 'How much a goal counts in its parent’s roll-up. A goal with weight 20 among siblings that add up to 100 carries 20% of the parent’s progress.'],
      aligned: ['Aligned only', 'Linked to a parent so people can see the connection, without changing the parent’s progress.'],
      baseline: ['Baseline', 'Where the measure stood when the goal started. Progress is measured from the baseline towards the target.'],
      target: ['Target', 'The value to reach by the due date. It can be lower than the baseline, for example fewer outages.'],
      threshold: ['Threshold', 'For “stay above” or “stay below” goals: the line the KPI must not cross. The goal is met while it stays on the right side.'],
      expected: ['Expected progress', 'Where a goal should be by today if it moved evenly from its start date to its due date. Status is suggested by comparing actual with expected progress.'],
      status: ['Status', 'On track, at risk or off track. The system suggests one from progress against expected progress; the owner can override it in a check-in.'],
      checkin: ['Check-in', 'A short regular update: the current value, a status and a sentence about what changed. Reminders go out ' + String(r.interval || r.checkInCadence).toLowerCase() + ' on ' + r.reminderDay + '.'],
      confidence: ['Confidence', 'The owner’s own estimate, from 1 to 10, of reaching the target. A falling confidence is an early warning even when progress looks fine.'],
      stale: ['No recent check-in', 'No update for ' + r.staleAfterDays + ' days or more. Stale goals are flagged and, after ' + r.escalateAfterDays + ' more days, escalated.'],
      cycle: ['Cycle', 'The period goals belong to, such as FY2026. Use the cycle picker at the top to look at a quarter or another year.'],
      approval: ['Approval', 'New goals at some levels, and changes to targets or weights, need sign-off before they take effect. Your administrator sets who approves what.'],
      visibility: ['Visibility', 'Who can see a goal: everyone in the division, the owning department only, or – for private goals – the owner, co-owners and their managers.'],
    };
  }
  function help(key) {
    var g = glossary()[key];
    if (!g) return '';
    return '<button type="button" class="help-btn" data-help="' + key + '" aria-expanded="false" aria-label="' + esc('What does “' + g[0] + '” mean?') + '">?</button>';
  }
  /** "Toggletip": a small explanation next to the ? button, announced through a live region. */
  function initHelpTips() {
    var pop = document.createElement('div');
    pop.className = 'gloss-pop';
    pop.setAttribute('role', 'status');
    pop.hidden = true;
    document.body.appendChild(pop);
    var owner = null;
    function close(focus) {
      if (!owner) return;
      pop.hidden = true;
      pop.innerHTML = '';
      owner.setAttribute('aria-expanded', 'false');
      if (focus) owner.focus();
      owner = null;
    }
    function open(btn) {
      close();
      var g = glossary()[btn.getAttribute('data-help')];
      owner = btn;
      btn.setAttribute('aria-expanded', 'true');
      pop.hidden = false;
      setTimeout(function () {
        if (owner !== btn) return;
        pop.innerHTML = '<strong>' + esc(g[0]) + '</strong><p>' + esc(g[1]) + '</p><button type="button" class="linklike small" data-open-help="' + esc(btn.getAttribute('data-help')) + '">Open the glossary</button>';
        place();
      }, 30);
    }
    function place() {
      if (!owner || pop.hidden) return;
      var rc = owner.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
      if (rc.bottom < 0 || rc.top > window.innerHeight) { close(); return; }
      var left = Math.min(Math.max(8, rc.left + rc.width / 2 - w / 2), window.innerWidth - w - 8);
      var top = rc.bottom + 8 + h > window.innerHeight ? rc.top - h - 8 : rc.bottom + 8;
      pop.style.left = left + 'px';
      pop.style.top = Math.max(8, top) + 'px';
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-help]');
      if (b) { e.preventDefault(); if (owner === b) close(); else open(b); return; }
      var more = e.target.closest && e.target.closest('[data-open-help]');
      if (more) { var k = more.getAttribute('data-open-help'); close(); openHelp(k); return; }
      if (!(e.target.closest && e.target.closest('.gloss-pop'))) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && owner) { e.preventDefault(); close(true); } });
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
  }

  var WELCOME_KEY = 'okrDemo.welcomeDone';
  function welcomeDone(role) { try { return !!(JSON.parse(localStorage.getItem(WELCOME_KEY) || '{}')[role]); } catch (e) { return false; } }
  function setWelcomeDone(role, done) {
    try { var m = JSON.parse(localStorage.getItem(WELCOME_KEY) || '{}'); if (done) m[role] = true; else delete m[role]; localStorage.setItem(WELCOME_KEY, JSON.stringify(m)); } catch (e) { /* ignore */ }
  }

  /** Help & glossary: how goals fit together, every term, keyboard shortcuts. */
  function openHelp(focusKey) {
    var open = document.querySelector('dialog.help-dialog[open]');
    if (open) open.close();
    var g = glossary(), role = O.prefs.role;
    var order = ['goal', 'objective', 'keyresult', 'initiative', 'actionitem', 'personal', 'rollup', 'weight', 'aligned', 'baseline', 'target', 'threshold', 'expected', 'status', 'checkin', 'confidence', 'stale', 'cycle', 'approval', 'visibility'];
    var dlg = document.createElement('dialog');
    dlg.className = 'dialog dialog-wide help-dialog';
    dlg.setAttribute('aria-labelledby', 'help-title');
    dlg.innerHTML = '<div class="dialog-inner"><div class="dialog-head"><h2 id="help-title">' + icon('info') + 'Help &amp; glossary</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + icon('close') + '</button></div>' +
      '<section aria-labelledby="hh-1"><h3 id="hh-1">How goals fit together</h3><p class="small muted">Each level supports the one above it. Progress flows upwards: a check-in on a key result updates its objective and company goal.</p>' + hierarchy({ captions: true }) + '</section>' +
      '<section aria-labelledby="hh-2"><h3 id="hh-2">Glossary</h3><dl class="gloss-list">' + order.map(function (k) {
        return '<div class="gloss-item" id="gl-' + k + '"><dt>' + esc(g[k][0]) + '</dt><dd>' + esc(g[k][1]) + '</dd></div>';
      }).join('') + '</dl></section>' +
      '<section aria-labelledby="hh-3"><h3 id="hh-3">Keyboard shortcuts</h3><dl class="keys">' +
        '<div><dt><kbd class="kbd">' + (IS_MAC ? '⌘' : 'Ctrl') + '</kbd> <kbd class="kbd">K</kbd> or <kbd class="kbd">/</kbd></dt><dd>Search goals and pages</dd></div>' +
        '<div><dt><kbd class="kbd">?</kbd></dt><dd>Open this help</dd></div>' +
        '<div><dt><kbd class="kbd">↑</kbd> <kbd class="kbd">↓</kbd> <kbd class="kbd">Enter</kbd></dt><dd>Move through search results and menus, then open</dd></div>' +
        '<div><dt><kbd class="kbd">Esc</kbd></dt><dd>Close a menu, popup or dialog</dd></div></dl></section>' +
      '<div class="demo-row"><div><h3>Getting started</h3><p class="small muted">The welcome card on Home explains what the ' + esc(O.ROLE_LABELS[role]) + ' role does here.</p></div>' +
      '<a class="btn" href="index.html" id="help-welcome">' + icon('home') + '<span>Show the welcome card again</span></a></div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('close', function () { dlg.remove(); });
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('#help-welcome').addEventListener('click', function () { setWelcomeDone(role, false); });
    dlg.showModal();
    var target = focusKey && dlg.querySelector('#gl-' + focusKey);
    if (target) { target.classList.add('flash'); target.scrollIntoView({ block: 'center' }); }
  }

  /** Home: what this role does in the system, the first time they arrive. */
  var WELCOME = {
    Executive: ['You see the whole division: how company goals are doing, where they are at risk, and the requests that need your sign-off.',
      [['reports', 'Follow company progress', 'Status, trends and department comparisons.', 'reports.html'], ['approvals', 'Decide on requests', 'New company goals and changes to targets and weights.', 'approvals.html'], ['meetings', 'Discuss goals in 1:1s', 'Goals are added to the agenda automatically.', 'meetings.html']]],
    VDO: ['You shape the objectives under each company goal and approve them, and you keep an eye on progress across departments.',
      [['explorer', 'Review the cascade', 'Company goals, objectives and their key results.', 'explorer.html'], ['approvals', 'Approve objectives', 'New objectives and target or weight changes.', 'approvals.html'], ['reports', 'Compare departments', 'Progress and status by department.', 'reports.html']]],
    DepartmentCoordinator: ['You keep your department’s goals in good shape: approve key results, follow up on stale goals and help owners check in.',
      [['checkin', 'Update goals together', 'Quick update several goals in one go.', 'checkin.html?mode=quick&scope=all'], ['approvals', 'Approve key results', 'New key results and changes in your department.', 'approvals.html'], ['explorer', 'Find goals that need attention', 'Overdue, stale or due soon.', 'explorer.html?flag=attention']]],
    OkrChampion: ['You help people write good goals and keep them updated. You can check in on behalf of your department.',
      [['ai', 'Draft goals with AI Assist', 'Objectives with key results, in seconds.', 'okr-edit.html'], ['checkin', 'Keep check-ins flowing', 'Quick update several goals in one go.', 'checkin.html?mode=quick&scope=all'], ['explorer', 'Spot weak key results', 'Find stale or off-track goals.', 'explorer.html?flag=attention']]],
    Employee: ['You own a few goals. Check in on them regularly, add your own individual goals, and talk them through in your 1:1s.',
      [['checkin', 'Check in on your goals', 'A value, a status and one sentence – a minute each.', 'checkin.html?mode=quick'], ['plus', 'Add an individual goal', 'Align it to a team goal to show your contribution.', 'okr-edit.html?level=Personal'], ['meetings', 'Prepare your 1:1', 'Your goals are on the agenda.', 'meetings.html']]],
    PlatformAdmin: ['You set up how goals work: cycles, goal types and their rules, who may do what, reminders and data connections.',
      [['admin', 'Set up cycles and goal types', 'Terminology, approvals and required fields.', 'admin.html?tab=cycles'], ['people', 'Manage roles and permissions', 'Who can create, edit, approve and export.', 'admin.html?tab=roles'], ['sync', 'Connect data sources', 'Power BI, Excel and APIs update key results.', 'admin.html?tab=connections']]],
  };
  function welcomeCard() {
    var role = O.prefs.role, w = WELCOME[role];
    if (!w || welcomeDone(role)) return '';
    return '<section class="card welcome-card" id="welcome" aria-labelledby="welcome-h"><div class="welcome-head"><div><p class="eyebrow">Getting started · ' + esc(O.ROLE_LABELS[role]) + '</p><h2 id="welcome-h">Welcome to the OKR Management System</h2><p class="welcome-lead">' + esc(w[0]) + '</p></div>' +
      '<button type="button" class="icon-btn" data-welcome-close aria-label="Dismiss the welcome card">' + icon('close') + '</button></div>' +
      '<div class="welcome-body"><div class="welcome-hier"><h3>How goals fit together</h3>' + hierarchy({ captions: true }) + '</div>' +
      '<ul class="welcome-tiles">' + w[1].map(function (t) {
        return '<li><a href="' + t[3] + '"><span class="focus-icon" aria-hidden="true">' + icon(t[0]) + '</span><span class="focus-text"><strong>' + esc(t[1]) + '</strong><span>' + esc(t[2]) + '</span></span>' + icon('chevron', 'tile-arrow') + '</a></li>';
      }).join('') + '</ul></div>' +
      '<div class="welcome-foot"><button type="button" class="btn btn-subtle btn-sm" data-open-help="">' + icon('info') + '<span>Help &amp; glossary</span></button><button type="button" class="btn btn-sm" data-welcome-close>Got it</button></div></section>';
  }
  function initWelcome() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-welcome-close]');
      if (!b) return;
      setWelcomeDone(O.prefs.role, true);
      var card = document.getElementById('welcome');
      if (card) card.remove();
      toast('Welcome card hidden', 'success', 'Bring it back any time from Help & glossary (the ? at the top).');
      var h = document.querySelector('#main h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
    });
  }

  // ---------------------------------------------------------------- dropdown menu
  /**
   * A button that opens a menu of actions.
   * opts: { label, icon, cls, ariaLabel, title, disabled, items: [{ label, icon, href, id, attrs, danger, disabled, divider }] }
   * Items with an id keep their own click listeners; the menu closes after any item is chosen.
   */
  function menu(opts) {
    var items = (opts.items || []).filter(Boolean).map(function (it) {
      if (it.divider) return '<div class="menu-sep" role="separator"></div>';
      var inner = (it.icon ? icon(it.icon) : '<span class="menu-noicon" aria-hidden="true"></span>') + '<span>' + esc(it.label) + '</span>' + (it.hint ? '<span class="menu-hint">' + esc(it.hint) + '</span>' : '');
      var cls = 'menu-item' + (it.danger ? ' danger' : '');
      var extra = (it.id ? ' id="' + esc(it.id) + '"' : '') + (it.attrs || '') + (it.title ? ' title="' + esc(it.title) + '"' : '');
      if (it.href && !it.disabled) return '<a role="menuitem" tabindex="-1" class="' + cls + '" href="' + esc(it.href) + '"' + extra + '>' + inner + '</a>';
      return '<button type="button" role="menuitem" tabindex="-1" class="' + cls + '"' + extra + (it.disabled ? ' aria-disabled="true"' : '') + '>' + inner + '</button>';
    }).join('');
    return '<div class="menu-wrap"><button type="button" class="btn ' + (opts.cls || '') + '" aria-haspopup="menu" aria-expanded="false" data-menu-btn' +
      (opts.ariaLabel ? ' aria-label="' + esc(opts.ariaLabel) + '"' : '') + (opts.title ? ' title="' + esc(opts.title) + '"' : '') + (opts.disabled ? ' disabled' : '') + '>' +
      (opts.icon ? icon(opts.icon) : '') + (opts.label ? '<span>' + esc(opts.label) + '</span>' : '') + (opts.label ? icon('caret', 'caret') : '') + '</button>' +
      '<div class="menu" role="menu"' + (opts.label || opts.ariaLabel ? ' aria-label="' + esc(opts.label || opts.ariaLabel) + '"' : '') + ' hidden>' + items + '</div></div>';
  }
  function initMenus() {
    function itemsOf(m) { return Array.prototype.slice.call(m.querySelectorAll('[role="menuitem"]')); }
    function close(wrap, focusBtn) {
      var btn = wrap.querySelector('[data-menu-btn]'), m = wrap.querySelector('.menu');
      if (m.hidden) return;
      m.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (focusBtn) btn.focus();
    }
    function closeAll(except) { document.querySelectorAll('.menu-wrap').forEach(function (w) { if (w !== except) close(w); }); }
    function open(wrap, last) {
      closeAll(wrap);
      var btn = wrap.querySelector('[data-menu-btn]'), m = wrap.querySelector('.menu');
      m.hidden = false;
      m.classList.toggle('menu-up', btn.getBoundingClientRect().bottom + m.offsetHeight + 12 > window.innerHeight && btn.getBoundingClientRect().top > m.offsetHeight + 12);
      btn.setAttribute('aria-expanded', 'true');
      var list = itemsOf(m);
      if (list.length) list[last ? list.length - 1 : 0].focus();
    }
    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-menu-btn]');
      var wrap = e.target.closest && e.target.closest('.menu-wrap');
      if (btn) { if (btn.getAttribute('aria-expanded') === 'true') close(wrap); else open(wrap); return; }
      var item = e.target.closest && e.target.closest('.menu [role="menuitem"]');
      if (item && item.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
      if (item) { close(wrap, !item.href); return; }
      closeAll();
    });
    document.addEventListener('keydown', function (e) {
      var btn = e.target.closest && e.target.closest('[data-menu-btn]');
      if (btn && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); open(btn.closest('.menu-wrap'), e.key === 'ArrowUp'); return; }
      var m = e.target.closest && e.target.closest('.menu');
      if (!m) return;
      var list = itemsOf(m), i = list.indexOf(document.activeElement), wrap = m.closest('.menu-wrap');
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(wrap, true); }
      else if (e.key === 'Tab') close(wrap);
      else if (e.key.length === 1 && /\S/.test(e.key)) {
        var next = list.slice(i + 1).concat(list.slice(0, i + 1)).filter(function (el) { return el.textContent.trim().toLowerCase().indexOf(e.key.toLowerCase()) === 0; })[0];
        if (next) next.focus();
      }
    });
  }

  // ---------------------------------------------------------------- page shell
  var NAV = {
    home: { href: 'index.html', label: 'Home' },
    explorer: { href: 'explorer.html', label: 'Goals & OKRs', short: 'Goals' },
    checkin: { href: 'checkin.html', label: 'Check-in' },
    meetings: { href: 'meetings.html', label: '1:1 meetings', short: '1:1s' },
    people: { href: 'people.html', label: 'People' },
    approvals: { href: 'approvals.html', label: 'Approvals' },
    reports: { href: 'reports.html', label: 'Reports' },
    notifications: { href: 'notifications.html', label: 'Notifications' },
    teams: { href: 'teams.html', label: 'Teams & Outlook', short: 'Teams' },
    admin: { href: 'admin.html', label: 'Administration', short: 'Admin' },
  };
  /** Sidebar groups. Notifications are not listed: they live in the top-bar bell. */
  var NAV_GROUPS = [
    { label: '', keys: ['home', 'explorer'] },
    { label: 'My work', keys: ['checkin', 'meetings', 'approvals'] },
    { label: 'Organisation', keys: ['people', 'reports'] },
    { label: 'Workspace', keys: ['teams', 'admin'] },
  ];
  /** Mobile tab bar: Home and Goals, then the first two of these the role can open, then "More". */
  var TAB_PRIORITY = ['checkin', 'approvals', 'meetings', 'reports', 'people'];
  var IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || '');

  function navCounts() {
    return {
      notifications: O.unreadCount(),
      approvals: O.pendingForMe().length,
      meetings: O.myMeetings().filter(function (m) { return m.status === 'Scheduled' && O.daysSince(m.date) <= 0 && O.daysSince(m.date) >= -7; }).length,
    };
  }
  function navLink(key, navKey, counts, short) {
    var n = NAV[key], count = counts[key] || 0, active = key === navKey;
    var text = short && n.short ? n.short : n.label;
    return '<a href="' + n.href + '" class="nav-link' + (active ? ' active' : '') + '"' + (active ? ' aria-current="page"' : '') + (short ? '' : ' title="' + esc(n.label) + '"') +
      ' data-nav="' + key + '" data-label="' + esc(text) + '"' + (count ? ' aria-label="' + esc(text + ', ' + count + ' new') + '"' : '') + '>' +
      icon(key) + '<span class="nav-label">' + esc(text) + '</span><span class="nav-badge" aria-hidden="true"' + (count ? '' : ' hidden') + '>' + count + '</span></a>';
  }
  function navGroupsHtml(navKey, counts, prefix) {
    return NAV_GROUPS.map(function (g, i) {
      var keys = g.keys.filter(function (k) { return O.can.nav(k); });
      if (!keys.length) return '';
      var id = prefix + '-navg-' + i;
      return '<div class="nav-group">' + (g.label ? '<div class="nav-group-label" id="' + id + '">' + esc(g.label) + '</div>' : '') +
        '<ul' + (g.label ? ' aria-labelledby="' + id + '"' : '') + '>' + keys.map(function (k) { return '<li>' + navLink(k, navKey, counts) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }
  function bellLabel(n) { return 'Notifications' + (n ? ', ' + n + ' unread' : ''); }

  function shell(navKey, title) {
    document.title = title + ' · OKR Management System';
    var dirParam = O.param('dir');
    if (dirParam === 'rtl' || dirParam === 'ltr') { try { sessionStorage.setItem('okrDemo.dir', dirParam); } catch (e) { /* ignore */ } }
    var dir = dirParam;
    try { dir = dir || sessionStorage.getItem('okrDemo.dir'); } catch (e) { /* ignore */ }
    document.documentElement.dir = dir === 'rtl' ? 'rtl' : 'ltr';

    var me = O.currentUser();
    var role = O.prefs.role;
    var cyc = O.currentCycle();
    var counts = navCounts();

    var cycleOptions = O.db.cycles.map(function (c) {
      return '<optgroup label="' + esc(c.name + ' – ' + c.status) + '">' + O.PERIODS.map(function (p) {
        var v = c.id + '|' + p;
        var on = c.id === cyc.id && p === O.prefs.period;
        return '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(p === 'FY' ? c.name + ' (full year)' : c.name + ' ' + p) + '</option>';
      }).join('') + '</optgroup>';
    }).join('');

    var tabKeys = ['home', 'explorer'].concat(TAB_PRIORITY.filter(function (k) { return O.can.nav(k); }).slice(0, 2)).filter(function (k) { return O.can.nav(k); });
    var bell = O.can.nav('notifications') ?
      '<div class="pop-wrap"><button type="button" class="icon-btn' + (navKey === 'notifications' ? ' active' : '') + '" id="bell" aria-expanded="false" aria-controls="bell-panel" aria-label="' + esc(bellLabel(counts.notifications)) + '" title="Notifications">' +
      icon('notifications') + '<span class="bell-count" aria-hidden="true"' + (counts.notifications ? '' : ' hidden') + '>' + counts.notifications + '</span></button>' +
      '<div class="popover bell-panel" id="bell-panel" role="region" aria-label="Latest notifications" hidden></div></div>' : '';

    var app = document.getElementById('app');
    app.innerHTML =
      '<a class="skip-link" href="#main">Skip to main content</a>' +
      '<header class="topbar">' +
      '<div class="brand"><a href="index.html" class="wordmark" aria-label="OKR Management System, Transmission Power – home"><span class="wm-mark" aria-hidden="true">' + icon('target') + '</span>' +
      '<span class="wm-text"><span class="wm-main">OKR Management System</span><span class="wm-sub">Transmission Power</span></span></a>' +
      '<button type="button" class="demo-tag" data-demo-open title="Demo environment with fictitious data – not an official DEWA system">Demo</button></div>' +
      '<form class="topbar-search" role="search" action="explorer.html" method="get"><label for="global-search" class="sr-only">Search goals and pages</label>' + icon('search') +
      '<input id="global-search" name="q" type="search" placeholder="Search goals, codes and pages" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="search-results" aria-keyshortcuts="' + (IS_MAC ? 'Meta+K' : 'Control+K') + ' /" value="' + esc(navKey === 'explorer' ? (O.param('q') || '') : '') + '">' +
      '<kbd class="kbd" aria-hidden="true">' + (IS_MAC ? '⌘K' : 'Ctrl K') + '</kbd><input type="hidden" name="scope" value="all">' +
      '<div class="popover search-results" id="search-results" role="listbox" aria-label="Search results" hidden></div></form>' +
      '<div class="topbar-controls">' +
      '<label class="cycle-pick" title="Cycle and period">' + icon('calendar') + '<span class="sr-only">Cycle and period</span><select id="period-select">' + cycleOptions + '</select></label>' +
      (O.db.config.ai.enabled ? '<button type="button" class="btn btn-ai" id="ai-open" aria-haspopup="dialog" aria-controls="ai-drawer">' + icon('ai') + '<span>AI Assist</span></button>' : '') +
      '<button type="button" class="icon-btn help-top" id="help-open" aria-label="Help and glossary" title="Help &amp; glossary (?)">' + icon('help') + '</button>' +
      bell +
      '<button type="button" class="me-btn" data-demo-open aria-label="' + esc('Viewing as ' + me.displayName + ', ' + O.ROLE_LABELS[role] + ' – switch persona') + '">' + avatar(me.id, 32) +
      '<span class="me-text" aria-hidden="true"><strong>' + esc(me.displayName) + '</strong><span>' + esc(O.ROLE_LABELS[role]) + '</span></span></button>' +
      '</div></header>' +
      '<div class="app-body"><nav class="navrail" aria-label="Main navigation">' + navGroupsHtml(navKey, counts, 'side') +
      '<div class="nav-demo"><p><strong>Demo environment</strong><span>Fictitious data – not an official DEWA system.</span></p>' +
      '<button type="button" class="btn btn-sm nav-demo-btn" data-demo-open title="Demo settings">' + icon('flask') + '<span>Demo settings</span></button></div></nav>' +
      '<div class="main-col">' +
      (cyc.status !== 'Active' ? '<div class="cycle-banner" role="note">' + icon('info') + '<span>You are viewing <strong>' + esc(cyc.name) + '</strong>, which is ' + esc(cyc.status.toLowerCase()) + (cyc.status === 'Closed' ? ' – goals are read-only.' : ' – plan goals here before the cycle starts.') + '</span></div>' : '') +
      '<main id="main" class="main" tabindex="-1"></main>' +
      '<footer class="footer"><span>Demo by Ducont – sample data only</span><span>Data as of ' + O.fmtDate(O.asOf.toISOString()) + ' · Fictitious names and figures · <button type="button" class="linklike" data-demo-open>Demo settings</button></span></footer>' +
      '</div></div>' +
      '<nav class="tabbar" aria-label="Quick navigation">' + tabKeys.map(function (k) { return navLink(k, navKey, counts, true); }).join('') +
      '<button type="button" class="nav-link' + (navKey && tabKeys.indexOf(navKey) < 0 ? ' active' : '') + '" id="more-open" aria-haspopup="dialog">' + icon('more') + '<span class="nav-label">More</span></button></nav>' +
      '<div id="toasts" class="toasts" aria-live="polite" aria-atomic="false"></div>';

    document.getElementById('period-select').addEventListener('change', function (e) {
      var parts = e.target.value.split('|');
      O.setPref('cycleId', parts[0]);
      O.setPref('period', parts[1]);
      window.location.reload();
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-demo-open]')) { e.preventDefault(); openDemo(navKey); }
    });
    document.getElementById('more-open').addEventListener('click', function () { openMore(navKey); });
    initMenus();
    initSearch();
    initBell();
    initHelpTips();
    initWelcome();
    document.getElementById('help-open').addEventListener('click', function () { openHelp(); });
    initTooltip();
    initTableToggles();
    initAi();
    showFlash();

    var main = document.getElementById('main');
    if (navKey && !O.can.nav(navKey)) {
      main.innerHTML = pageHeader({ title: title }) + '<div class="msg msg-warning" role="status"><strong>Not available for your role.</strong> The ' + esc(O.ROLE_LABELS[role]) +
        ' role cannot open this screen. Switch persona in <button type="button" class="linklike" data-demo-open>Demo settings</button>, or go back to <a href="index.html">Home</a>.</div>';
      return null;
    }
    return main;
  }

  /** Demo settings: persona ("View as"), text direction and data reset. Not part of the real product. */
  function openDemo(navKey) {
    var role = O.prefs.role, rtl = document.documentElement.dir === 'rtl';
    var dlg = document.createElement('dialog');
    dlg.className = 'dialog dialog-wide demo-dialog';
    dlg.setAttribute('aria-labelledby', 'demo-title');
    dlg.innerHTML = '<div class="dialog-inner">' +
      '<div class="dialog-head"><h2 id="demo-title">' + icon('flask') + 'Demo settings</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + icon('close') + '</button></div>' +
      '<p class="msg msg-warning small">This demo uses fictitious names and figures and is not an official DEWA system. Your changes are kept only in this browser.</p>' +
      '<section class="demo-section" aria-labelledby="demo-as"><h3 id="demo-as">View as</h3><p class="small muted">Each persona sees the menus, goals and actions of their role.</p><div class="persona-grid">' + O.ROLES.map(function (r) {
        var u = O.user(O.PERSONAS[r]);
        return '<button type="button" class="persona" data-persona="' + r + '" aria-pressed="' + (r === role) + '">' + avatar(u.id, 36) +
          '<span class="persona-text"><strong>' + esc(O.ROLE_LABELS[r]) + '</strong><span>' + esc(u.displayName + ' · ' + u.jobTitle) + '</span></span></button>';
      }).join('') + '</div></section>' +
      '<div class="demo-row"><div><h3 id="demo-dir">Text direction</h3><p class="small muted">Preview the right-to-left layout used for Arabic.</p></div>' +
      '<div class="segmented" role="group" aria-labelledby="demo-dir"><button type="button" class="seg" data-dir="ltr" aria-pressed="' + !rtl + '">Left to right</button><button type="button" class="seg" data-dir="rtl" aria-pressed="' + rtl + '">Right to left</button></div></div>' +
      '<div class="demo-row"><div><h3>Demo data</h3><p class="small muted">Undo every change made in this browser.</p></div><button type="button" class="btn" id="reset-demo">' + icon('reset') + '<span>Reset demo data</span></button></div>' +
      '</div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('close', function () { dlg.remove(); });
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelectorAll('[data-persona]').forEach(function (b) {
      b.addEventListener('click', function () {
        var r = b.getAttribute('data-persona');
        if (r === role) { dlg.close(); return; }
        O.setPref('role', r);
        var url = new URL(window.location.href);
        url.searchParams.delete('as');
        window.location.href = navKey && !O.can.nav(navKey, r) ? 'index.html' : url.toString();
      });
    });
    dlg.querySelectorAll('[data-dir]').forEach(function (b) {
      b.addEventListener('click', function () {
        try { sessionStorage.setItem('okrDemo.dir', b.getAttribute('data-dir')); } catch (e) { /* ignore */ }
        var url = new URL(window.location.href);
        url.searchParams.delete('dir');
        window.location.href = url.toString();
      });
    });
    dlg.querySelector('#reset-demo').addEventListener('click', function () { dlg.close(); confirmReset(); });
    dlg.showModal();
    var checked = dlg.querySelector('[data-persona][aria-pressed="true"]');
    if (checked) checked.focus();
  }

  /** Mobile "More" sheet: the full grouped navigation. */
  function openMore(navKey) {
    var dlg = document.createElement('dialog');
    dlg.className = 'dialog sheet';
    dlg.setAttribute('aria-label', 'All pages');
    dlg.innerHTML = '<div class="dialog-inner"><div class="dialog-head"><h2>All pages</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + icon('close') + '</button></div>' +
      '<nav class="sheet-nav" aria-label="All pages">' + navGroupsHtml(navKey, navCounts(), 'sheet') +
      (O.can.nav('notifications') ? '<div class="nav-group"><ul><li>' + navLink('notifications', navKey, navCounts()) + '</li></ul></div>' : '') + '</nav>' +
      '<div class="row"><button type="button" class="btn" data-sheet-help>' + icon('help') + '<span>Help &amp; glossary</span></button><button type="button" class="btn" data-demo-open>' + icon('flask') + '<span>Demo settings</span></button></div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('close', function () { dlg.remove(); });
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('[data-demo-open]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('[data-sheet-help]').addEventListener('click', function () { dlg.close(); openHelp(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.showModal();
  }

  /** Top-bar search: live results for goals and pages; Ctrl+K (⌘K) or "/" focuses it. */
  function initSearch() {
    var input = document.getElementById('global-search');
    var box = document.getElementById('search-results');
    if (!input || !box) return;
    var active = -1, seq = 0;
    function options() { return box.querySelectorAll('[role="option"]'); }
    function mark(text, q) {
      var i = text.toLowerCase().indexOf(q);
      return i < 0 ? esc(text) : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
    }
    function option(href, html) { return '<div role="option" class="sr-opt" id="sr-' + (seq++) + '" data-href="' + esc(href) + '" aria-selected="false">' + html + '</div>'; }
    function render() {
      var q = input.value.trim().toLowerCase();
      if (!q) { close(); return; }
      seq = 0;
      var goals = O.cycleOkrs().filter(function (o) { return o.title.toLowerCase().indexOf(q) >= 0 || o.code.toLowerCase().indexOf(q) >= 0; });
      goals.sort(function (a, b) { return (b.code.toLowerCase().indexOf(q) === 0 ? 1 : 0) - (a.code.toLowerCase().indexOf(q) === 0 ? 1 : 0); });
      var pages = Object.keys(NAV).filter(function (k) { return O.can.nav(k) && NAV[k].label.toLowerCase().indexOf(q) >= 0; }).slice(0, 3);
      var html = '';
      if (goals.length) {
        html += '<div role="group" aria-labelledby="sr-h-goals"><div class="sr-head" id="sr-h-goals">Goals <span>' + goals.length + '</span></div>' + goals.slice(0, 6).map(function (o) {
          var st = O.STATUS[o.status] || O.STATUS.NotStarted;
          return option('okr.html?id=' + encodeURIComponent(o.id), '<span class="sr-glyph status-' + esc(o.status) + '" title="' + esc(st.label) + '"><span aria-hidden="true">' + st.glyph + '</span><span class="sr-only">' + esc(st.label) + ', </span></span>' +
            '<span class="sr-code">' + mark(o.code, q) + '</span><span class="sr-title">' + mark(o.title, q) + '</span><span class="sr-level">' + esc(O.LEVEL_LABELS[o.level] || o.level) + '</span>');
        }).join('') + '</div>';
      }
      if (pages.length) {
        html += '<div role="group" aria-labelledby="sr-h-pages"><div class="sr-head" id="sr-h-pages">Pages</div>' + pages.map(function (k) {
          return option(NAV[k].href, icon(k) + '<span class="sr-title">' + mark(NAV[k].label, q) + '</span>');
        }).join('') + '</div>';
      }
      if (!goals.length && !pages.length) html += '<p class="sr-empty">No goals or pages match “' + esc(input.value.trim()) + '” in this cycle.</p>';
      html += '<div role="group" aria-label="More"><div class="sr-sep"></div>' + option('explorer.html?scope=all&q=' + encodeURIComponent(input.value.trim()), icon('search') + '<span class="sr-title">See all results in Goals &amp; OKRs</span><kbd class="kbd" aria-hidden="true">Enter</kbd>') + '</div>';
      box.innerHTML = html;
      box.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      setActive(-1);
    }
    function setActive(i) {
      var list = options();
      active = i;
      list.forEach(function (el, j) { el.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
      if (i >= 0 && list[i]) { input.setAttribute('aria-activedescendant', list[i].id); list[i].scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant');
    }
    function close() { box.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); active = -1; }
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (input.value.trim()) render(); });
    input.addEventListener('blur', function () { setTimeout(close, 120); });
    input.addEventListener('keydown', function (e) {
      var list = options();
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (box.hidden) { render(); list = options(); }
        if (!list.length) return;
        e.preventDefault();
        var n = e.key === 'ArrowDown' ? active + 1 : active - 1;
        setActive(n < 0 ? list.length - 1 : n >= list.length ? 0 : n);
      } else if (e.key === 'Enter' && !box.hidden && active >= 0 && list[active]) {
        e.preventDefault();
        window.location.href = list[active].getAttribute('data-href');
      } else if (e.key === 'Escape') {
        if (!box.hidden) { e.preventDefault(); close(); } else if (input.value) { e.preventDefault(); input.value = ''; }
      }
    });
    box.addEventListener('mousedown', function (e) { e.preventDefault(); });
    box.addEventListener('click', function (e) {
      var opt = e.target.closest('[role="option"]');
      if (opt) window.location.href = opt.getAttribute('data-href');
    });
    document.addEventListener('keydown', function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey) && !e.altKey) { e.preventDefault(); input.focus(); input.select(); }
      else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !document.querySelector('dialog[open]')) { e.preventDefault(); input.focus(); }
      else if (e.key === '?' && !typing && !e.ctrlKey && !e.metaKey && !document.querySelector('dialog[open]')) { e.preventDefault(); openHelp(); }
    });
  }

  /** Top-bar bell: the latest notifications in a popover. */
  function notifHref(n) {
    if (n.type === 'Meeting') return 'meetings.html';
    if (n.type === 'Reminder') return 'checkin.html';
    if (n.okrId && O.okr(n.okrId)) return 'okr.html?id=' + encodeURIComponent(n.okrId);
    return 'notifications.html';
  }
  function initBell() {
    var btn = document.getElementById('bell'), panel = document.getElementById('bell-panel');
    if (!btn || !panel) return;
    function render() {
      var list = O.myNotifications().slice(0, 6), unread = O.unreadCount();
      panel.innerHTML = '<div class="pop-head"><h2>Notifications</h2>' + (unread ? '<button type="button" class="linklike small" data-bell-allread>Mark all as read</button>' : '') + '</div>' +
        (list.length ? '<ul class="pop-list">' + list.map(function (n) {
          return '<li><a href="' + notifHref(n) + '" class="pop-item' + (n.read ? '' : ' unread') + '" data-bell-open="' + esc(n.id) + '"><span class="pop-dot" aria-hidden="true"></span>' +
            '<span class="pop-text"><span class="pop-title">' + (n.read ? '' : '<span class="sr-only">Unread: </span>') + esc(n.title) + '</span><span class="pop-meta">' + esc(O.fmtRelative(n.createdOn)) + '</span></span></a></li>';
        }).join('') + '</ul>' : '<p class="pop-empty">You are all caught up.</p>') +
        '<div class="pop-foot"><a href="notifications.html">See all notifications</a><a href="notifications.html?tab=prefs">Reminder settings</a></div>';
    }
    function open() { render(); panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); var f = panel.querySelector('a, button'); if (f) f.focus(); }
    function close(focus) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); }
    btn.addEventListener('click', function () { if (panel.hidden) open(); else close(); });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); close(true); } });
    document.addEventListener('click', function (e) { if (!panel.hidden && !e.target.closest('.pop-wrap')) close(); });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('[data-bell-allread]')) { O.markAllRead(); refreshNav(); render(); var f = panel.querySelector('a'); if (f) f.focus(); return; }
      var item = e.target.closest('[data-bell-open]');
      if (item) O.markRead(item.getAttribute('data-bell-open'));
    });
  }

  function refreshNav() {
    var counts = navCounts();
    ['approvals', 'meetings'].forEach(function (key) {
      document.querySelectorAll('[data-nav="' + key + '"]').forEach(function (link) {
        var badge = link.querySelector('.nav-badge'), lab = link.getAttribute('data-label');
        badge.textContent = counts[key];
        badge.hidden = !counts[key];
        if (counts[key]) link.setAttribute('aria-label', lab + ', ' + counts[key] + ' new'); else link.removeAttribute('aria-label');
      });
    });
    var bell = document.getElementById('bell');
    if (bell) {
      var c = bell.querySelector('.bell-count');
      c.textContent = counts.notifications;
      c.hidden = !counts.notifications;
      bell.setAttribute('aria-label', bellLabel(counts.notifications));
    }
  }
  function confirmReset() {
    dialog({
      title: 'Reset demo data?',
      body: '<p>This removes every change made in this browser (check-ins, approvals, new goals, meetings, settings) and restores the original sample data.</p>',
      okLabel: 'Reset', okClass: 'btn-danger',
      onOk: function () { O.resetDemo(); flash('Demo data reset', 'success', 'The original sample data has been restored.'); window.location.href = 'index.html'; },
    });
  }
  function initTableToggles() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-toggle-table]');
      if (!b) return;
      var id = b.getAttribute('data-toggle-table');
      var table = document.getElementById(id + '-table'), chart = document.getElementById(id + '-chart');
      var showTable = table.hidden;
      table.hidden = !showTable;
      chart.hidden = showTable;
      b.setAttribute('aria-pressed', showTable ? 'true' : 'false');
      b.innerHTML = icon(showTable ? 'chart' : 'table') + '<span>' + (showTable ? 'Show chart' : 'Show table') + '</span>';
    });
  }

  /** Renders the AI agent insights (used on Home, in the drawer and in the Teams preview). */
  function insightsHtml(ins, max) {
    var block = function (key, title, tone) {
      var list = ins[key];
      if (!list.length) return '';
      return '<div class="insight insight-' + tone + '"><h4>' + esc(title) + ' <span class="tab-count">' + list.length + '</span></h4><ul>' + list.slice(0, max || 4).map(function (x) {
        return '<li>' + okrLink(x.okr) + '<div class="small muted">' + esc(x.detail) + '</div></li>';
      }).join('') + (list.length > (max || 4) ? '<li class="small muted">+' + (list.length - (max || 4)) + ' more</li>' : '') + '</ul></div>';
    };
    return '<p class="insight-headline">' + esc(ins.headline) + '</p><div class="insight-grid">' + block('drifting', 'Drifting off track', 'bad') + block('stalled', 'Stalled', 'warn') + block('deadlines', 'Deadlines in the next 3 weeks', 'info') + block('wins', 'Wins', 'good') + '</div>';
  }

  // ---------------------------------------------------------------- AI Assist drawer
  var aiContext = {};
  function setAiContext(ctx) { aiContext = ctx || {}; }
  function openAi(ctx) {
    if (ctx) setAiContext(ctx);
    var b = document.getElementById('ai-open');
    var drawer = document.getElementById('ai-drawer');
    if (!b || !drawer) return;
    if (!drawer.hidden) b.click();
    b.click();
  }

  function initAi() {
    var openBtn = document.getElementById('ai-open');
    if (!openBtn) return;
    var feats = O.db.config.ai.features;
    var drawer = document.createElement('aside');
    drawer.id = 'ai-drawer';
    drawer.className = 'drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-labelledby', 'ai-title');
    drawer.hidden = true;
    var okrOptions = function (levels) {
      return O.cycleOkrs().filter(function (o) { return levels.indexOf(o.level) >= 0; }).map(function (o) { return { value: o.id, label: o.code + ' – ' + (o.title.length > 60 ? o.title.slice(0, 60) + '…' : o.title) }; });
    };
    var featureList = [
      { key: 'draftObjective', label: 'Draft an objective with key results' },
      { key: 'suggestKeyResults', label: 'Suggest key results' },
      { key: 'summariseCheckIns', label: 'Summarise check-ins' },
      { key: 'agentDigest', label: 'Weekly digest (AI agent)' },
    ].filter(function (f) { return feats[f.key]; });

    drawer.innerHTML =
      '<div class="drawer-head"><h2 id="ai-title">' + icon('ai') + ' AI Assist</h2><button type="button" class="btn btn-icon" id="ai-close" aria-label="Close AI Assist">' + icon('close') + '</button></div>' +
      '<p class="msg msg-info small">Demo: suggestions are pre-written examples and rule-based insights. No data leaves your browser and nothing is saved until you choose to use a suggestion.</p>' +
      (featureList.length ? '<form id="ai-form" class="stack">' +
        '<label class="field"><span class="field-label">What do you need?</span><select id="ai-feature">' + selectOptions(featureList.map(function (f) { return { value: f.key, label: f.label }; })) + '</select></label>' +
        '<label class="field" data-ai-for="draftObjective"><span class="field-label">Topic or rough idea (optional)</span><input id="ai-topic" type="text" placeholder="e.g. faster fault restoration"></label>' +
        '<label class="field" data-ai-for="suggestKeyResults"><span class="field-label">Objective</span><select id="ai-objective">' + selectOptions(okrOptions(['Objective'])) + '</select></label>' +
        '<label class="field" data-ai-for="summariseCheckIns"><span class="field-label">Goal</span><select id="ai-item">' + selectOptions(okrOptions(['Objective', 'KeyResult', 'Initiative', 'ActionItem', 'Personal'])) + '</select></label>' +
        '<button type="submit" class="btn btn-primary">' + icon('ai') + '<span>Generate</span></button></form><div id="ai-results" class="stack" aria-live="polite"></div>'
        : '<p class="empty">All AI Assist features are turned off in Administration.</p>');
    document.body.appendChild(drawer);

    var featureSel = drawer.querySelector('#ai-feature');
    function syncFields() {
      if (!featureSel) return;
      drawer.querySelectorAll('[data-ai-for]').forEach(function (el) { el.hidden = el.getAttribute('data-ai-for') !== featureSel.value; });
    }
    function open() {
      if (featureSel && aiContext.feature && feats[aiContext.feature]) featureSel.value = aiContext.feature;
      if (aiContext.okrId) {
        var o = O.okr(aiContext.okrId);
        var objSel = drawer.querySelector('#ai-objective'), itemSel = drawer.querySelector('#ai-item');
        if (o && objSel && o.level === 'Objective') objSel.value = o.id;
        if (o && itemSel && o.level !== 'Goal') itemSel.value = o.id;
      }
      if (aiContext.topic !== undefined && drawer.querySelector('#ai-topic')) drawer.querySelector('#ai-topic').value = aiContext.topic;
      syncFields();
      drawer.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      drawer.querySelector('#ai-close').focus();
    }
    function close() { drawer.hidden = true; openBtn.setAttribute('aria-expanded', 'false'); openBtn.focus(); }
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.addEventListener('click', function () { if (drawer.hidden) open(); else close(); });
    drawer.querySelector('#ai-close').addEventListener('click', close);
    drawer.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    if (featureSel) featureSel.addEventListener('change', syncFields);
    syncFields();

    var form = drawer.querySelector('#ai-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var feature = featureSel.value;
      var ctx = { topic: drawer.querySelector('#ai-topic').value, okrId: feature === 'suggestKeyResults' ? drawer.querySelector('#ai-objective').value : drawer.querySelector('#ai-item').value };
      var out = drawer.querySelector('#ai-results');
      out.innerHTML = '<p class="muted"><span class="spinner" aria-hidden="true"></span> Thinking…</p>';
      O.aiSuggest(feature === 'agentDigest' ? 'digest' : feature, ctx).then(function (list) {
        if (feature === 'agentDigest') {
          out.innerHTML = '<h3 class="section-title">' + esc(list[0].title) + '</h3>' + insightsHtml(list[0].insights, 3);
          return;
        }
        out.innerHTML = '<h3 class="section-title">Suggestions</h3>' + list.map(function (s, i) {
          var action = '', f = s.fields || {};
          if (feature === 'draftObjective' && O.can.create('Objective')) {
            action = '<a class="btn btn-sm" href="okr-edit.html?level=Objective&title=' + encodeURIComponent(f.title) + '&description=' + encodeURIComponent(f.description) + '">Edit as new objective</a>' +
              '<button type="button" class="btn btn-sm btn-primary" data-create-all="' + i + '">Create objective + ' + s.krs.length + ' key results</button>';
          } else if (feature === 'suggestKeyResults' && O.can.create('KeyResult')) {
            action = '<a class="btn btn-sm" href="okr-edit.html?level=KeyResult&parent=' + encodeURIComponent(ctx.okrId) + '&title=' + encodeURIComponent(f.title) + '&measurementType=' + encodeURIComponent(f.measurementType) + '&baseline=' + f.baseline + '&target=' + f.target + '&unit=' + encodeURIComponent(f.unit) + '">Create this key result</a>';
          }
          var krs = s.krs ? '<ul class="ai-krs">' + s.krs.map(function (k) { return '<li>' + esc(k.title) + ' <span class="small muted">(' + esc(O.MEASUREMENT_LABELS[k.measurementType]) + ')</span></li>'; }).join('') + '</ul>' : '';
          return '<article class="ai-card"><h4>' + esc(s.title) + '</h4><p>' + esc(f.description || s.body) + '</p>' + krs + (f.description ? '<p class="small muted">' + esc(s.body) + '</p>' : '') +
            '<div class="row">' + action + '<button type="button" class="btn btn-sm btn-subtle" data-copy="' + i + '">Copy text</button></div></article>';
        }).join('');
        out.querySelectorAll('[data-copy]').forEach(function (b) {
          b.addEventListener('click', function () {
            var s = list[Number(b.getAttribute('data-copy'))];
            var text = s.title + '\n' + ((s.fields && s.fields.description) || s.body) + (s.krs ? '\n' + s.krs.map(function (k) { return '- ' + k.title; }).join('\n') : '');
            var done = function () { toast('Copied to clipboard', 'success'); };
            if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { toast('Copy is not available here', 'error'); });
            else toast('Copy is not available here', 'error', 'Select the text and press Ctrl+C instead.');
          });
        });
        out.querySelectorAll('[data-create-all]').forEach(function (b) {
          b.addEventListener('click', function () {
            var s = list[Number(b.getAttribute('data-create-all'))];
            var me = O.currentUser();
            var cyc = O.currentCycle();
            var goal = O.cycleOkrs().filter(function (o) { return o.level === 'Goal'; })[0];
            var created = O.createObjectiveWithKrs({
              level: 'Objective', parentId: goal ? goal.id : null, title: s.fields.title, description: s.fields.description, ownerId: me.id, departmentId: me.departmentId || 'd-om', teamId: null,
              visibility: 'Public', measurementType: 'RolledUp', unit: '%', baseline: 0, target: 100, weight: 10, startDate: cyc.startDate, dueDate: cyc.endDate, labels: [],
            }, s.krs);
            flash(created[0].code + ' created with ' + (created.length - 1) + ' key results', 'success', 'Review the owners, targets and parent goal, then submit for approval.');
            window.location.href = 'okr.html?id=' + encodeURIComponent(created[0].id) + '&tab=children';
          });
        });
      });
    });
  }

  window.OKR.ui = {
    icon: icon, statusBadge: statusBadge, levelChip: levelChip, approvalChip: approvalChip, decisionChip: decisionChip, labelChips: labelChips,
    visibilityChip: visibilityChip, sourceChip: sourceChip, owners: owners,
    progress: progress, avatar: avatar, person: person, flagChips: flagChips, okrLink: okrLink, kpi: kpi, breadcrumb: breadcrumb,
    pageHeader: pageHeader, empty: empty, selectOptions: selectOptions, tabButton: tabButton, tabPanel: tabPanel,
    chartCard: chartCard, simpleTable: simpleTable, statusDonut: statusDonut, statusTable: statusTable, hbars: hbars, vbars: vbars, progressLine: progressLine,
    insightsHtml: insightsHtml, toast: toast, flash: flash, dialog: dialog, tabs: tabs, shell: shell, setAiContext: setAiContext, openAi: openAi, refreshNav: refreshNav, openDemo: openDemo, confirmReset: confirmReset, menu: menu, hierarchy: hierarchy, help: help, openHelp: openHelp, welcomeCard: welcomeCard,
  };
})();
