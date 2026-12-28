// Connects the app to the server. Replaces the browser-only login and saving.
let token = localStorage.getItem('enviryx_token');
let snapshot = new Map(), queue = Promise.resolve();

async function api(path, method = 'GET', body) {
  const r = await fetch('/api/' + path, { method, body: body && JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token } });
  const data = await r.json().catch(() => ({ error: 'Server not reachable.' }));
  if (!r.ok) throw new Error(data.error);
  return data;
}
const send = job => (queue = queue.then(job).catch(e => showToast('❌ ' + e.message)));
const redraw = () => {
  if (!session) return;
  if (session.role === 'admin') renderAdmin();
  else if (session.role === 'authority') renderAuthDash();
  else { renderUserComplaints(); updateUserStats(); }
};
const pull = () => send(async () => {
  if (!token || !session) return;
  const d = await api('data');
  complaints = d.complaints; blocked = d.blocked; siteNotice = d.notice; accounts = d.accounts;
  snapshot = new Map(complaints.map(c => [c.id, JSON.stringify(c)]));
  redraw(); renderNotice();
});

saveComplaints = () => {
  const now = [...complaints];
  // Grab the photos now: the form is cleared right after this call.
  const photos = new Map(now.filter(c => !snapshot.has(c.id) && c.images).map(c => [c, attachedImages.slice(-c.images)]));
  if ([...photos.keys()].some(c => c.voiceComplaint)) setTimeout(() => { attachedImages = []; renderPreviews(); });
  send(async () => {
    for (const c of now) {
      const old = snapshot.get(c.id);
      if (!old) {
        c.id = (await api('complaints', 'POST', c)).id;
        snapshot.set(c.id, JSON.stringify(c));
        for (const p of photos.get(c) || []) if (p.url) {
          const data = await shrink(p.url);
          if (data) await api('complaints/' + c.id + '/photos', 'POST', { data });
        }
      }
      else if (old !== JSON.stringify(c)) await api('complaints/' + c.id, 'PUT', c);
      snapshot.set(c.id, JSON.stringify(c));
    }
    for (const id of [...snapshot.keys()]) if (!now.some(c => c.id === id)) { await api('complaints/' + id, 'DELETE'); snapshot.delete(id); }
    redraw();
  });
};
saveAccounts = () => {};
const localSave = saveJSON;
saveJSON = (key, value) => {
  const name = { enviryx_notice: 'notice', enviryx_blocked: 'blocked' }[key];
  if (name) send(() => api('settings/' + name, 'PUT', { value }));
  else localSave(key, value);
};

async function enter(path, body) {
  try {
    const d = await api(path, 'POST', body);
    token = d.token; localStorage.setItem('enviryx_token', token);
    complaints = []; snapshot = new Map();
    currentUser = d.user.role; if (d.user.dept) currentDept = d.user.dept;
    if (d.user.role === 'admin') { session = d.user; localSave('enviryx_session', session); goTo('admin-dash'); }
    else startSession(d.user.email, d.user, d.user.role);
    pull();
  } catch (e) { showToast('❌ ' + e.message); }
}
const val = id => (document.getElementById(id)?.value || '').trim();
doLogin = () => { const p = currentUser === 'citizen' ? 'cit' : 'auth';
  enter('login', { email: val(p + '-login-email'), password: val(p + '-login-pass'), role: currentUser }); };
doSignup = role => { const p = role === 'citizen' ? 'cit' : 'auth';
  enter('signup', { role, name: val(p + '-su-name'), email: val(p + '-su-email'), password: val(p + '-su-pass'),
    dept: role === 'authority' ? val('su-dept') : null, empId: val('auth-su-empid') }); };
adminLogin = () => enter('login', { email: val('adm-email'), password: val('adm-pass'), role: 'admin' });
const localLogout = doLogout;
doLogout = () => { send(() => api('logout', 'POST')).then(() => { token = null; localStorage.removeItem('enviryx_token'); complaints = []; }); localLogout(); };

complaints = []; accounts = {};
if (session && token) pull(); else session = null;
setInterval(pull, 10000);

// Resize to at most 1280px and convert to JPEG. Returns null for files that are not images.
const shrink = url => new Promise(done => {
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 1280 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement('canvas'), { width: img.width * k, height: img.height * k });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    done(c.toDataURL('image/jpeg', 0.8));
  };
  img.onerror = () => done(null);
  img.src = url;
});

async function viewPhotos(id) {
  try {
    const list = await api('complaints/' + id + '/photos');
    openFx(list.length ? list.map(d => `<img src="${d}" alt="Evidence photo" style="max-width:100%;margin-bottom:10px;border-radius:8px">`).join('') : '<p>No saved photos for this complaint.</p>');
  } catch (e) { showToast('❌ ' + e.message); }
}
const photoButton = id => `<button class="act-btn" onclick="viewPhotos(${Number(id)})">📷 View photos</button>`;

const baseCard = authCard;
authCard = c => c.images ? baseCard(c).replace('<div class="card-location">', photoButton(c.id) + '<div class="card-location">') : baseCard(c);

const baseUserList = renderUserComplaints;
renderUserComplaints = () => {
  baseUserList();
  const filter = document.getElementById('cit-filter')?.value || 'all';
  const shown = complaints.filter(c => filter === 'all' || c.status === filter);
  document.querySelectorAll('#user-complaints .complaint-item').forEach((el, i) => {
    if (shown[i]?.images) el.querySelector('.complaint-info').insertAdjacentHTML('beforeend', photoButton(shown[i].id));
  });
};

const baseRows = adRows;
adRows = () => {
  baseRows();
  document.querySelectorAll('#ad-rows button[onclick^="openAdEdit"]').forEach(b => {
    const id = Number(b.getAttribute('onclick').match(/\d+/)[0]);
    if (complaints.find(c => c.id === id)?.images) b.insertAdjacentHTML('beforebegin', photoButton(id) + ' ');
  });
};
