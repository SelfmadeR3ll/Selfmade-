/* RouteReady — routes & dispatch for landscaping, pest control, delivery and other field services.
 * All data is stored in localStorage on the device. */
(() => {
'use strict';

const STORE_KEY = 'routeready.v1';
const COLORS = ['#15803d', '#1d4ed8', '#b45309', '#7c3aed', '#be123c', '#0e7490', '#4d7c0f', '#c2410c'];
const STATUSES = ['Scheduled', 'En route', 'Done', 'Skipped'];
const FREQUENCIES = { none: 'One-time', weekly: 'Weekly', biweekly: 'Every 2 weeks', monthly: 'Monthly' };

const INDUSTRY_SERVICES = {
  'Landscaping': [['Lawn mow & edge', 45, 55], ['Hedge trimming', 60, 85], ['Leaf cleanup', 90, 140], ['Mulch install', 120, 220], ['Fertilizer treatment', 30, 65]],
  'Pest Control': [['Quarterly perimeter spray', 40, 95], ['Termite inspection', 60, 0], ['Rodent check', 30, 75], ['Mosquito treatment', 30, 70], ['Initial interior treatment', 75, 175]],
  'Delivery': [['Standard drop-off', 5, 12], ['Signature required', 8, 15], ['Large item delivery', 20, 45], ['Pickup / return', 8, 10]],
  'Cleaning': [['Standard clean', 120, 140], ['Deep clean', 240, 280], ['Move-out clean', 300, 350]],
  'Pool Service': [['Weekly pool service', 30, 45], ['Filter clean', 45, 90], ['Green-to-clean', 120, 250]],
  'HVAC / Plumbing': [['Maintenance visit', 60, 120], ['Service call', 90, 150], ['Install', 240, 0]],
  'Other': [['Service visit', 60, 100]],
};

// ---------- utils ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => '$' + Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const todayStr = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtDate = (s) => parseDate(s).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
const hasLoc = (o) => o && isFinite(parseFloat(o.lat)) && isFinite(parseFloat(o.lng)) && o.lat !== '' && o.lng !== '';
const digits = (s) => String(s || '').replace(/[^\d+]/g, '');

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
}

// ---------- state ----------
function defaultState() {
  return {
    business: { name: 'My Service Co.', industry: 'Landscaping', depotAddress: '', depotLat: '', depotLng: '', startTime: '08:00', avgSpeed: 28, returnToDepot: true },
    crews: [{ id: uid(), name: 'Crew 1', phone: '', color: COLORS[0] }],
    services: INDUSTRY_SERVICES['Landscaping'].map(([name, duration, price]) => ({ id: uid(), name, duration, price })),
    customers: [],
    jobs: [],
  };
}
let state;
try { state = JSON.parse(localStorage.getItem(STORE_KEY)) || defaultState(); } catch { state = defaultState(); }
const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));

let currentDate = todayStr();
let currentTab = 'dashboard';

const byId = (arr, id) => arr.find((x) => x.id === id);
const crew = (id) => byId(state.crews, id);
const customer = (id) => byId(state.customers, id);
const service = (id) => byId(state.services, id);
const depot = () => hasLoc({ lat: state.business.depotLat, lng: state.business.depotLng })
  ? { lat: +state.business.depotLat, lng: +state.business.depotLng } : null;

function jobView(j) {
  const c = customer(j.customerId) || {};
  const s = service(j.serviceId) || {};
  return {
    ...j,
    custName: c.name || '(deleted customer)', address: c.address || '', phone: c.phone || '',
    lat: c.lat === '' ? NaN : +c.lat, lng: c.lng === '' ? NaN : +c.lng,
    custNotes: c.notes || '', serviceName: s.name || 'Service',
  };
}
const jobsOn = (date) => state.jobs.filter((j) => j.date === date);
function routeJobs(date, crewId) {
  return jobsOn(date).filter((j) => j.crewId === crewId)
    .sort((a, b) => (a.order ?? 1e9) - (b.order ?? 1e9)).map(jobView);
}
const routeOpts = () => ({ startTime: state.business.startTime, avgSpeed: +state.business.avgSpeed || 28, returnToDepot: !!state.business.returnToDepot });
function routeSchedule(date, crewId) {
  const stops = routeJobs(date, crewId);
  const sched = Routing.schedule(depot(), stops.filter(hasLocNum), routeOpts());
  const byJob = Object.fromEntries(sched.stops.map((s) => [s.id, s]));
  const miles = Routing.pathLength(depot(), stops.filter(hasLocNum), routeOpts().returnToDepot);
  return { stops, byJob, sched, miles };
}
function hasLocNum(s) { return isFinite(s.lat) && isFinite(s.lng); }

// ---------- geocoding (OpenStreetMap Nominatim) ----------
async function geocode(address) {
  const url = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(address);
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error('Lookup failed');
  const data = await res.json();
  if (!data.length) throw new Error('Address not found');
  return { lat: +(+data[0].lat).toFixed(6), lng: +(+data[0].lon).toFixed(6) };
}

// ---------- navigation links ----------
function mapsDirUrl(points) {
  // points: [{lat,lng}] — first is origin (or null = current location)
  const p = (o) => `${o.lat},${o.lng}`;
  const [origin, ...rest] = points;
  if (!rest.length) return null;
  const dest = rest[rest.length - 1];
  const waypoints = rest.slice(0, -1).slice(0, 9);
  let url = `https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${p(dest)}`;
  if (origin) url += `&origin=${p(origin)}`;
  if (waypoints.length) url += `&waypoints=${encodeURIComponent(waypoints.map(p).join('|'))}`;
  return url;
}
const navToUrl = (s) => hasLocNum(s)
  ? `https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${s.lat},${s.lng}`
  : `https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${encodeURIComponent(s.address)}`;

// ---------- tabs ----------
$('#tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-tab]'); if (!b) return;
  showTab(b.dataset.tab);
});
function showTab(tab) {
  currentTab = tab;
  $$('#tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + tab));
  render();
  if (tab === 'route' && map) setTimeout(() => map.invalidateSize(), 50);
}

$('#dateInput').value = currentDate;
$('#dateInput').addEventListener('change', (e) => { currentDate = e.target.value || todayStr(); render(); });

// ---------- render ----------
function render() {
  $('#bizNameLabel').textContent = state.business.name || 'Your Business';
  fillCrewSelects();
  ({ dashboard: renderDashboard, route: renderRoute, jobs: renderJobs, customers: renderCustomers,
     driver: renderDriver, settings: renderSettings })[currentTab]();
}

function fillCrewSelects() {
  for (const sel of [$('#routeCrew'), $('#driverCrew'), $('#jobFilterCrew')]) {
    const keep = sel.value;
    const first = sel.id === 'jobFilterCrew' ? '<option value="">All crews</option><option value="__none">Unassigned</option>' : '';
    sel.innerHTML = first + state.crews.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
    if ([...sel.options].some((o) => o.value === keep)) sel.value = keep;
  }
}

function renderDashboard() {
  const jobs = jobsOn(currentDate);
  const done = jobs.filter((j) => j.status === 'Done');
  const revenue = done.reduce((s, j) => s + Number(j.price || 0), 0);
  const booked = jobs.filter((j) => j.status !== 'Skipped').reduce((s, j) => s + Number(j.price || 0), 0);
  let miles = 0;
  for (const c of state.crews) miles += routeSchedule(currentDate, c.id).miles;
  $('#stats').innerHTML = [
    [jobs.length, `Jobs on ${fmtDate(currentDate)}`],
    [`${done.length}/${jobs.length}`, 'Completed'],
    [money(revenue), `Earned of ${money(booked)} booked`],
    [miles.toFixed(1) + ' mi', 'Planned driving'],
  ].map(([v, l]) => `<div class="stat"><div class="v">${v}</div><div class="l">${l}</div></div>`).join('');

  $('#crewSummary').innerHTML = state.crews.length ? state.crews.map((c) => {
    const { stops, sched, miles } = routeSchedule(currentDate, c.id);
    const d = stops.filter((s) => s.status === 'Done').length;
    const pct = stops.length ? Math.round((d / stops.length) * 100) : 0;
    const late = sched.stops.filter((s) => s.late).length;
    return `<div class="crew-row">
      <div class="name"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</div>
      <div class="sub">${stops.length} stops · ${miles.toFixed(1)} mi · done by ~${stops.length ? Routing.minToTime(sched.endTime) : '—'}
        ${late ? ` · <span class="badge late">${late} late</span>` : ''}</div>
      <div class="progress"><div style="width:${pct}%"></div></div>
      <button class="btn small" data-open-route="${c.id}">View route</button>
    </div>`;
  }).join('') : '<div class="empty">Add a crew or driver in Setup.</div>';

  const un = jobs.filter((j) => !crew(j.crewId)).map(jobView);
  $('#unassignedList').innerHTML = un.length ? `<table class="table">${un.map((j) => `
    <tr><td><b>${esc(j.custName)}</b><div class="sub">${esc(j.address)}</div></td>
    <td>${esc(j.serviceName)}</td>
    <td><select data-assign="${j.id}"><option value="">Assign to…</option>${state.crews.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></td></tr>`).join('')}</table>`
    : '<div class="empty">Every job has a crew. 👍</div>';
}
$('#crewSummary').addEventListener('click', (e) => {
  const b = e.target.closest('[data-open-route]'); if (!b) return;
  $('#routeCrew').value = b.dataset.openRoute; showTab('route');
});
$('#unassignedList').addEventListener('change', (e) => {
  const id = e.target.dataset.assign; if (!id || !e.target.value) return;
  const j = byId(state.jobs, id); j.crewId = e.target.value; j.order = null;
  optimizeCrew(currentDate, j.crewId, true); save(); render(); toast('Job assigned');
});
$('#optimizeAllBtn').addEventListener('click', () => {
  state.crews.forEach((c) => optimizeCrew(currentDate, c.id, true)); save(); render(); toast('All routes optimized');
});

function optimizeCrew(date, crewId, silent) {
  const stops = routeJobs(date, crewId);
  const fixed = stops.filter((s) => s.status === 'Done' || s.status === 'Skipped');
  const open = stops.filter((s) => !fixed.includes(s));
  let start = depot();
  const lastDone = fixed.filter((s) => s.status === 'Done' && hasLocNum(s)).pop();
  if (lastDone) start = lastDone; // continue from where the crew is
  const ordered = fixed.concat(Routing.optimize(start, open, routeOpts()));
  const before = Routing.pathLength(depot(), stops.filter(hasLocNum), routeOpts().returnToDepot);
  ordered.forEach((s, i) => { byId(state.jobs, s.id).order = i; });
  const after = Routing.pathLength(depot(), ordered.filter(hasLocNum), routeOpts().returnToDepot);
  if (!silent) toast(before - after > 0.05 ? `Saved ${(before - after).toFixed(1)} miles` : 'Route is already efficient');
}

// ---------- route tab / map ----------
let map, mapLayer;
function ensureMap() {
  if (map || typeof L === 'undefined') return;
  map = L.map('map');
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);
  mapLayer = L.layerGroup().addTo(map);
  map.setView([39.5, -98.35], 4);
}
const pinIcon = (label, cls, color) => L.divIcon({
  className: '', iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26],
  html: `<div class="map-pin ${cls}" ${color ? `style="background:${color}"` : ''}><span>${label}</span></div>`,
});

function renderRoute() {
  const crewId = $('#routeCrew').value;
  const c = crew(crewId);
  const { stops, byJob, sched, miles } = routeSchedule(currentDate, crewId);
  const dep = depot();
  const workMin = stops.reduce((s, j) => s + Number(j.duration || 0), 0);
  const unloc = stops.filter((s) => !hasLocNum(s)).length;

  $('#routeMeta').innerHTML = `
    <div><b>${stops.length}</b> stops</div>
    <div><b>${miles.toFixed(1)}</b> mi</div>
    <div><b>${(workMin / 60).toFixed(1)}</b> h on site</div>
    <div>Finish ~<b>${stops.length ? Routing.minToTime(sched.endTime) : '—'}</b></div>
    ${unloc ? `<div class="badge late">${unloc} stop(s) need a map location</div>` : ''}`;

  let html = dep ? `<li class="stop depot"><div class="num">🏠</div><div class="body"><div class="title">Home base</div>
    <div class="sub">${esc(state.business.depotAddress || 'Depot')}</div></div><div class="eta">Leave ${Routing.minToTime(Routing.timeToMin(state.business.startTime || '08:00'))}</div></li>` : '';
  html += stops.map((s, i) => {
    const t = byJob[s.id];
    return `<li class="stop ${s.status === 'Done' ? 'done' : ''}" draggable="true" data-id="${s.id}">
      <div class="num">${i + 1}</div>
      <div class="body"><div class="title">${esc(s.custName)}</div>
        <div class="sub">${esc(s.address)}</div>
        <div class="sub">${esc(s.serviceName)} · ${s.duration} min ${s.windowStart || s.windowEnd ? `· window ${esc(s.windowStart || '…')}–${esc(s.windowEnd || '…')}` : ''}</div>
        <span class="badge ${s.status.replace(' ', '.')}" data-s="${s.status}">${s.status}</span>
        ${t && t.late ? '<span class="badge late">Late</span>' : ''}
      </div>
      <div class="eta">${t ? Routing.minToTime(t.arrive) : '—'}<div class="sub">${t ? t.miles.toFixed(1) + ' mi' : ''}</div></div>
    </li>`;
  }).join('');
  if (!stops.length) html += `<li class="empty">No stops for ${esc(c ? c.name : 'this crew')} on ${fmtDate(currentDate)}.</li>`;
  $('#stopList').innerHTML = html;

  ensureMap();
  if (!map) { $('#map').innerHTML = '<div class="empty">Map needs an internet connection.</div>'; return; }
  mapLayer.clearLayers();
  const pts = [];
  if (dep) { L.marker([dep.lat, dep.lng], { icon: pinIcon('🏠', 'depot') }).bindPopup('Home base').addTo(mapLayer); pts.push([dep.lat, dep.lng]); }
  stops.forEach((s, i) => {
    if (!hasLocNum(s)) return;
    const t = byJob[s.id];
    L.marker([s.lat, s.lng], { icon: pinIcon(i + 1, s.status === 'Done' ? 'done' : '', s.status === 'Done' ? null : c && c.color) })
      .bindPopup(`<b>${i + 1}. ${esc(s.custName)}</b><br>${esc(s.address)}<br>${esc(s.serviceName)}${t ? '<br>ETA ' + Routing.minToTime(t.arrive) : ''}`)
      .addTo(mapLayer);
    pts.push([s.lat, s.lng]);
  });
  if (dep && state.business.returnToDepot && pts.length > 1) pts.push([dep.lat, dep.lng]);
  if (pts.length > 1) L.polyline(pts, { color: (c && c.color) || '#15803d', weight: 4, opacity: .75 }).addTo(mapLayer);
  if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.15), { maxZoom: 15 });
  setTimeout(() => map.invalidateSize(), 50);
}
$('#routeCrew').addEventListener('change', renderRoute);
$('#optimizeBtn').addEventListener('click', () => {
  if (!depot()) toast('Tip: set your home base in Setup for better routes');
  optimizeCrew(currentDate, $('#routeCrew').value); save(); renderRoute();
});
$('#navigateBtn').addEventListener('click', () => {
  const stops = routeJobs(currentDate, $('#routeCrew').value).filter((s) => s.status !== 'Done' && s.status !== 'Skipped' && hasLocNum(s));
  if (!stops.length) return toast('No remaining stops with a location');
  const url = mapsDirUrl([depot(), ...stops]);
  if (stops.length > 10) toast('Google Maps allows 10 stops — opening the next 10');
  window.open(url, '_blank');
});

// drag to reorder
let dragId = null;
$('#stopList').addEventListener('dragstart', (e) => {
  const li = e.target.closest('li[data-id]'); if (!li) return;
  dragId = li.dataset.id; li.classList.add('dragging');
});
$('#stopList').addEventListener('dragend', (e) => { e.target.classList && e.target.classList.remove('dragging'); });
$('#stopList').addEventListener('dragover', (e) => e.preventDefault());
$('#stopList').addEventListener('drop', (e) => {
  e.preventDefault();
  const li = e.target.closest('li[data-id]'); if (!li || !dragId || li.dataset.id === dragId) return;
  const ids = routeJobs(currentDate, $('#routeCrew').value).map((s) => s.id);
  const from = ids.indexOf(dragId), to = ids.indexOf(li.dataset.id);
  ids.splice(to, 0, ids.splice(from, 1)[0]);
  ids.forEach((id, i) => { byId(state.jobs, id).order = i; });
  dragId = null; save(); renderRoute();
});
$('#stopList').addEventListener('dblclick', (e) => {
  const li = e.target.closest('li[data-id]'); if (li) editJob(li.dataset.id);
});

// ---------- jobs tab ----------
function renderJobs() {
  $('#jobsDateLabel').textContent = fmtDate(currentDate);
  const st = $('#jobFilterStatus').value, cf = $('#jobFilterCrew').value;
  const jobs = jobsOn(currentDate).map(jobView)
    .filter((j) => (!st || j.status === st) && (!cf || (cf === '__none' ? !crew(j.crewId) : j.crewId === cf)))
    .sort((a, b) => (a.crewId || '').localeCompare(b.crewId || '') || (a.order ?? 1e9) - (b.order ?? 1e9));
  $('#jobsTable').innerHTML = jobs.length ? `<thead><tr><th>Customer</th><th>Service</th><th class="hide-sm">Window</th><th>Crew</th><th>Status</th><th class="hide-sm">Price</th></tr></thead><tbody>` +
    jobs.map((j) => {
      const c = crew(j.crewId);
      return `<tr class="clickable" data-id="${j.id}">
        <td><b>${esc(j.custName)}</b><div class="sub">${esc(j.address)}</div></td>
        <td>${esc(j.serviceName)}<div class="sub">${j.duration} min</div></td>
        <td class="hide-sm">${esc(j.windowStart || '')}${j.windowEnd ? '–' + esc(j.windowEnd) : ''}</td>
        <td>${c ? `<span class="dot" style="background:${c.color}"></span>${esc(c.name)}` : '<span class="sub">Unassigned</span>'}</td>
        <td><span class="badge ${j.status.replace(' ', '.')}" data-s="${j.status}">${j.status}</span></td>
        <td class="hide-sm">${money(j.price)}</td></tr>`;
    }).join('') + '</tbody>'
    : `<tr><td class="empty">No jobs on ${fmtDate(currentDate)}. Add one, or generate recurring jobs from Customers.</td></tr>`;
}
$('#jobFilterStatus').addEventListener('change', renderJobs);
$('#jobFilterCrew').addEventListener('change', renderJobs);
$('#jobsTable').addEventListener('click', (e) => { const tr = e.target.closest('tr[data-id]'); if (tr) editJob(tr.dataset.id); });
$('#addJobBtn').addEventListener('click', () => {
  if (!state.customers.length) { toast('Add a customer first'); return editCustomer(null, true); }
  editJob(null);
});
$('#exportBtn').addEventListener('click', () => {
  const rows = [['Date', 'Crew', 'Stop', 'Customer', 'Address', 'Phone', 'Service', 'Window start', 'Window end', 'Minutes', 'Price', 'Status', 'Notes', 'Completion note']];
  jobsOn(currentDate).map(jobView).sort((a, b) => (a.crewId || '').localeCompare(b.crewId || '') || (a.order ?? 0) - (b.order ?? 0))
    .forEach((j) => rows.push([j.date, crew(j.crewId)?.name || '', (j.order ?? 0) + 1, j.custName, j.address, j.phone, j.serviceName,
      j.windowStart, j.windowEnd, j.duration, j.price, j.status, j.notes, j.completionNote]));
  const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  download(`jobs-${currentDate}.csv`, csv, 'text/csv');
});
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------- customers tab ----------
function renderCustomers() {
  const q = $('#customerSearch').value.trim().toLowerCase();
  const list = state.customers.filter((c) => !q || [c.name, c.address, c.phone].join(' ').toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name));
  $('#customersTable').innerHTML = list.length ? `<thead><tr><th>Name</th><th>Address</th><th class="hide-sm">Phone</th><th>Recurring</th><th class="hide-sm">Map</th></tr></thead><tbody>` +
    list.map((c) => `<tr class="clickable" data-id="${c.id}">
      <td><b>${esc(c.name)}</b></td><td>${esc(c.address)}</td><td class="hide-sm">${esc(c.phone)}</td>
      <td>${c.frequency && c.frequency !== 'none' ? `${FREQUENCIES[c.frequency]}<div class="sub">${esc(service(c.serviceId)?.name || '')}</div>` : '<span class="sub">—</span>'}</td>
      <td class="hide-sm">${hasLoc(c) ? '✅' : '⚠️'}</td></tr>`).join('') + '</tbody>'
    : '<tr><td class="empty">No customers yet.</td></tr>';
}
$('#customerSearch').addEventListener('input', renderCustomers);
$('#customersTable').addEventListener('click', (e) => { const tr = e.target.closest('tr[data-id]'); if (tr) editCustomer(tr.dataset.id); });
$('#addCustomerBtn').addEventListener('click', () => editCustomer(null));

function isDue(c, date) {
  if (!c.frequency || c.frequency === 'none' || !c.startDate) return false;
  const d = parseDate(date), s = parseDate(c.startDate);
  const days = Math.round((d - s) / 86400000);
  if (days < 0) return false;
  if (c.frequency === 'weekly') return days % 7 === 0;
  if (c.frequency === 'biweekly') return days % 14 === 0;
  if (c.frequency === 'monthly') return d.getDate() === s.getDate();
  return false;
}
function generateRecurring(date) {
  let n = 0;
  for (const c of state.customers) {
    if (!isDue(c, date)) continue;
    if (state.jobs.some((j) => j.date === date && j.customerId === c.id)) continue;
    const s = service(c.serviceId) || state.services[0] || {};
    state.jobs.push({ id: uid(), date, customerId: c.id, serviceId: s.id, crewId: c.crewId || '', windowStart: c.windowStart || '',
      windowEnd: c.windowEnd || '', duration: s.duration ?? 30, price: c.price !== '' && c.price != null ? c.price : s.price ?? 0,
      status: 'Scheduled', notes: '', order: null });
    n++;
  }
  return n;
}
$('#genRecurringBtn').addEventListener('click', () => {
  const n = generateRecurring(currentDate);
  if (n) state.crews.forEach((c) => optimizeCrew(currentDate, c.id, true));
  save(); render(); toast(n ? `Added ${n} recurring job(s) for ${fmtDate(currentDate)}` : 'No recurring jobs due on this date');
});

// ---------- driver mode ----------
function renderDriver() {
  const crewId = $('#driverCrew').value;
  const { stops, byJob } = routeSchedule(currentDate, crewId);
  const remaining = stops.filter((s) => s.status === 'Scheduled' || s.status === 'En route');
  const next = remaining[0];
  const doneN = stops.filter((s) => s.status === 'Done').length;
  let html = `<div class="card"><div class="row gap"><b>${doneN} of ${stops.length} done</b>
    <div class="progress"><div style="width:${stops.length ? (doneN / stops.length) * 100 : 0}%"></div></div></div></div>`;
  if (!stops.length) html += `<div class="card empty">No stops today. Enjoy the break!</div>`;
  else if (!next) html += `<div class="card empty">🎉 All stops complete for ${fmtDate(currentDate)}!</div>`;
  else {
    const t = byJob[next.id];
    const eta = t ? Routing.minToTime(t.arrive) : '';
    const smsBody = encodeURIComponent(`Hi ${next.custName.split(' ')[0]}, this is ${state.business.name}. We're on our way for your ${next.serviceName.toLowerCase()} and should arrive in about 15–20 minutes.`);
    html += `<div class="card driver-next">
      <div class="label">${next.status === 'En route' ? 'On the way to' : 'Next stop'} · #${stops.indexOf(next) + 1}${eta ? ' · ETA ' + eta : ''}</div>
      <div class="cust">${esc(next.custName)}</div>
      <div class="addr">${esc(next.address)}</div>
      <div class="sub">${esc(next.serviceName)} · ${next.duration} min${next.windowEnd ? ' · must arrive by ' + esc(next.windowEnd) : ''}</div>
      ${next.custNotes || next.notes ? `<div class="notes-box">📝 ${esc([next.custNotes, next.notes].filter(Boolean).join(' — '))}</div>` : ''}
      <div class="driver-actions">
        <a class="btn big" href="${navToUrl(next)}" target="_blank" rel="noopener">🧭 Navigate</a>
        ${next.phone ? `<a class="btn big" href="tel:${digits(next.phone)}">📞 Call</a>` : '<span></span>'}
        ${next.phone ? `<a class="btn big full" href="sms:${digits(next.phone)}?&body=${smsBody}" data-act="enroute" data-id="${next.id}">💬 Text "On my way"</a>` : ''}
        ${next.status !== 'En route' ? `<button class="btn big full" data-act="enroute" data-id="${next.id}">🚚 Start driving</button>` : ''}
        <button class="btn big primary full" data-act="done" data-id="${next.id}">✅ Job complete</button>
        <button class="btn big danger full" data-act="skip" data-id="${next.id}">⏭️ Skip / can't access</button>
      </div></div>`;
    const later = remaining.slice(1);
    if (later.length) html += `<div class="card"><h2>Coming up</h2><ol class="stop-list">${later.map((s) => `
      <li class="stop"><div class="num">${stops.indexOf(s) + 1}</div><div class="body"><div class="title">${esc(s.custName)}</div>
      <div class="sub">${esc(s.address)} · ${esc(s.serviceName)}</div></div>
      <div class="eta">${byJob[s.id] ? Routing.minToTime(byJob[s.id].arrive) : ''}</div></li>`).join('')}</ol></div>`;
  }
  $('#driverView').innerHTML = html;
}
$('#driverCrew').addEventListener('change', renderDriver);
$('#driverView').addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const j = byId(state.jobs, b.dataset.id); if (!j) return;
  if (b.dataset.act === 'enroute') { j.status = 'En route'; save(); setTimeout(renderDriver, 300); return; }
  if (b.dataset.act === 'done') {
    openModal('Complete job', `<label class="span2">Completion note (optional)<textarea name="note" placeholder="e.g. Gate was locked, left invoice at door"></textarea></label>
      <label class="span2">Amount collected / billed<input name="price" type="number" step="0.01" value="${esc(j.price)}"></label>`, (fd) => {
      j.status = 'Done'; j.completionNote = fd.get('note'); j.price = fd.get('price'); j.completedAt = new Date().toISOString();
      save(); renderDriver(); toast('Nice work! ✅');
    }, { okText: 'Mark complete' });
  }
  if (b.dataset.act === 'skip') {
    openModal('Skip this stop', `<label class="span2">Reason<textarea name="note" required placeholder="e.g. Dog in yard, customer not home"></textarea></label>`, (fd) => {
      j.status = 'Skipped'; j.completionNote = fd.get('note'); save(); renderDriver(); toast('Stop skipped');
    }, { okText: 'Skip stop' });
  }
});

// ---------- settings ----------
function renderSettings() {
  const f = $('#bizForm'), b = state.business;
  for (const k of ['name', 'industry', 'depotAddress', 'depotLat', 'depotLng', 'startTime', 'avgSpeed']) f.elements[k].value = b[k] ?? '';
  f.elements.returnToDepot.checked = !!b.returnToDepot;
  $('#crewList').innerHTML = state.crews.length ? state.crews.map((c) => `<div class="crew-row">
    <div class="name"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</div>
    <div class="sub">${esc(c.phone || '')}</div><span class="spacer"></span>
    <button class="btn small" data-edit-crew="${c.id}">Edit</button></div>`).join('') : '<div class="empty">No crews yet.</div>';
  $('#serviceList').innerHTML = state.services.map((s) => `<div class="crew-row">
    <div class="name">${esc(s.name)}</div><div class="sub">${s.duration} min · ${money(s.price)}</div><span class="spacer"></span>
    <button class="btn small" data-edit-service="${s.id}">Edit</button></div>`).join('') || '<div class="empty">No services yet.</div>';
}
$('#bizForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, prevIndustry = state.business.industry;
  Object.assign(state.business, {
    name: f.elements.name.value.trim(), industry: f.elements.industry.value, depotAddress: f.elements.depotAddress.value.trim(),
    depotLat: f.elements.depotLat.value, depotLng: f.elements.depotLng.value, startTime: f.elements.startTime.value || '08:00',
    avgSpeed: +f.elements.avgSpeed.value || 28, returnToDepot: f.elements.returnToDepot.checked,
  });
  if (prevIndustry !== state.business.industry && confirm(`Load the standard ${state.business.industry} services list? (Existing services are kept.)`)) {
    const have = new Set(state.services.map((s) => s.name));
    for (const [name, duration, price] of INDUSTRY_SERVICES[state.business.industry] || []) if (!have.has(name)) state.services.push({ id: uid(), name, duration, price });
  }
  save(); render(); toast('Saved');
});
$('#geoDepotBtn').addEventListener('click', async () => {
  const f = $('#bizForm'), addr = f.elements.depotAddress.value.trim();
  if (!addr) return toast('Type the address first');
  try { const p = await geocode(addr); f.elements.depotLat.value = p.lat; f.elements.depotLng.value = p.lng; toast('Found it — press Save'); }
  catch (err) { toast(err.message); }
});
$('#addCrewBtn').addEventListener('click', () => editCrew(null));
$('#crewList').addEventListener('click', (e) => { const b = e.target.closest('[data-edit-crew]'); if (b) editCrew(b.dataset.editCrew); });
$('#addServiceBtn').addEventListener('click', () => editService(null));
$('#serviceList').addEventListener('click', (e) => { const b = e.target.closest('[data-edit-service]'); if (b) editService(b.dataset.editService); });

$('#backupBtn').addEventListener('click', () => download(`routeready-backup-${todayStr()}.json`, JSON.stringify(state, null, 2), 'application/json'));
$('#restoreInput').addEventListener('change', async (e) => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data.business || !Array.isArray(data.jobs)) throw new Error();
    if (!confirm('Replace all current data with this backup?')) return;
    state = data; save(); render(); toast('Backup restored');
  } catch { toast('That file is not a RouteReady backup'); }
  e.target.value = '';
});
$('#sampleBtn').addEventListener('click', () => {
  if ((state.customers.length || state.jobs.length) && !confirm('Replace current data with sample data?')) return;
  state = sampleData(state.business.industry); save(); currentDate = todayStr(); $('#dateInput').value = currentDate;
  render(); toast('Sample data loaded');
});
$('#resetBtn').addEventListener('click', () => {
  if (!confirm('Erase ALL customers, jobs, crews and settings on this device?')) return;
  state = defaultState(); save(); render(); toast('Everything erased');
});

// ---------- modal & editors ----------
let modalHandler = null, modalDeleteHandler = null;
function openModal(title, bodyHtml, onOk, { okText = 'Save', onDelete = null } = {}) {
  $('#modalTitle').textContent = title;
  $('#modalBody').innerHTML = bodyHtml;
  $('#modalOk').textContent = okText;
  $('#modalDelete').hidden = !onDelete;
  modalHandler = onOk; modalDeleteHandler = onDelete;
  $('#modal').showModal();
}
$('#modalForm').addEventListener('submit', async (e) => {
  if (e.submitter && e.submitter.value === 'cancel') return;
  e.preventDefault();
  const r = modalHandler && await modalHandler(new FormData(e.target), e.target);
  if (r !== false) $('#modal').close();
});
$('#modalDelete').addEventListener('click', () => {
  if (modalDeleteHandler && confirm('Delete this? This cannot be undone.')) { modalDeleteHandler(); $('#modal').close(); }
});
const opts = (arr, sel, label = (x) => x.name) => arr.map((x) => `<option value="${x.id}" ${x.id === sel ? 'selected' : ''}>${esc(label(x))}</option>`).join('');

function editJob(id) {
  const j = id ? byId(state.jobs, id) : { date: currentDate, customerId: state.customers[0]?.id, serviceId: state.services[0]?.id, crewId: state.crews[0]?.id || '', windowStart: '', windowEnd: '', duration: state.services[0]?.duration ?? 30, price: state.services[0]?.price ?? 0, status: 'Scheduled', notes: '' };
  openModal(id ? 'Edit job' : 'New job', `
    <label class="span2">Customer<select name="customerId">${opts(state.customers.slice().sort((a, b) => a.name.localeCompare(b.name)), j.customerId, (c) => `${c.name} — ${c.address}`)}</select></label>
    <label>Service<select name="serviceId" id="jobService">${opts(state.services, j.serviceId, (s) => `${s.name} (${s.duration} min)`)}</select></label>
    <label>Date<input type="date" name="date" value="${esc(j.date)}" required></label>
    <label>Crew / driver<select name="crewId"><option value="">Unassigned</option>${opts(state.crews, j.crewId)}</select></label>
    <label>Status<select name="status">${STATUSES.map((s) => `<option ${s === j.status ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
    <label>Arrive after<input type="time" name="windowStart" value="${esc(j.windowStart)}"></label>
    <label>Arrive before<input type="time" name="windowEnd" value="${esc(j.windowEnd)}"></label>
    <label>Minutes on site<input type="number" name="duration" min="0" value="${esc(j.duration)}" id="jobDuration"></label>
    <label>Price ($)<input type="number" name="price" step="0.01" min="0" value="${esc(j.price)}" id="jobPrice"></label>
    <label class="span2">Job notes<textarea name="notes">${esc(j.notes)}</textarea></label>
    ${j.completionNote ? `<div class="span2 notes-box">Crew note: ${esc(j.completionNote)}</div>` : ''}`,
  (fd) => {
    const prevCrew = j.crewId, prevDate = j.date;
    Object.assign(j, Object.fromEntries(fd));
    j.duration = +j.duration || 0;
    if (!id) { j.id = uid(); j.order = null; state.jobs.push(j); }
    if (!id || prevCrew !== j.crewId || prevDate !== j.date) { j.order = null; if (j.crewId) optimizeCrew(j.date, j.crewId, true); }
    save(); render(); toast(id ? 'Job updated' : 'Job added');
  }, { onDelete: id ? () => { state.jobs = state.jobs.filter((x) => x.id !== id); save(); render(); } : null });
  $('#jobService').addEventListener('change', (e) => {
    const s = service(e.target.value); if (!s) return;
    $('#jobDuration').value = s.duration; $('#jobPrice').value = s.price;
  });
}

function editCustomer(id, thenJob) {
  const c = id ? customer(id) : { name: '', phone: '', email: '', address: '', lat: '', lng: '', notes: '', frequency: 'none', serviceId: state.services[0]?.id, crewId: state.crews[0]?.id || '', startDate: currentDate, windowStart: '', windowEnd: '', price: '' };
  openModal(id ? 'Edit customer' : 'New customer', `
    <label>Name<input name="name" required value="${esc(c.name)}"></label>
    <label>Phone<input name="phone" type="tel" value="${esc(c.phone)}"></label>
    <label class="span2">Service address
      <div class="row gap"><input name="address" id="custAddr" required value="${esc(c.address)}" placeholder="Street, City, State ZIP">
      <button type="button" class="btn" id="custGeo">📍 Locate</button></div></label>
    <label>Latitude<input name="lat" id="custLat" type="number" step="any" value="${esc(c.lat)}"></label>
    <label>Longitude<input name="lng" id="custLng" type="number" step="any" value="${esc(c.lng)}"></label>
    <label class="span2">Gate codes, pets, access notes<textarea name="notes">${esc(c.notes)}</textarea></label>
    <label>Repeat service<select name="frequency">${Object.entries(FREQUENCIES).map(([k, v]) => `<option value="${k}" ${k === c.frequency ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label>Starting on<input type="date" name="startDate" value="${esc(c.startDate || currentDate)}"></label>
    <label>Default service<select name="serviceId">${opts(state.services, c.serviceId)}</select></label>
    <label>Default crew<select name="crewId"><option value="">Unassigned</option>${opts(state.crews, c.crewId)}</select></label>
    <label>Arrive after<input type="time" name="windowStart" value="${esc(c.windowStart)}"></label>
    <label>Arrive before<input type="time" name="windowEnd" value="${esc(c.windowEnd)}"></label>
    <label>Custom price (blank = service price)<input type="number" step="0.01" name="price" value="${esc(c.price)}"></label>`,
  async (fd, form) => {
    const data = Object.fromEntries(fd);
    if (!data.lat || !data.lng) {
      try { const p = await geocode(data.address); data.lat = p.lat; data.lng = p.lng; }
      catch { toast('Saved — but we could not find that address on the map. Add latitude/longitude by hand.'); }
    }
    Object.assign(c, data);
    if (!id) { c.id = uid(); state.customers.push(c); }
    save(); render();
    if (!id) toast('Customer added');
    if (thenJob) setTimeout(() => editJob(null), 50);
  }, { onDelete: id ? () => {
    state.customers = state.customers.filter((x) => x.id !== id);
    state.jobs = state.jobs.filter((j) => j.customerId !== id || j.status === 'Done');
    save(); render();
  } : null });
  $('#custGeo').addEventListener('click', async () => {
    try { const p = await geocode($('#custAddr').value); $('#custLat').value = p.lat; $('#custLng').value = p.lng; toast('Location found'); }
    catch (err) { toast(err.message); }
  });
  $('#custAddr').addEventListener('input', () => { $('#custLat').value = ''; $('#custLng').value = ''; });
}

function editCrew(id) {
  const c = id ? crew(id) : { name: '', phone: '', color: COLORS[state.crews.length % COLORS.length] };
  openModal(id ? 'Edit crew / driver' : 'New crew / driver', `
    <label>Name<input name="name" required value="${esc(c.name)}" placeholder="e.g. Truck 2 — Marcus"></label>
    <label>Phone<input name="phone" type="tel" value="${esc(c.phone)}"></label>
    <label>Map color<input name="color" type="color" value="${esc(c.color)}"></label>`,
  (fd) => {
    Object.assign(c, Object.fromEntries(fd));
    if (!id) { c.id = uid(); state.crews.push(c); }
    save(); render();
  }, { onDelete: id ? () => {
    state.crews = state.crews.filter((x) => x.id !== id);
    state.jobs.forEach((j) => { if (j.crewId === id) { j.crewId = ''; j.order = null; } });
    save(); render();
  } : null });
}

function editService(id) {
  const s = id ? service(id) : { name: '', duration: 30, price: 0 };
  openModal(id ? 'Edit service' : 'New service', `
    <label class="span2">Service name<input name="name" required value="${esc(s.name)}"></label>
    <label>Minutes on site<input name="duration" type="number" min="0" value="${esc(s.duration)}"></label>
    <label>Price ($)<input name="price" type="number" step="0.01" min="0" value="${esc(s.price)}"></label>`,
  (fd) => {
    Object.assign(s, Object.fromEntries(fd)); s.duration = +s.duration || 0;
    if (!id) { s.id = uid(); state.services.push(s); }
    save(); render();
  }, { onDelete: id ? () => { state.services = state.services.filter((x) => x.id !== id); save(); render(); } : null });
}

// ---------- sample data ----------
function sampleData(industry) {
  industry = INDUSTRY_SERVICES[industry] ? industry : 'Landscaping';
  const s = defaultState();
  const names = { 'Landscaping': 'GreenEdge Lawn & Landscape', 'Pest Control': 'ShieldLine Pest Control', 'Delivery': 'QuickDrop Local Delivery' };
  Object.assign(s.business, { name: names[industry] || 'My Service Co.', industry, depotAddress: 'Home base (sample)', depotLat: 33.7756, depotLng: -84.3963, startTime: '07:30' });
  s.crews = [
    { id: uid(), name: industry === 'Delivery' ? 'Van 1 — Jordan' : 'Crew A — Jordan', phone: '', color: COLORS[0] },
    { id: uid(), name: industry === 'Delivery' ? 'Van 2 — Sam' : 'Crew B — Sam', phone: '', color: COLORS[1] },
  ];
  s.services = INDUSTRY_SERVICES[industry].map(([name, duration, price]) => ({ id: uid(), name, duration, price }));
  const first = ['Alvarez', 'Brooks', 'Chen', 'Davis', 'Evans', 'Foster', 'Garcia', 'Harris', 'Ingram', 'Johnson', 'Kim', 'Lopez', 'Moore', 'Nguyen', 'Owens', 'Patel'];
  const streets = ['Oak St', 'Maple Ave', 'Peachtree Rd', 'Pine Ln', 'Cedar Dr', 'Elm Ct', 'Magnolia Way', 'Willow Rd'];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const today = todayStr();
  first.forEach((last, i) => {
    const svc = i % 5 === 0 ? s.services[(i / 5) % s.services.length] : s.services[0];
    const crewId = s.crews[i % 2].id;
    const c = {
      id: uid(), name: `${['Maria', 'James', 'Linda', 'Robert', 'Aisha', 'David', 'Grace', 'Tony'][i % 8]} ${last}`,
      phone: `555-01${String(10 + i).padStart(2, '0')}`, address: `${100 + Math.floor(rnd() * 900)} ${streets[i % streets.length]} (sample)`,
      lat: +(33.7756 + (rnd() - 0.5) * 0.16).toFixed(5), lng: +(-84.3963 + (rnd() - 0.5) * 0.2).toFixed(5),
      notes: i % 5 === 0 ? 'Gate code 4512. Friendly dog in backyard.' : '', frequency: industry === 'Delivery' ? 'none' : ['weekly', 'biweekly', 'monthly'][i % 3],
      serviceId: svc.id, crewId, startDate: today, windowStart: i % 6 === 0 ? '13:00' : '', windowEnd: i % 7 === 3 ? '11:00' : '', price: '',
    };
    s.customers.push(c);
    s.jobs.push({ id: uid(), date: today, customerId: c.id, serviceId: svc.id, crewId, windowStart: c.windowStart, windowEnd: c.windowEnd,
      duration: svc.duration, price: svc.price, status: 'Scheduled', notes: '', order: i });
  });
  // Pass through optimizer
  const prev = state; state = s;
  s.crews.forEach((c) => optimizeCrew(today, c.id, true));
  state = prev;
  return s;
}

// ---------- boot ----------
if (!state.customers.length && !state.jobs.length && !localStorage.getItem(STORE_KEY)) {
  state = sampleData('Landscaping'); save();
  setTimeout(() => toast('Loaded sample data — replace it in Setup'), 400);
}
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
