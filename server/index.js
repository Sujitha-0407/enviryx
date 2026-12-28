import express from 'express';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const here = fileURLToPath(new URL('.', import.meta.url));
const { PORT = 3001, ADMIN_PASSWORD = 'admin123', OFFICER_CODE = 'OFFICER123' } = process.env;
const db = new DatabaseSync(join(here, 'enviryx.db'));
db.exec(`CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY, name TEXT, role TEXT, dept TEXT, empId TEXT, salt TEXT, hash TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, email TEXT, expires INTEGER);
CREATE TABLE IF NOT EXISTS complaints(id INTEGER PRIMARY KEY AUTOINCREMENT, owner TEXT, dept TEXT, data TEXT);
CREATE TABLE IF NOT EXISTS photos(id INTEGER PRIMARY KEY AUTOINCREMENT, complaint INTEGER, data TEXT);
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT);`);

const q = (sql, ...a) => db.prepare(sql).all(...a);
const one = (sql, ...a) => db.prepare(sql).get(...a);
const run = (sql, ...a) => db.prepare(sql).run(...a);
const hashOf = (p, salt) => scryptSync(p, salt, 32).toString('hex');
// The frontend builds HTML from these strings, so strip markup characters.
const clean = v => typeof v === 'string' ? v.replace(/[<>"`]/g, '') : Array.isArray(v) ? v.map(clean)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [clean(k), clean(x)])) : v;
const get = k => JSON.parse(one('SELECT value FROM settings WHERE key=?', k)?.value ?? 'null');
const set = (k, v) => run('INSERT OR REPLACE INTO settings VALUES(?,?)', k, JSON.stringify(v));

function addUser(email, password, name, role, dept = null, empId = null) {
  const salt = randomBytes(16).toString('hex');
  run('INSERT OR REPLACE INTO users VALUES(?,?,?,?,?,?,?)', email, name, role, dept, empId, salt, hashOf(password, salt));
}
addUser('admin@enviryx.gov', ADMIN_PASSWORD, 'Administrator', 'admin');

function startSession(res, u) {
  const token = randomBytes(24).toString('hex');
  run('INSERT INTO sessions VALUES(?,?,?)', token, u.email, Date.now() + 7 * 864e5);
  res.json({ token, user: { email: u.email, name: u.name, role: u.role, dept: u.dept } });
}

const app = express();
app.use(express.json({ limit: '3mb' }));
const fail = (res, code, error) => res.status(code).json({ error });

app.post('/api/signup', (req, res) => {
  const { name, email, password, role, dept, empId } = req.body;
  if (![name, email, password].every(x => typeof x === 'string' && x.trim())) return fail(res, 400, 'Fill in every field.');
  if (password.length < 6) return fail(res, 400, 'Password needs at least 6 characters.');
  if (!['citizen', 'authority'].includes(role)) return fail(res, 400, 'Invalid role.');
  if (role === 'authority' && empId !== OFFICER_CODE) return fail(res, 403, 'Enter the officer code in Employee ID.');
  const mail = clean(email.trim().toLowerCase());
  if (one('SELECT 1 FROM users WHERE email=?', mail)) return fail(res, 409, 'That email is already registered.');
  addUser(mail, password, clean(name), role, clean(dept ?? null), null);
  startSession(res, one('SELECT * FROM users WHERE email=?', mail));
});

app.post('/api/login', (req, res) => {
  const { email, password, role } = req.body;
  const u = one('SELECT * FROM users WHERE email=?', String(email).toLowerCase());
  if (!u || u.role !== role || !timingSafeEqual(Buffer.from(u.hash), Buffer.from(hashOf(String(password), u.salt))))
    return fail(res, 401, 'Wrong email or password.');
  startSession(res, u);
});

app.use('/api', (req, res, next) => {
  req.token = (req.headers.authorization || '').replace('Bearer ', '');
  req.user = one('SELECT u.* FROM users u JOIN sessions s ON s.email=u.email WHERE s.token=? AND s.expires>?', req.token, Date.now());
  req.user ? next() : fail(res, 401, 'Please log in again.');
});

app.post('/api/logout', (req, res) => { run('DELETE FROM sessions WHERE token=?', req.token); res.json({}); });

app.get('/api/data', (req, res) => {
  const { email, role, dept } = req.user;
  const rows = role === 'admin' ? q('SELECT * FROM complaints ORDER BY id DESC')
    : role === 'authority' ? q('SELECT * FROM complaints WHERE dept=? ORDER BY id DESC', dept)
    : q('SELECT * FROM complaints WHERE owner=? ORDER BY id DESC', email);
  res.json({
    complaints: rows.map(r => ({ ...JSON.parse(r.data), id: r.id })),
    notice: get('notice'),
    blocked: role === 'admin' ? get('blocked') || [] : (get('blocked') || []).filter(e => e === email),
    accounts: role === 'admin' ? Object.fromEntries(q("SELECT email,name,role,dept,empId FROM users WHERE role!='admin'").map(u => [u.email, u])) : {},
  });
});

app.post('/api/complaints', (req, res) => {
  const { email, role } = req.user;
  if (role === 'authority') return fail(res, 403, 'Officers cannot file complaints.');
  if ((get('blocked') || []).includes(email)) return fail(res, 403, 'Your account is blocked.');
  const c = { ...clean(req.body), by: email, status: 'pending' };
  const r = run('INSERT INTO complaints(owner,dept,data) VALUES(?,?,?)', email, String(c.dept), JSON.stringify(c));
  res.json({ id: Number(r.lastInsertRowid) });
});

app.put('/api/complaints/:id', (req, res) => {
  const row = one('SELECT * FROM complaints WHERE id=?', Number(req.params.id));
  const { role, dept } = req.user;
  if (!row) return fail(res, 404, 'Complaint not found.');
  if (!(role === 'admin' || (role === 'authority' && row.dept === dept))) return fail(res, 403, 'Not allowed.');
  const c = { ...JSON.parse(row.data), ...clean(req.body) };
  run('UPDATE complaints SET dept=?, data=? WHERE id=?', String(c.dept), JSON.stringify(c), row.id);
  res.json({});
});

// Photos: the citizen who filed adds them; that citizen, the department and the admin can view them.
const access = (req, res, next) => {
  const row = one('SELECT * FROM complaints WHERE id=?', Number(req.params.id));
  const { email, role, dept } = req.user;
  if (!row) return fail(res, 404, 'Complaint not found.');
  if (!(role === 'admin' || row.owner === email || (role === 'authority' && row.dept === dept))) return fail(res, 403, 'Not allowed.');
  req.row = row; next();
};
app.post('/api/complaints/:id/photos', access, (req, res) => {
  const { data } = req.body;
  if (req.row.owner !== req.user.email) return fail(res, 403, 'Only the person who filed can add photos.');
  if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data)) return fail(res, 400, 'Invalid photo.');
  if (one('SELECT COUNT(*) n FROM photos WHERE complaint=?', req.row.id).n >= 6) return fail(res, 400, 'Six photos at most.');
  run('INSERT INTO photos(complaint,data) VALUES(?,?)', req.row.id, data);
  res.json({});
});
app.get('/api/complaints/:id/photos', access, (req, res) => res.json(q('SELECT data FROM photos WHERE complaint=?', req.row.id).map(p => p.data)));

const adminOnly = (req, res, next) => req.user.role === 'admin' ? next() : fail(res, 403, 'Admin only.');
app.delete('/api/complaints/:id', adminOnly, (req, res) => { run('DELETE FROM photos WHERE complaint=?', Number(req.params.id)); run('DELETE FROM complaints WHERE id=?', Number(req.params.id)); res.json({}); });
app.put('/api/settings/:key', adminOnly, (req, res) => {
  if (!['notice', 'blocked'].includes(req.params.key)) return fail(res, 404, 'Unknown setting.');
  set(req.params.key, clean(req.body.value)); res.json({});
});

app.use(express.static(join(here, '../dist')));
app.listen(PORT, () => console.log(`ENVIRYX running at http://localhost:${PORT}`));
