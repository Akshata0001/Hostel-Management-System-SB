const API = '/api/v1/hostel-students';
let TOTAL = 0, deleteId = null;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const modal = id => bootstrap.Modal.getOrCreateInstance($(id));
const alertBox = (id, msg) => { $(id).innerHTML = msg ? `<div class="alert alert-danger py-2">${esc(msg)}</div>` : ''; };

// each screen has its own address
const PATHS = {home: '/dashboard', addSec: '/add-student', viewSec: '/students', reportSec: '/reports'};
function show(id, push = true) {
  ['home', 'addSec', 'viewSec', 'reportSec'].forEach(s => $(s).classList.add('d-none'));
  $(id).classList.remove('d-none');
  if (push && location.pathname !== PATHS[id]) history.pushState({}, '', PATHS[id]);
}
function route() {                       // open the screen that matches the address
  const path = location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/add-student') openAdd(false);
  else if (path === '/students') { show('viewSec', false); loadAll(); }
  else if (path === '/reports') show('reportSec', false);
  else {
    show('home', false);
    if (path === '/' || path === '/index.html') history.replaceState({}, '', '/dashboard');
  }
}
window.addEventListener('popstate', route);

// fetch wrapper: handles 204 No Content and JSON error messages
async function api(url, opts) {
  let res;
  try { res = await fetch(url, opts); }
  catch (e) { throw new Error('Cannot reach the server. Is the application running?'); }
  if (!res.ok) {
    let m = 'Server error (HTTP ' + res.status + '). Check the console log and MySQL connection.';
    try { m = (await res.json()).message || m; } catch (e) {}
    throw new Error(m);
  }
  return res.status === 204 ? null : res.json();
}
const jsonOpts = (method, body) => ({method, headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});

/* ---------- init ---------- */
async function init() {
  try { TOTAL = Number((await api(API + '/total-fees')).totalFees); } catch (e) {}
}

/* pending = total - paid (live preview; the server recalculates on save) */
function calc(p) {
  const paid = $(p + '_paid').value === '' ? 0 : Number($(p + '_paid').value);
  $(p + '_pend').value = money(Math.max(TOTAL - paid, 0));
}

/* ---------- table ---------- */
function table(list, actions) {
  if (!list.length) return '<div class="text-muted mt-3">No records found.</div>';
  let h = `<div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr>
    <th>ID</th><th>Name</th><th>Room</th><th>Admission</th><th>Total</th><th>Paid</th><th>Pending</th>${actions ? '<th>Actions</th>' : ''}</tr></thead><tbody>`;
  list.forEach(s => {
    const pend = Number(s.pendingFees);
    h += `<tr><td><span class="id-badge">#${s.studentId}</span></td>
      <td><div class="d-flex align-items-center gap-2"><span class="avatar">${esc((s.studentName.trim()[0] || '?').toUpperCase())}</span>${esc(s.studentName)}</div></td>
      <td><span class="room-chip"><i class="bi bi-door-open"></i> ${esc(s.roomNumber)}</span></td>
      <td>${s.admissionDate}</td><td>${money(s.totalFees)}</td><td>${money(s.feesPaid)}</td>
      <td><span class="badge rounded-pill ${pend > 0 ? 'text-bg-danger' : 'text-bg-success'}">${pend > 0 ? money(pend) : 'Cleared'}</span></td>`;
    if (actions) h += `<td class="text-nowrap"><button class="btn btn-sm btn-outline-primary" onclick="editStudent(${s.studentId})"><i class="bi bi-pencil-square"></i></button>
      <button class="btn btn-sm btn-outline-danger" onclick="confirmDelete(${s.studentId})"><i class="bi bi-trash"></i></button></td>`;
    h += '</tr>';
  });
  return h + '</tbody></table></div>';
}
const result = l => `<div class="count">${l.length} student(s) found</div>` + table(l, false);

/* ---------- ADD ---------- */
function openAdd(push = true) {
  show('addSec', push);
  if (!$('a_date').value) $('a_date').value = new Date().toISOString().slice(0, 10);
  $('a_total').value = money(TOTAL);
  $('a_paid').max = TOTAL;
  calc('a'); alertBox('a_alert', '');
  loadNextId();
}

// primary key that the database will give to the next student
async function loadNextId() {
  try { $('a_id').value = '#' + (await api(API + '/next-id')).nextId; }
  catch (e) { $('a_id').value = 'Auto generated'; }
}
$('addForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target; f.classList.add('was-validated');
  if (!f.checkValidity()) return;
  alertBox('a_alert', '');
  try {
    const saved = await api(API, jsonOpts('POST', {
      studentName: $('a_name').value, roomNumber: $('a_room').value,
      admissionDate: $('a_date').value, feesPaid: Number($('a_paid').value)}));
    f.reset(); f.classList.remove('was-validated');
    $('a_date').value = new Date().toISOString().slice(0, 10);
    calc('a'); loadNextId();
    $('a_alert').innerHTML = `<div class="alert alert-success py-2">✅ Student saved &mdash; generated Student ID: <b>#${saved.studentId}</b></div>`;
    $('saved_id').textContent = '#' + saved.studentId;
    $('saved_pend').textContent = money(saved.pendingFees);
    modal('savedModal').show();
  } catch (err) { alertBox('a_alert', err.message); }
});

/* ---------- VIEW ---------- */
async function loadAll() {
  try { $('v_table').innerHTML = table(await api(API), true); }
  catch (e) { $('v_table').innerHTML = `<div class="alert alert-danger">${esc(e.message)}</div>`; }
}

/* ---------- DELETE (confirmation popup) ---------- */
function confirmDelete(id) { deleteId = id; $('del_id').textContent = '#' + id; modal('deleteModal').show(); }
async function doDelete() {
  try { await api(API + '/' + deleteId, {method: 'DELETE'}); modal('deleteModal').hide(); loadAll(); }
  catch (e) { alert(e.message); }
}

/* ---------- EDIT (ID locked) ---------- */
async function editStudent(id) {
  try {
    const s = await api(API + '/' + id);
    $('editForm').classList.remove('was-validated'); alertBox('e_alert', '');
    $('e_id').value = '#' + s.studentId; $('editForm').dataset.id = s.studentId;
    $('e_name').value = s.studentName; $('e_room').value = s.roomNumber; $('e_date').value = s.admissionDate;
    $('e_total').value = money(TOTAL); $('e_paid').value = s.feesPaid; $('e_paid').max = TOTAL;
    calc('e'); modal('editModal').show();
  } catch (e) { alert(e.message); }
}
$('editForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target; f.classList.add('was-validated');
  if (!f.checkValidity()) return;
  try {
    await api(API + '/' + f.dataset.id, jsonOpts('PUT', {
      studentName: $('e_name').value, roomNumber: $('e_room').value,
      admissionDate: $('e_date').value, feesPaid: Number($('e_paid').value)}));
    modal('editModal').hide(); loadAll();
  } catch (err) { alertBox('e_alert', err.message); }
});

/* ---------- REPORTS: Show opens a separate results page ---------- */
function goReport(formId, path, buildParams) {
  $(formId).addEventListener('submit', e => {
    e.preventDefault();
    location.href = path + '?' + buildParams();
  });
}
goReport('r1_form', '/reports/pending-fees', () => new URLSearchParams({amount: $('r1_amt').value}));
goReport('r2_form', '/reports/room', () => new URLSearchParams({roomNo: $('r2_room').value.trim()}));
goReport('r3_form', '/reports/admissions', () => new URLSearchParams({start: $('r3_s').value, end: $('r3_e').value}));

init().then(route);
