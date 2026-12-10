// Progress lives in this browser. Optional sync writes it to a secret gist on the learner's own GitHub account,
// and reads teammates' gists, so each person sees everyone's progress. Nothing about a learner is stored in the site's repository.
import { dayKey } from './ui.js';

const K = { me: 'cs.progress.v1', team: 'cs.team.v1', sync: 'cs.sync.v1', theme: 'cs.theme' };
const API = (typeof localStorage !== 'undefined' && localStorage.getItem('cs.api')) || 'https://api.github.com';
const FILE = 'credit-school-progress.json';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const blank = () => ({ v: 1, name: '', started: Date.now(), updated: 0, perWeek: 6, lessons: {}, days: {}, notes: {} });
let me = { ...blank(), ...read(K.me, {}) };
let team = read(K.team, []);
let sync = read(K.sync, { token: '', gist: '', login: '', last: 0, error: '' });
const subs = new Set();
export const onChange = (fn) => { subs.add(fn); return () => subs.delete(fn); };
const emit = () => subs.forEach((fn) => fn());

export const getMe = () => me;
export const getTeam = () => team;
export const getSync = () => ({ ...sync, token: sync.token ? 'set' : '' });
export const isDone = (id, who = me) => !!(who.lessons[id] && who.lessons[id].done);
export const doneCount = (ids, who = me) => ids.filter((id) => isDone(id, who)).length;

function touch() { me.updated = Date.now(); write(K.me, me); emit(); queuePush(); }
export function setName(name) { me.name = name.trim().slice(0, 40); touch(); }
export function setPace(n) { me.perWeek = Math.max(1, Math.min(30, Number(n) || 6)); touch(); }
export function markDone(id, done = true) {
  const l = me.lessons[id] || (me.lessons[id] = {});
  if (done && !l.done) { l.done = Date.now(); const d = dayKey(); me.days[d] = (me.days[d] || 0) + 1; }
  if (!done && l.done) { const d = dayKey(new Date(l.done)); if (me.days[d]) me.days[d] = Math.max(0, me.days[d] - 1); delete l.done; }
  touch();
}
export function saveQuiz(id, score, of) { const l = me.lessons[id] || (me.lessons[id] = {}); if (!l.quiz || score >= l.quiz.score) l.quiz = { score, of, at: Date.now() }; touch(); }
export function saveNote(id, text) { if (text.trim()) me.notes[id] = text.slice(0, 4000); else delete me.notes[id]; touch(); }
export function resetAll() { me = blank(); write(K.me, me); emit(); queuePush(); }
export function exportData() { return JSON.stringify(me, null, 2); }
export function importData(text) { const d = JSON.parse(text); if (!d || typeof d.lessons !== 'object') throw new Error('That file is not a progress export'); me = merge(me, d); touch(); }

export function streak(who = me) { let n = 0; const d = new Date(); if (!who.days[dayKey(d)]) d.setDate(d.getDate() - 1); while (who.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

// Two copies of one learner's record (this browser and the gist): keep every finished lesson, the earliest finish time, the best quiz.
export function merge(a, b) {
  const out = { ...blank(), ...a, lessons: { ...a.lessons }, days: {}, notes: { ...(b.notes || {}), ...(a.notes || {}) } };
  out.name = a.name || b.name || ''; out.started = Math.min(a.started || Infinity, b.started || Infinity); if (!Number.isFinite(out.started)) out.started = Date.now();
  if ((b.updated || 0) > (a.updated || 0)) { out.perWeek = b.perWeek || a.perWeek; if (b.name) out.name = b.name; }
  for (const [id, lb] of Object.entries(b.lessons || {})) { const la = out.lessons[id] || {}; const m = { ...la };
    if (lb.done && (!la.done || lb.done < la.done)) m.done = lb.done;
    if (lb.quiz && (!la.quiz || lb.quiz.score > la.quiz.score)) m.quiz = lb.quiz; out.lessons[id] = m; }
  for (const l of Object.values(out.lessons)) if (l.done) { const d = dayKey(new Date(l.done)); out.days[d] = (out.days[d] || 0) + 1; }
  out.updated = Math.max(a.updated || 0, b.updated || 0);
  return out;
}

// ---------- which school is open ----------
export const getSchool = () => localStorage.getItem('cs.school') || '';
export const setSchool = (id) => localStorage.setItem('cs.school', id);

// ---------- theme ----------
export function getTheme() { return localStorage.getItem(K.theme) || 'auto'; }
export function applyTheme(t = getTheme()) { const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }
export function setTheme(t) { localStorage.setItem(K.theme, t); applyTheme(t); emit(); }

// ---------- sync ----------
async function gh(path, opts = {}) {
  const res = await fetch(API + path, { ...opts, headers: { Accept: 'application/vnd.github+json', ...(sync.token ? { Authorization: 'Bearer ' + sync.token } : {}), ...(opts.body ? { 'Content-Type': 'application/json' } : {}) } });
  if (res.status === 401) throw new Error('GitHub did not accept the token. Make a new one and connect again');
  if (res.status === 403 || res.status === 429) throw new Error('GitHub is limiting requests right now. Try again in a few minutes');
  if (res.status === 404) throw new Error('GitHub could not find that. If the token is new, check it has the Gists permission');
  if (!res.ok) throw new Error('GitHub answered ' + res.status);
  return res.status === 204 ? null : res.json();
}
const saveSync = () => { write(K.sync, sync); emit(); };
const payload = () => JSON.stringify({ ...me, notes: undefined });

export async function connect(token) {
  sync.token = token.trim(); sync.error = '';
  try {
    const user = await gh('/user'); sync.login = user.login; if (!me.name) me.name = user.name || user.login;
    if (!sync.gist) { const list = await gh('/gists?per_page=100'); const found = list.find((g) => g.files && g.files[FILE]); if (found) sync.gist = found.id; }
    if (!sync.gist) { const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'Credit School progress', public: false, files: { [FILE]: { content: payload() } } }) }); sync.gist = g.id; }
    saveSync(); await syncNow(); return true;
  } catch (err) { sync.token = ''; sync.error = err.message; saveSync(); throw err; }
}
export function disconnect() { sync = { token: '', gist: sync.gist, login: '', last: 0, error: '' }; saveSync(); }

async function readGist(id) { const g = await gh('/gists/' + id); const f = g.files && g.files[FILE]; if (!f) throw new Error('That gist has no progress file'); return { data: JSON.parse(f.content), owner: g.owner ? g.owner.login : '' }; }

export async function syncNow() {
  if (!sync.token || !sync.gist) return false;
  try {
    const remote = await readGist(sync.gist); me = merge(me, remote.data); write(K.me, me);
    await gh('/gists/' + sync.gist, { method: 'PATCH', body: JSON.stringify({ files: { [FILE]: { content: payload() } } }) });
    // teammates who joined from my invite leave their gist id as a comment on my gist
    try { const cs = await gh(`/gists/${sync.gist}/comments?per_page=100`); for (const c of cs) { const m = /^credit-school-join:([0-9a-f]{20,40})$/.exec((c.body || '').trim()); if (m) addMate(m[1], false); } } catch { /* comments are optional */ }
    await pullTeam(); sync.last = Date.now(); sync.error = ''; saveSync(); return true;
  } catch (err) { sync.error = err.message; saveSync(); return false; }
}
function addMate(gist, save = true) { if (!gist || gist === sync.gist || team.some((t) => t.gist === gist)) return false; team.push({ gist, login: '', name: '', data: null, at: 0 }); if (save) { write(K.team, team); emit(); } return true; }
export async function pullTeam() {
  for (const t of team) { try { const r = await readGist(t.gist); t.data = r.data; t.login = r.owner; t.name = r.data.name || r.owner; t.at = Date.now(); t.error = ''; } catch (err) { t.error = err.message; } }
  write(K.team, team); emit();
}
export function removeMate(gist) { team = team.filter((t) => t.gist !== gist); write(K.team, team); emit(); }
export function inviteLink() { return sync.gist ? `${location.origin}${location.pathname}#/join/${sync.gist}` : ''; }
// Opening a teammate's invite: remember their gist, and tell them about mine with a comment on theirs.
export async function join(gist) {
  if (!/^[0-9a-f]{20,40}$/.test(gist)) throw new Error('That invite link is not complete');
  addMate(gist);
  if (sync.token && sync.gist) { try { const cs = await gh(`/gists/${gist}/comments?per_page=100`); const mine = 'credit-school-join:' + sync.gist; if (!cs.some((c) => (c.body || '').trim() === mine)) await gh(`/gists/${gist}/comments`, { method: 'POST', body: JSON.stringify({ body: mine }) }); } catch { /* they can still add me by link */ } }
  await pullTeam();
}
let timer; function queuePush() { if (!sync.token) return; clearTimeout(timer); timer = setTimeout(syncNow, 2500); }
export function startSync() { if (sync.token) syncNow(); else if (team.length) pullTeam().catch(() => {}); addEventListener('visibilitychange', () => { if (!document.hidden && sync.token && Date.now() - sync.last > 120000) syncNow(); }); }
