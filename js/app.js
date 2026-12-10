// Shell, router and the learning pages.
import { h, rich, R, setContext, initTips, initTerms, initials, pct, fmt } from './ui.js';
import { runCalc } from './calc.js';
import { renderViz } from './viz.js';
import * as store from './store.js';
import { LOGO } from './logo.js';

const J = async (path, fallback) => { try { const r = await fetch(path, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status); return await r.json(); } catch (e) { if (fallback !== undefined) return fallback; throw e; } };
// Three schools share one shell. S.cur and S.lessons always mean the school on screen, so every page below works on whichever one is open.
const S = { brand: 'School', schools: [], school: 'credit', glossary: [], gloss: {}, caseFile: {}, mods: {}, all: [], byLesson: {}, byModule: {}, extra: {},
  get sch() { return this.schools.find((s) => s.id === this.school) || this.schools[0]; }, get cur() { return this.sch.cur; }, get lessons() { return this.sch.lessons; } };
const schoolOf = (m) => S.schools.find((s) => s.id === m.school) || S.sch;
function setSchool(id) { if (!S.schools.some((s) => s.id === id) || S.school === id) return; S.school = id; store.setSchool(id); paintNav(); }
const view = () => document.getElementById('view');
const go = (hash) => { location.hash = hash; };
const trackOf = (m) => schoolOf(m).cur.tracks.find((t) => t.id === m.track) || { tone: 'n', name: '' };
const lessonIds = (m) => m.lessons.map((l) => l.id);
const minutes = (m) => m.lessons.reduce((a, l) => a + (l.min || 10), 0);
const hrs = (min) => (min >= 90 ? `${(min / 60).toFixed(1).replace('.0', '')} hours` : `${min} minutes`);
export const app = { S, h, rich, fmt, renderViz, store, people, nextLesson, lessonIds, minutes, trackOf, hrs, switchSchool: (id) => { setSchool(id); route(); } };

function people() {
  const me = store.getMe(); const out = [{ key: 'me', name: me.name || 'You', data: me, tone: 'a', me: true }];
  store.getTeam().forEach((t, i) => { if (t.data) out.push({ key: t.gist, name: t.name || t.login || 'Teammate', data: t.data, tone: ['b', 'c', 'd'][i % 3] }); });
  return out;
}
function nextLesson(who = store.getMe()) { return S.lessons.find((l) => !store.isDone(l.id, who)) || null; }

async function loadModule(id) { if (!(id in S.mods)) { const f = await J(`content/modules/${id}.json`, null); S.mods[id] = f; if (f && Array.isArray(f.glossary)) for (const g of f.glossary) if (!S.gloss[g.id]) S.gloss[g.id] = g; } return S.mods[id]; }
async function loadExtra(name, fb) { if (!(name in S.extra)) S.extra[name] = await J(`content/${name}.json`, fb); return S.extra[name]; }

// ---------- shell ----------
const NAV_TOP = [['#/', 'Map'], ['#/tracker', 'Tracker'], ['#/plan', 'Study plan'], null];
const NAV_END = [null, ['#/settings', 'Settings']];
const schoolTabs = () => h('div', { class: 'schools', role: 'tablist', 'aria-label': 'School' }, S.schools.map((s) => h('a', { class: `school t-${s.tone}`, role: 'tab', href: `#/s/${s.id}`, 'data-school': s.id }, s.name)));
function paintNav() {
  const nav = document.querySelector('.nav'); if (!nav) return;
  nav.replaceChildren(...[...NAV_TOP, ...(S.sch.nav || []), ...NAV_END].map((n) => (n ? h('a', { href: n[0] }, n[1]) : h('div', { class: 'nav-gap' }))));
  document.querySelectorAll('.school').forEach((a) => a.setAttribute('aria-selected', String(a.dataset.school === S.school)));
}
function shell() {
  const nav = h('nav', { class: 'nav', 'aria-label': 'Main' });
  const side = h('aside', { class: 'side', id: 'side' }, h('a', { class: 'brand', href: '#/', 'aria-label': S.brand + ' home', html: LOGO }), schoolTabs(), nav,
    h('div', { class: 'side-foot' }, h('div', { class: 'syncline', id: 'syncline' }), h('button', { class: 'btn btn-sm', type: 'button', id: 'themebtn', onclick: () => { const dark = document.documentElement.dataset.theme === 'dark'; store.setTheme(dark ? 'light' : 'dark'); } }, 'Switch theme'),
      h('a', { class: 'oss small', href: 'https://github.com/nathantkus/credit-school', target: '_blank', rel: 'noopener' }, 'Free and open source on GitHub')));
  const close = () => { side.classList.remove('open'); const s = document.querySelector('.scrim'); if (s) s.remove(); };
  const top = h('header', { class: 'topbar' }, h('a', { class: 'brand', href: '#/', 'aria-label': S.brand + ' home', html: LOGO }), h('button', { class: 'btn btn-sm', type: 'button', 'aria-controls': 'side', onclick: () => { side.classList.add('open'); document.body.append(h('button', { class: 'scrim', 'aria-label': 'Close menu', onclick: close })); } }, 'Menu'), schoolTabs());
  side.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
  document.getElementById('app').replaceChildren(h('a', { class: 'skip', href: '#view' }, 'Skip to content'), h('div', { class: 'shell' }, side, h('div', null, top, h('main', { id: 'view', tabindex: '-1' }))));
  paintNav();
}
function paintChrome() {
  const hash = location.hash || '#/'; const top = '#/' + (hash.split('/')[1] || '');
  const map = { '#/m': '#/', '#/l': '#/', '#/join': '#/settings', '#/s': '#/' }; const want = top === '#/p' ? hash.split('/').slice(0, 3).join('/') : map[top] || top;
  document.querySelectorAll('.nav a').forEach((a) => { const on = a.getAttribute('href') === want; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const sy = store.getSync(); const el = document.getElementById('syncline'); if (!el) return;
  el.textContent = sy.token ? (sy.error ? 'Sync problem: ' + sy.error : sy.last ? `Synced as ${sy.login} at ${new Date(sy.last).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : 'Connecting') : 'Progress is saved on this device only';
}

// ---------- home ----------
function routeRows(mods, per) {
  const rows = []; for (let i = 0; i < mods.length; i += per) rows.push(mods.slice(i, i + per));
  const ppl = people();
  return rows.map((row, r) => { const rtl = r % 2 === 1; const last = r === rows.length - 1; const short = row.length < per || last;
    const end = rtl ? `${(row.length / per) * 100}%` : `calc(${((row.length - 1) / per) * 100}% + 22px)`;
    return h('div', { class: `route-row${rtl ? ' rtl' : ''}${last ? '' : ' turn'}${short && last ? ' short' : ''}`, style: { '--per': per, '--end': end } }, row.map((m) => {
      const ids = lessonIds(m); const done = store.doneCount(ids); const t = trackOf(m);
      const here = ppl.filter((p) => { const n = nextLesson(p.data); return n && S.byLesson[n.id].id === m.id && (p.me ? done > 0 || m.n === 1 : true); });
      return h('a', { class: `stn t-${t.tone}${done === ids.length ? ' done' : done ? ' part' : ''}`, href: `#/m/${m.id}` },
        here.length ? h('div', { class: 'here' }, here.map((p) => h('i', { class: 't-' + p.tone, title: p.name + ' is here' }, initials(p.name)))) : null,
        h('div', { class: 'stn-node' }, m.n), h('b', null, m.title), h('span', null, `${ids.length} lessons, ${hrs(minutes(m))}`), h('div', { class: 'meter' }, h('i', { style: { width: pct(done, ids.length) + '%' } })));
    })); });
}
function home() {
  const me = store.getMe(); const nx = nextLesson(); const total = S.lessons.length; const done = store.doneCount(S.lessons.map((l) => l.id));
  const sc = S.sch; const fill = (t) => String(t || '').replace('{m}', S.cur.modules.length).replace('{l}', total);
  if (!total) return h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, sc.headline || sc.name)), h('div', { class: 'empty' }, 'This school is still being written'));
  const strip = h('div', { class: 'school-strip' }, S.schools.map((x) => { const ids = x.lessons.map((l) => l.id); const d = store.doneCount(ids);
    return h('a', { class: `card school-card t-${x.tone}${x.id === S.school ? ' on' : ''}`, href: `#/s/${x.id}` }, h('div', { class: 'row between' }, h('b', null, x.name), h('span', { class: 'small muted num' }, `${d} of ${ids.length}`)), h('div', { class: 'meter' }, h('i', { style: { width: pct(d, ids.length) + '%' } })), h('span', { class: 'small muted' }, x.tag || '')); }));
  const cont = h('div', { class: 'card card-pad-lg continue' }, h('div', null, h('h2', null, nx ? (done ? 'Pick up where you left off' : sc.start || 'Start here') : 'You finished every lesson'),
    h('p', { style: { marginTop: '10px' } }, nx ? `${S.byLesson[nx.id].title}: ${nx.title}` : 'Go back through the capstones, or redo any quiz from the tracker')),
    nx ? h('a', { class: 'btn btn-primary', href: `#/l/${nx.id}` }, done ? 'Continue' : 'Start lesson 1') : h('a', { class: 'btn btn-primary', href: '#/tracker' }, 'Open tracker'));
  const teamCard = h('div', { class: 'card team-mini' }, h('div', { class: 'row between' }, h('h3', null, 'Progress'), h('a', { class: 'small', href: '#/tracker' }, 'Tracker')),
    people().map((p) => { const d = store.doneCount(S.lessons.map((l) => l.id), p.data); return h('div', { class: `who t-${p.tone}` }, h('div', { class: 'avatar' }, initials(p.name)), h('div', null, h('div', { class: 'row between small' }, h('b', null, p.name + (p.me && p.name !== 'You' ? ' (you)' : '')), h('span', { class: 'num muted' }, `${d} of ${total}`)), h('div', { class: 'meter' }, h('i', { style: { width: pct(d, total) + '%' } })))); }),
    people().length < 2 ? h('p', { class: 'small muted', style: { margin: 0 } }, 'Learning with someone? ', h('a', { href: '#/settings' }, 'Turn on shared progress')) : null);
  const routeHost = h('div');
  const paint = () => { const w = routeHost.clientWidth || 900; const per = Math.max(2, Math.min(5, Math.floor((w - 60) / 185)));
    routeHost.replaceChildren(...S.cur.phases.map((ph) => { const mods = ph.modules.map((id) => S.byModule[id]);
      return h('section', { class: 'phase' }, h('div', { class: 'phase-head' }, h('h2', null, ph.name), h('p', null, ph.x)), h('div', { class: 'route' }, routeRows(mods, per))); })); };
  const ro = new ResizeObserver(paint); ro.observe(routeHost);
  return h('div', { class: 'page enter' }, strip, h('div', { class: 'page-head' }, h('h1', null, sc.headline),
    h('p', null, fill(sc.blurb))),
    h('div', { class: 'home-top' }, cont, teamCard), h('div', { class: 'row', style: { marginBottom: '26px' } }, S.cur.tracks.map((t) => h('span', { class: `chip tone t-${t.tone}` }, h('i', { class: 'sw' }), t.name))), routeHost);
}

// ---------- module ----------
async function modulePage(id) {
  const m = S.byModule[id]; if (!m) return notFound(); const f = await loadModule(id); const t = trackOf(m); const ids = lessonIds(m); const done = store.doneCount(ids);
  const i = S.cur.modules.indexOf(m); const prev = S.cur.modules[i - 1], next = S.cur.modules[i + 1];
  return h('div', { class: 'page enter' }, h('div', { class: 'crumbs' }, h('a', { href: '#/' }, 'Map'), '/', h('span', null, `Module ${m.n}`)),
    h('div', { class: 'mod-top' }, h('div', null, h('h1', null, m.title), h('p', { class: 'muted', style: { fontSize: '1.1rem', margin: '12px 0 16px', maxWidth: '60ch' } }, m.x),
      h('div', { class: 'row' }, h('span', { class: `chip tone t-${t.tone}` }, h('i', { class: 'sw' }), t.name), h('span', { class: 'chip' }, `${ids.length} lessons`), h('span', { class: 'chip' }, hrs(minutes(m))), h('span', { class: 'chip' }, `${done} done`))),
      h('div', { class: 'card' }, h('h3', { style: { marginBottom: '12px' } }, 'After this module you can'), h('ul', { class: 'outcomes' }, (m.can || []).map((o) => h('li', null, o))))),
    f && f.viz ? renderViz(f.viz) : null,
    h('div', { class: 'lessons' }, m.lessons.map((l, k) => h('a', { class: 'lesson-row' + (store.isDone(l.id) ? ' done' : ''), href: `#/l/${l.id}` }, h('div', { class: 'n' }, k + 1), h('div', null, h('b', null, l.title), h('span', null, l.covers)), h('span', { class: 'chip' }, `${l.min || 10} min`)))),
    h('div', { class: 'lesson-foot' }, prev ? h('a', { class: 'btn', href: `#/m/${prev.id}` }, `Back: ${prev.title}`) : h('span'), next ? h('a', { class: 'btn', href: `#/m/${next.id}` }, `Next: ${next.title}`) : h('span')));
}

// ---------- lesson blocks ----------
function tableBlock(b) {
  const isNum = (c) => typeof c === 'number' || /^[\s($-]*[\d.,]+[)%xKM]*\s*$/.test(String(c));
  const cell = (c, tag, i, f) => h(tag, { class: i && isNum(c) ? 'r' : null, html: typeof c === 'number' ? fmt(c, f || b.fmt || 'num') : rich(c) });
  return h('div', { class: 'tablewrap' }, h('table', { class: 't' }, b.head ? h('thead', null, h('tr', null, b.head.map((c, i) => h('th', { class: i && b.rows[0] && isNum((b.rows[0].cells || b.rows[0])[i]) ? 'r' : null, html: rich(c) })))) : null,
    h('tbody', null, b.rows.map((r) => { const cells = r.cells || r; return h('tr', { class: r.total ? 'total' : null }, cells.map((c, i) => cell(c, 'td', i, r.fmt))); }))), b.note ? h('div', { class: 'tnote', html: rich(b.note) }) : null);
}
function calcBlock(b) {
  const vals = {}; (b.inputs || []).forEach((i) => { vals[i.id] = i.v; });
  const outHost = h('div', { class: 'calc-out' });
  const scale = (i) => (String(i.fmt || '').startsWith('pct') ? 100 : 1);
  const show = (i, v) => { const s = v * scale(i); return String(i.fmt || '').startsWith('usd') || i.fmt === 'num' ? Math.round(s).toLocaleString('en-US') : String(Math.round(s * 1000) / 1000); };
  const paint = () => { let outs; try { outs = runCalc(b, vals); } catch (e) { outHost.replaceChildren(h('div', { class: 'empty' }, e.message)); return; }
    outHost.replaceChildren(...outs.filter((o) => !o.hide).map((o) => h('div', { class: 'out' + (o.key ? ' key' : '') }, h('b', { html: rich(o.label) }), h('em', null, fmt(o.value, o.fmt)), o.show ? h('small', null, o.show) : null,
      o.pass === null ? null : h('span', { class: 'status ' + (o.pass ? 'good' : o.test.soft ? 'warn' : 'bad') }, o.pass ? o.test.pass || 'Meets the test' : o.test.fail || 'Misses the test')))); };
  const ins = (b.inputs || []).map((i) => { const txt = h('input', { class: 'input num', type: 'text', inputmode: 'decimal', id: 'in-' + Math.random().toString(36).slice(2), value: show(i, i.v) });
    const rng = i.min !== undefined && i.max !== undefined ? h('input', { type: 'range', min: i.min * scale(i), max: i.max * scale(i), step: (i.step || (i.max - i.min) / 100) * scale(i), value: i.v * scale(i), 'aria-label': i.label }) : null;
    const set = (raw, from) => { const n = Number(String(raw).replace(/[$,%\s]/g, '')); if (Number.isNaN(n)) return; vals[i.id] = n / scale(i); if (from !== txt) txt.value = show(i, vals[i.id]); if (rng && from !== rng) rng.value = n; paint(); };
    txt.addEventListener('input', () => set(txt.value, txt)); txt.addEventListener('blur', () => { txt.value = show(i, vals[i.id]); }); if (rng) rng.addEventListener('input', () => set(rng.value, rng));
    return h('div', { class: 'field' }, h('label', { for: txt.id }, i.label + (scale(i) === 100 ? ' (%)' : String(i.fmt || '').startsWith('usd') ? ' ($)' : '')), txt, rng, i.hint ? h('small', null, i.hint) : null); });
  const reset = h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: () => { const fresh = calcBlock(b); root.replaceWith(fresh); } }, 'Reset');
  const root = h('section', { class: 'calc enter' }, h('div', { class: 'calc-head' }, h('div', null, h('b', { html: rich(b.title || 'Worked example') }), b.x ? h('div', { class: 'small muted', html: rich(b.x) }) : null), h('div', { class: 'row' }, h('span', null, 'Change any number'), reset)), h('div', { class: 'calc-body' }, h('div', { class: 'calc-in' }, ins), outHost));
  paint(); return root;
}
const CALLOUT = { key: ['a', 'Key idea'], watch: ['d', 'Watch for'], job: ['b', 'On the job'], rule: ['c', 'Rule of thumb'], law: ['n', 'What the rules say'], real: ['b', 'How real companies do it'], now: ['c', 'Where things stand now'], think: ['a', 'How to think about it'] };
function block(b) {
  switch (b.t) {
    case 'p': return R('p', null, b.x);
    case 'h': return R('h2', null, b.x);
    case 'h3': return R('h3', null, b.x);
    case 'list': return h(b.ordered ? 'ol' : 'ul', null, b.items.map((x) => R('li', null, x)));
    case 'steps': return h('ol', { class: 'steps' }, b.items.map((s) => h('li', null, h('div', null, h('b', { html: rich(s.h) }), s.x ? h('span', { html: rich(s.x) }) : null))));
    case 'callout': { const c = CALLOUT[b.kind] || CALLOUT.key; return h('aside', { class: `callout t-${c[0]}` }, h('span', { class: 'kind' }, c[1]), b.h ? h('b', { html: rich(b.h) }) : null, h('p', { html: rich(b.x) })); }
    case 'table': return tableBlock(b);
    case 'viz': return renderViz(b);
    case 'calc': return calcBlock(b);
    case 'widget': { const host = h('div', { class: 'widget' }); mountWidget(host, b.name); return host; }
    default: return h('div', { class: 'empty' }, `Unknown block "${b.t}"`);
  }
}
async function allWidgets() { const out = {}; for (const f of ['./widgets.js', './widgets-tech.js']) { try { Object.assign(out, (await import(f)).WIDGETS); } catch (err) { console.warn(f, err); } } return out; }
async function mountWidget(host, name) {
  try { const w = (await allWidgets())[name]; if (!w) throw new Error('missing'); host.replaceChildren(); w.mount(host, app); }
  catch { host.replaceChildren(h('div', { class: 'empty' }, 'This calculator is not available yet')); }
}

function quizBlock(lesson) {
  const qs = lesson.quiz || []; if (!qs.length) return null; const state = qs.map(() => null); const scoreEl = h('p', { class: 'muted small', style: { margin: 0 } }, `${qs.length} questions. Pick an answer to see why`);
  const finish = () => { if (state.some((s) => s === null)) return; const score = state.filter(Boolean).length; store.saveQuiz(lesson.id, score, qs.length); scoreEl.textContent = `You got ${score} of ${qs.length}. Your best score is saved`; };
  return h('section', { class: 'quiz' }, h('h2', null, 'Check yourself'), scoreEl, qs.map((q, qi) => { const why = h('div', { class: 'why', hidden: true, html: rich(q.why) });
    const btns = q.choices.map((c, ci) => h('button', { class: 'choice', type: 'button', html: rich(c), onclick: () => { if (state[qi] !== null) return; state[qi] = ci === q.answer; btns.forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('right'); else if (k === ci) b.classList.add('wrong'); }); why.hidden = false; finish(); } }));
    return h('div', { class: 'q' }, h('p', { html: `${qi + 1}. ${rich(q.q)}` }), h('div', { class: 'choices' }, btns), why); }));
}

async function lessonPage(id) {
  const m = S.byLesson[id]; if (!m) return notFound(); const meta = m.lessons.find((l) => l.id === id); const f = await loadModule(m.id);
  const body = f && f.lessons ? f.lessons.find((l) => l.id === id) : null; const all = S.lessons; const i = all.findIndex((l) => l.id === id); const prev = all[i - 1], next = all[i + 1]; const t = trackOf(m);
  const doneBtn = h('button', { class: 'btn btn-primary', type: 'button' }); const paintDone = () => { const d = store.isDone(id); doneBtn.textContent = d ? 'Done. Undo' : 'Mark lesson done'; doneBtn.className = 'btn ' + (d ? '' : 'btn-primary'); };
  doneBtn.addEventListener('click', () => { store.markDone(id, !store.isDone(id)); paintDone(); }); paintDone();
  const note = h('textarea', { class: 'input', rows: 3, id: 'note', placeholder: '' }); note.value = store.getMe().notes[id] || ''; note.addEventListener('change', () => store.saveNote(id, note.value));
  const kids = [h('div', { class: 'crumbs' }, h('a', { href: '#/' }, 'Map'), '/', h('a', { href: `#/m/${m.id}` }, `Module ${m.n}: ${m.title}`)), h('h1', null, meta.title),
    h('div', { class: 'lesson-meta' }, h('span', { class: `chip tone t-${t.tone}` }, h('i', { class: 'sw' }), t.name), h('span', { class: 'chip' }, `Lesson ${m.lessons.indexOf(meta) + 1} of ${m.lessons.length}`), h('span', { class: 'chip' }, `${meta.min || 10} min`))];
  if (!body) kids.push(h('div', { class: 'empty' }, h('b', null, 'This lesson is still being written'), h('p', { style: { margin: '8px 0 0' } }, 'It will cover: ' + meta.covers)));
  else { kids.push(R('p', 'big', body.big)); for (const b of body.blocks) kids.push(block(b));
    if (body.terms && body.terms.length) kids.push(h('div', { class: 'row', style: { marginTop: '26px' } }, h('span', { class: 'small muted' }, 'Words in this lesson'), body.terms.filter((k) => S.gloss[k]).map((k) => h('button', { class: 'chip term', type: 'button', 'data-term': k }, S.gloss[k].term))));
    kids.push(quizBlock(body));
    if (body.practice) kids.push(h('section', { class: 'practice' }, h('h2', null, 'Try it'), R('p', null, body.practice)));
    if (body.deeper && body.deeper.length) kids.push(h('section', { class: 'deeper' }, h('h2', null, 'Go deeper'), h('ul', null, body.deeper.map((d) => h('li', null, h('a', { href: d.url, target: '_blank', rel: 'noopener' }, d.label), d.x ? ' ' + d.x : '')))));
    kids.push(h('div', { class: 'field', style: { marginTop: '26px' } }, h('label', { for: 'note' }, 'Your notes on this lesson'), note, h('small', null, 'Notes stay on this device'))); }
  kids.push(h('div', { class: 'lesson-foot' }, prev ? h('a', { class: 'btn', href: `#/l/${prev.id}` }, 'Back') : h('span'), h('div', { class: 'row' }, body ? doneBtn : null, next ? h('a', { class: 'btn', href: `#/l/${next.id}`, onclick: () => { if (body && !store.isDone(id)) store.markDone(id); } }, 'Next lesson') : h('a', { class: 'btn', href: '#/tracker' }, 'Tracker'))));
  return h('article', { class: 'lesson enter' }, kids);
}

// ---------- reference pages ----------
function glossaryPage() {
  const list = h('div', { class: 'gloss' }); const inp = h('input', { class: 'input', type: 'search', id: 'gs', 'aria-label': 'Search the glossary' });
  const paint = () => { const q = inp.value.trim().toLowerCase(); const hit = S.sch.glossary.filter((g) => !q || g.term.toLowerCase().includes(q) || (g.aka || '').toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
    list.replaceChildren(...(hit.length ? hit.map((g) => h('div', { class: 'card', id: 'g-' + g.id }, h('b', null, g.term), g.aka ? h('div', { class: 'aka' }, g.aka) : null, h('p', { html: rich(g.def) }))) : [h('div', { class: 'empty' }, 'No word matches that search')])); };
  inp.addEventListener('input', paint); paint();
  return h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, 'Glossary'), h('p', null, `${S.sch.glossary.length} ${S.sch.glossX || 'words'}, in plain language. Dotted words in any lesson open the same definitions.`)), h('div', { class: 'field search' }, h('label', { for: 'gs' }, 'Search'), inp), list);
}
function kvList(o, keys) { return h('dl', { class: 'kv' }, keys.filter(([k]) => o[k]).map(([k, label]) => [h('dt', null, label), h('dd', null, Array.isArray(o[k]) ? h('ul', { style: { margin: 0, paddingLeft: '1.1em' } }, o[k].map((x) => R('li', null, x))) : R('span', null, o[k]))])); }
async function atlasPage(id) {
  const data = await loadExtra('atlas', []); if (!data.length) return emptyPage('Loan types', 'The loan atlas is still being written');
  if (id) { const a = data.find((x) => x.id === id); if (!a) return notFound(); const m = S.byModule[a.module];
    return h('div', { class: 'page-read enter' }, h('div', { class: 'crumbs' }, h('a', { href: '#/atlas' }, 'Loan types'), '/', h('span', null, a.family)), h('div', { class: 'page-head' }, h('h1', null, a.name), h('p', null, a.x)),
      a.viz ? renderViz(a.viz) : null, h('div', { class: 'card' }, kvList(a, [['purpose', 'What it pays for'], ['repay', 'How it gets repaid'], ['terms', 'Usual terms'], ['size', 'How the amount is sized'], ['ratios', 'Numbers that decide it'], ['docs', 'Documents to collect'], ['risks', 'What goes wrong'], ['structure', 'How the bank protects itself']])),
      m ? h('p', { style: { marginTop: '18px' } }, h('a', { class: 'btn', href: `#/m/${m.id}` }, `Study it in module ${m.n}`)) : null); }
  const fams = [...new Set(data.map((a) => a.family))];
  return h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, 'Loan types'), h('p', null, 'Every kind of loan in the course on one page each: what it pays for, how it is repaid, how it is sized and what goes wrong.')),
    fams.map((f) => h('section', { class: 'section' }, h('h2', null, f), h('div', { class: 'cards' }, data.filter((a) => a.family === f).map((a) => h('a', { class: `card tone t-${a.tone || 'b'}`, href: `#/atlas/${a.id}` }, h('h3', null, a.name), h('p', null, a.x)))))));
}
async function docsPage(id) {
  const data = await loadExtra('docs', []); if (!data.length) return emptyPage('Documents', 'The document library is still being written');
  if (id) { const d = data.find((x) => x.id === id); if (!d) return notFound(); const m = S.byModule[d.module];
    return h('div', { class: 'page-read enter' }, h('div', { class: 'crumbs' }, h('a', { href: '#/docs' }, 'Documents'), '/', h('span', null, d.group)), h('div', { class: 'page-head' }, h('h1', null, d.name), h('p', null, d.x)),
      d.viz ? renderViz(d.viz) : null, h('div', { class: 'card' }, kvList(d, [['who', 'Who prepares it'], ['why', 'Why the bank wants it'], ['read', 'What to read first'], ['check', 'What to check'], ['flags', 'Red flags'], ['feeds', 'Where the numbers go']])),
      m ? h('p', { style: { marginTop: '18px' } }, h('a', { class: 'btn', href: `#/m/${m.id}` }, `Study it in module ${m.n}`)) : null); }
  const groups = [...new Set(data.map((a) => a.group))];
  return h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, 'Documents'), h('p', null, 'Every document in a loan file: who prepares it, why the bank asks for it, what to read first and what to check.')),
    groups.map((g) => h('section', { class: 'section' }, h('h2', null, g), h('div', { class: 'cards' }, data.filter((a) => a.group === g).map((a) => h('a', { class: 'card', href: `#/docs/${a.id}` }, h('h3', null, a.name), h('p', null, a.x)))))));
}
async function resourcesPage() {
  const data = await loadExtra(S.sch.resources || 'resources', null); if (!data) return emptyPage('Courses and books', 'This list is still being put together');
  return h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, 'Courses and books'), h('p', null, data.x)),
    data.groups.map((g) => h('section', { class: 'section' }, h('h2', null, g.name), g.x ? h('p', { class: 'muted', style: { maxWidth: '70ch' } }, g.x) : null, h('div', { class: 'res' }, g.items.map((it) => h('div', { class: 'card res-row' }, h('div', null, h('b', null, it.name), h('div', { class: 'small muted' }, it.by)), R('p', null, it.x), h('div', { class: 'row' }, it.cost ? h('span', { class: 'chip' }, it.cost) : null, it.url ? h('a', { class: 'btn btn-sm', href: it.url, target: '_blank', rel: 'noopener' }, 'Open') : null)))))));
}
async function toolsPage(id) {
  const W = await allWidgets(); const sc = S.sch; const name = sc.toolsName || 'Calculators';
  const names = Object.keys(W).filter((n) => (W[n].school || 'credit') === sc.id); if (!names.length) return emptyPage(name, 'These are still being built');
  const cur = names.includes(id) ? id : names[0]; const host = h('div', { class: 'widget' }); W[cur].mount(host, app);
  return h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, name), h('p', null, sc.toolsX || 'Change any number and watch the result move.')),
    h('div', { class: 'tabs', role: 'tablist' }, names.map((n) => h('button', { class: 'tab', role: 'tab', type: 'button', 'aria-selected': String(n === cur), onclick: () => go(`#/tools/${n}`) }, W[n].title))), h('p', { class: 'muted', style: { maxWidth: '70ch' } }, W[cur].x || ''), host);
}
// A reference page written as lesson blocks: content/pages/<id>.json holds { title, x, blocks }.
async function blockPage(id) {
  if (!/^[a-z0-9-]+$/.test(id || '')) return notFound(); const p = await loadExtra('pages/' + id, null); if (!p) return notFound();
  return h('article', { class: 'lesson enter' }, h('h1', null, p.title), p.x ? R('p', 'big', p.x) : null, p.blocks.map(block), p.asOf ? h('p', { class: 'small muted', style: { marginTop: '26px' } }, p.asOf) : null);
}
const emptyPage = (title, msg) => h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, title)), h('div', { class: 'empty' }, msg));
const notFound = () => emptyPage('Nothing here', 'That page does not exist. Use the map to find your place');

// ---------- router ----------
async function route() {
  const parts = (location.hash || '#/').replace(/^#\//, '').split('/'); const [a, b] = parts; let page;
  try {
    if (a === 'm' && S.byModule[b]) setSchool(S.byModule[b].school);
    if (a === 'l' && S.byLesson[b]) setSchool(S.byLesson[b].school);
    if (['atlas', 'docs', 'case'].includes(a)) setSchool('credit');
    if (a === 's') { setSchool(b); history.replaceState(null, '', '#/'); page = home(); }
    else if (!a) page = home();
    else if (a === 'm') page = await modulePage(b);
    else if (a === 'l') page = await lessonPage(b);
    else if (a === 'p') page = await blockPage(b);
    else if (a === 'glossary') page = glossaryPage();
    else if (a === 'atlas') page = await atlasPage(b);
    else if (a === 'docs') page = await docsPage(b);
    else if (a === 'resources') page = await resourcesPage();
    else if (a === 'tools') page = await toolsPage(b);
    else if (a === 'case') page = (await import('./casepage.js')).casePage(app);
    else if (['tracker', 'plan', 'settings', 'join'].includes(a)) page = await (await import('./tracker.js'))[a + 'Page'](app, b);
    else page = notFound();
  } catch (err) { console.error(err); page = emptyPage('Something went wrong', 'This page could not be loaded: ' + err.message); }
  view().replaceChildren(page); paintChrome(); window.scrollTo(0, 0);
  const t = page.querySelector('h1'); document.title = (t ? t.textContent + ' | ' : '') + S.brand;
}

async function boot() {
  store.applyTheme(); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => store.applyTheme());
  try { const cfg = await J('content/schools.json'); S.brand = cfg.brand; const none = { tracks: [], phases: [], modules: [], milestones: [] };
    [S.schools, S.caseFile] = await Promise.all([Promise.all(cfg.schools.map(async (s) => { const [cur, glossary] = await Promise.all([J(s.curriculum, s.id === 'credit' ? undefined : none), J(s.glossary, [])]); return { ...s, cur, glossary, lessons: [] }; })), J('content/case.json', {})]); }
  catch (err) { shell(); view().replaceChildren(emptyPage('The course could not load', 'Check your connection and reload. (' + err.message + ')')); return; }
  for (const sc of S.schools) { sc.glossary.forEach((g) => { S.glossary.push(g); if (!S.gloss[g.id]) S.gloss[g.id] = g; });
    sc.cur.modules.forEach((m, i) => { m.n = i + 1; m.school = sc.id; S.byModule[m.id] = m; m.lessons.forEach((l) => { S.byLesson[l.id] = m; const x = { ...l, module: m.id }; sc.lessons.push(x); S.all.push(x); }); }); }
  const saved = store.getSchool(); S.school = S.schools.some((s) => s.id === saved) ? saved : S.schools[0].id;
  shell(); view().append(h('div', { class: 'page' }, h('div', { class: 'skel', style: { height: '160px', marginBottom: '18px' } }), h('div', { class: 'skel', style: { height: '320px' } })));
  setContext({ caseFile: S.caseFile, glossary: S.gloss }); initTips(); initTerms();
  addEventListener('hashchange', route); store.onChange(paintChrome); await route(); store.startSync();
}
boot();
