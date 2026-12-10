// Tracker, study plan, settings and the invite page.
import { initials, pct, dayKey } from './ui.js';

const DAY = 86400000;
const shortDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const longDate = (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const weekStart = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - x.getDay()); return x; };

// Repaints its content when progress changes, for as long as the page is on screen.
function live(app, cls, build) {
  const host = app.h('div', { class: cls }); let seen = false;
  const paint = () => host.replaceChildren(...[build()].flat());
  const off = app.store.onChange(() => { if (host.isConnected) { seen = true; paint(); } else if (seen) off(); });
  paint(); return host;
}
const allIds = (app) => app.S.lessons.map((l) => l.id);
// Tracker and plan show one school at a time. These tabs switch it.
const schoolTabs = (app) => app.h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'School' }, app.S.schools.map((s) => app.h('button', { class: 'tab', role: 'tab', type: 'button', 'aria-selected': String(s.id === app.S.school), onclick: () => app.switchSchool(s.id) }, s.name)));
// Everyone across all three schools, one meter each.
function overview(app) { const { h, S, store } = app; const ppl = app.people();
  return h('div', { class: 'card overview' }, h('div', { class: 'ov-row ov-head' }, h('span'), S.schools.map((s) => h('b', { class: `t-${s.tone}` }, h('i', { class: 'sw' }), ' ' + s.name))),
    ppl.map((p) => h('div', { class: 'ov-row' }, h('div', { class: 'row' }, h('div', { class: `avatar t-${p.tone}` }, initials(p.name)), h('b', null, p.name)), S.schools.map((s) => { const ids = s.lessons.map((l) => l.id); const d = store.doneCount(ids, p.data);
      return h('div', { class: `t-${s.tone}` }, h('div', { class: 'row between small' }, h('span', { class: 'num' }, `${d} of ${ids.length}`), h('span', { class: 'muted num' }, pct(d, ids.length) + '%')), h('div', { class: 'meter' }, h('i', { style: { width: pct(d, ids.length) + '%' } }))); })))); }
function quizAvg(app, who) { let s = 0, n = 0; for (const l of Object.values(who.lessons)) if (l.quiz && l.quiz.of) { s += l.quiz.score / l.quiz.of; n++; } return n ? Math.round((s / n) * 100) : null; }
function minutesLeft(app, who) { return app.S.lessons.filter((l) => !app.store.isDone(l.id, who)).reduce((a, l) => a + (l.min || 10), 0); }

// ---------- tracker ----------
export function trackerPage(app) {
  const { h, S, store } = app;
  return live(app, 'page enter', () => {
    const ppl = app.people(); const ids = allIds(app); const total = ids.length;
    const cards = ppl.map((p) => { const d = store.doneCount(ids, p.data); const q = quizAvg(app, p.data); const nx = app.nextLesson(p.data); const st = store.streak(p.data);
      return h('div', { class: `card stat t-${p.tone}` }, h('div', { class: 'row', style: { marginBottom: '14px' } }, h('div', { class: 'avatar' }, initials(p.name)), h('b', { style: { margin: 0, color: 'var(--ink)' } }, p.name + (p.me && p.name !== 'You' ? ' (you)' : ''))),
        h('em', null, `${d} of ${total}`), h('b', null, `lessons done, ${pct(d, total)}% of the ${S.sch.name} school`), h('div', { class: 'meter', style: { margin: '14px 0' } }, h('i', { style: { width: pct(d, total) + '%' } })),
        h('div', { class: 'small muted' }, st ? `${st} day streak` : 'No streak yet', q === null ? '' : `, quiz average ${q}%`, `, ${app.hrs(minutesLeft(app, p.data))} left`),
        nx ? h('div', { class: 'small', style: { marginTop: '8px' } }, p.me ? h('a', { href: `#/l/${nx.id}` }, `Next: ${nx.title}`) : `On: ${nx.title}`) : h('div', { class: 'small', style: { marginTop: '8px' } }, 'Finished this school')); });

    // lessons finished, week by week
    const first = Math.min(...ppl.map((p) => Math.min(...Object.values(p.data.lessons).filter((l) => l.done).map((l) => l.done), Infinity)));
    let chart = h('div', { class: 'empty' }, 'Finish a lesson and this chart starts counting');
    if (Number.isFinite(first)) { const end = weekStart(new Date()); let start = weekStart(new Date(first)); const maxWeeks = 12; if ((end - start) / (7 * DAY) > maxWeeks - 1) start = new Date(end - (maxWeeks - 1) * 7 * DAY);
      const weeks = []; for (let t = start.getTime(); t <= end.getTime() + DAY; t += 7 * DAY) weeks.push(weekStart(new Date(t + DAY / 2)));
      if (weeks.length < 2) weeks.unshift(new Date(weeks[0] - 7 * DAY));
      chart = app.renderViz({ kind: 'line', title: 'Lessons finished, running total', xname: 'Week of', x: weeks.map(shortDate), fmt: 'num', zero: true,
        series: ppl.map((p) => ({ name: p.name, tone: p.tone, vals: weeks.map((w) => Object.values(p.data.lessons).filter((l) => l.done && l.done < w.getTime() + 7 * DAY).length) })) }); }

    // activity, one square a day
    const heat = (p) => { const end = new Date(); end.setHours(0, 0, 0, 0); const start = weekStart(new Date(end - 17 * 7 * DAY)); const cells = [];
      for (let t = new Date(start); t <= end; t.setDate(t.getDate() + 1)) { const n = p.data.days[dayKey(t)] || 0; const lvl = n >= 5 ? 4 : n >= 3 ? 3 : n;
        cells.push(h('i', { 'data-l': lvl || null, tabindex: n ? '0' : null, 'data-tip': n ? `${n} ${n === 1 ? 'lesson' : 'lessons'} on ${shortDate(t)}` : null })); }
      return h('div', { class: 'card' }, h('div', { class: 'row between', style: { marginBottom: '12px' } }, h('b', null, p.name), h('span', { class: 'small muted' }, 'Last 18 weeks')), h('div', { class: 'heat' }, cells),
        h('div', { class: 'heat-key' }, 'Fewer', [0, 1, 2, 3, 4].map((l) => h('i', { style: { background: l ? `var(--q${l})` : 'var(--wash)' } })), 'More lessons in a day')); };

    // every lesson, every person
    const grid = S.cur.phases.map((ph) => h('div', { style: { marginBottom: '18px' } }, h('h3', { style: { marginBottom: '8px' } }, ph.name), h('div', { class: 'modgrid' }, ph.modules.map((id) => { const m = S.byModule[id];
      return h('div', { class: 'modgrid-row' }, h('a', { href: `#/m/${m.id}` }, `${m.n}. ${m.title}`), h('div', { class: 'cells' }, m.lessons.map((l) => { const who = ppl.filter((p) => store.isDone(l.id, p.data));
        return h('a', { class: 'cell' + (ppl.length === 1 ? ' solo' : ''), href: `#/l/${l.id}`, 'aria-label': l.title, 'data-tip': `${l.title}: ${who.length ? 'done by ' + who.map((p) => p.name).join(' and ') : 'not done yet'}` }, ppl.map((p) => h('i', { class: `t-${p.tone}${store.isDone(l.id, p.data) ? ' on' : ''}` }))); }))); }))));

    const order = S.cur.modules.map((m) => m.id);
    const miles = S.cur.milestones.map((ms) => { const upto = order.slice(0, order.indexOf(ms.after) + 1).flatMap((id) => app.lessonIds(S.byModule[id])); const got = ppl.filter((p) => store.doneCount(upto, p.data) === upto.length);
      const mine = store.doneCount(upto); return h('div', { class: 'mile' + (got.some((p) => p.me) ? ' done' : '') }, h('div', { class: 'tick' }), h('div', null, h('b', null, ms.title), h('span', null, ms.x)),
        h('div', { class: 'row' }, got.length ? got.map((p) => h('div', { class: `avatar t-${p.tone}`, title: p.name }, initials(p.name))) : h('span', { class: 'small muted num' }, `${mine} of ${upto.length}`))); });

    return [h('div', { class: 'page-head' }, h('h1', null, 'Tracker'), h('p', null, ppl.length > 1 ? 'Where everyone stands, lesson by lesson' : 'Where you stand, lesson by lesson. Turn on shared progress in Settings to see a teammate here too')),
      h('section', { class: 'section' }, h('h2', null, 'All three schools'), overview(app)),
      h('h2', { style: { marginBottom: '14px' } }, `${S.sch.name} school`), schoolTabs(app),
      h('div', { class: 'track-top' }, cards),
      h('section', { class: 'section' }, h('h2', null, 'Pace'), chart),
      h('section', { class: 'section' }, h('h2', null, 'Study days'), h('div', { class: 'grid g2' }, ppl.map(heat))),
      h('section', { class: 'section' }, h('div', { class: 'row between', style: { marginBottom: '14px' } }, h('h2', { style: { margin: 0 } }, 'Every lesson'), h('div', { class: 'row' }, ppl.map((p) => h('span', { class: `chip tone t-${p.tone}` }, h('i', { class: 'sw' }), p.name)))), grid),
      h('section', { class: 'section' }, h('h2', null, 'Milestones'), h('div', { class: 'miles' }, miles))];
  });
}

// ---------- study plan ----------
export function planPage(app) {
  const { h, S, store } = app;
  const body = live(app, '', () => {
    const me = store.getMe(); const per = me.perWeek || 6; const left = S.lessons.filter((l) => !store.isDone(l.id)); const mins = left.reduce((a, l) => a + (l.min || 10), 0);
    const weeks = Math.ceil(left.length / per); const start = weekStart(new Date()); const finish = new Date(start.getTime() + weeks * 7 * DAY);
    const avg = left.length ? mins / left.length : 12;
    const tiles = h('div', { class: 'tiles', style: { marginBottom: '26px' } }, [[left.length, 'Lessons left', `${S.lessons.length - left.length} done`], [app.hrs(mins).replace(' hours', '').replace(' minutes', ''), mins >= 90 ? 'Hours left' : 'Minutes left', 'Reading and worked examples'], [weeks, 'Weeks at this pace', `About ${Math.round((per * avg) / 6) / 10} hours a week`], [left.length ? shortDate(finish) : 'Done', 'Finish date', left.length ? String(finish.getFullYear()) : 'Every lesson finished']]
      .map(([v, b, s], i) => h('div', { class: 'tile t-' + ['a', 'b', 'c', 'd'][i] }, h('em', null, v), h('b', null, b), h('span', null, s))));
    // when each phase ends at this pace
    let n = S.lessons.length - left.length; const doneSet = new Set(S.lessons.filter((l) => store.isDone(l.id)).map((l) => l.id)); let cum = 0;
    const phases = app.renderViz({ kind: 'timeline', title: 'When each phase ends at this pace', items: S.cur.phases.map((ph) => { const ids = ph.modules.flatMap((id) => app.lessonIds(S.byModule[id])); const rem = ids.filter((id) => !doneSet.has(id)).length; cum += rem;
      const when = rem === 0 ? 'Done' : shortDate(new Date(start.getTime() + Math.ceil(cum / per) * 7 * DAY)); return { when, h: ph.name, x: rem === 0 ? `${ids.length} lessons finished` : `${rem} of ${ids.length} lessons to go`, tone: rem === 0 ? 'good' : 'n' }; }) });
    // the next six weeks in detail
    const next = []; for (let w = 0; w < Math.min(6, weeks); w++) { const chunk = left.slice(w * per, (w + 1) * per); const byMod = new Map(); chunk.forEach((l) => { const k = l.module; if (!byMod.has(k)) byMod.set(k, []); byMod.get(k).push(l); });
      next.push(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('b', null, `Week of ${shortDate(new Date(start.getTime() + w * 7 * DAY))}`), h('span', { class: 'chip' }, app.hrs(chunk.reduce((a, l) => a + (l.min || 10), 0)))),
        [...byMod.entries()].map(([id, ls]) => h('div', { style: { marginTop: '12px' } }, h('div', { class: 'small muted' }, `Module ${S.byModule[id].n}: ${S.byModule[id].title}`), h('ul', { style: { margin: '4px 0 0', paddingLeft: '1.1em' } }, ls.map((l) => h('li', null, h('a', { href: `#/l/${l.id}` }, l.title)))))))); }
    void n;
    return [tiles, phases, h('section', { class: 'section', style: { marginTop: '30px' } }, h('h2', null, 'Your next six weeks'), next.length ? h('div', { class: 'grid g2' }, next) : h('div', { class: 'empty' }, 'Nothing left to schedule'))];
  });
  const me = store.getMe(); const out = h('output', { class: 'num', style: { fontWeight: 700, fontSize: '1.3rem', minWidth: '2ch' } }, String(me.perWeek || 6));
  const rng = h('input', { type: 'range', min: 1, max: 30, step: 1, value: me.perWeek || 6, id: 'pace', style: { flex: '1', minWidth: '200px' } });
  rng.addEventListener('input', () => { out.textContent = rng.value; }); rng.addEventListener('change', () => store.setPace(rng.value));
  const preset = (n, label) => h('button', { class: 'btn btn-sm', type: 'button', onclick: () => { rng.value = n; out.textContent = n; store.setPace(n); } }, label);
  return h('div', { class: 'page enter' }, h('div', { class: 'page-head' }, h('h1', null, 'Study plan'), h('p', null, 'Pick a school and how many lessons you can finish in a week. The plan below moves with it, and with every lesson you finish.')),
    schoolTabs(app),
    h('div', { class: 'card', style: { marginBottom: '26px' } }, h('div', { class: 'field' }, h('label', { for: 'pace' }, 'Lessons a week'), h('div', { class: 'row' }, rng, out), h('div', { class: 'row', style: { marginTop: '6px' } }, preset(5, 'Steady: 5'), preset(10, 'Focused: 10'), preset(20, 'Sprint: 20')))),
    body,
    h('section', { class: 'section' }, h('h2', null, 'How to work a lesson'), h('ol', { class: 'steps' }, [['Read the big idea first', 'One or two sentences at the top carry the whole lesson. If you remember nothing else, remember that.'], ['Study each figure before the text under it', 'The figures are the lesson. Say out loud what each box or bar stands for.'], ['Change the numbers', 'Every worked example can be edited. Push one input until the result breaks, and note where it broke.'], ['Take the check', 'Wrong answers show why. A missed question is the fastest way to find a gap.'], ['Do the practice on paper', 'Each lesson ends with one task on the case file or on a real document. This is where it sticks.'], ['Teach it back', 'If two of you are learning, take turns explaining one lesson a week to the other without notes.']]
      .map(([a, b]) => h('li', null, h('div', null, h('b', null, a), h('span', null, b)))))));
}

// ---------- settings ----------
const TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Credit%20School%20progress';
function gistFrom(text) { const m = /([0-9a-f]{20,40})\s*$/.exec(String(text).trim()); return m ? m[1] : ''; }

export function settingsPage(app) {
  const { h, store } = app; const me = store.getMe();
  const name = h('input', { class: 'input', id: 'nm', type: 'text', autocomplete: 'given-name', maxlength: 40, value: me.name || '' }); name.addEventListener('change', () => store.setName(name.value));
  const themeRow = live(app, 'tabs', () => ['auto', 'light', 'dark'].map((t) => h('button', { class: 'tab', type: 'button', 'aria-pressed': String(store.getTheme() === t), 'aria-selected': String(store.getTheme() === t), onclick: () => store.setTheme(t) }, { auto: 'Match my device', light: 'Light', dark: 'Dark' }[t])));
  const msg = h('p', { class: 'small', role: 'status', style: { margin: '10px 0 0' } });
  const say = (text, bad) => { msg.replaceChildren(text ? h('span', { class: 'status ' + (bad ? 'bad' : 'good') }, text) : ''); };

  const syncBox = live(app, '', () => {
    const sy = store.getSync(); const team = store.getTeam();
    if (!sy.token) { const tok = h('input', { class: 'input', id: 'tok', type: 'password', autocomplete: 'off', spellcheck: 'false' });
      const btn = h('button', { class: 'btn btn-primary', type: 'button', onclick: async () => { if (!tok.value.trim()) { say('Paste a token first', true); return; } btn.disabled = true; btn.textContent = 'Connecting'; try { await store.connect(tok.value); say('Connected. Your progress now saves to your GitHub account');
        const pending = sessionStorage.getItem('cs.join'); if (pending) { sessionStorage.removeItem('cs.join'); await store.join(pending); } } catch (err) { say(err.message, true); btn.disabled = false; btn.textContent = 'Connect'; } } }, 'Connect');
      return [h('ol', { class: 'steps' }, h('li', null, h('div', null, h('b', null, 'Make a GitHub token that can only touch gists'), h('span', null, 'Sign in to GitHub, open the link, leave only the gist box ticked, pick an expiry and press Generate. ', h('a', { href: TOKEN_URL, target: '_blank', rel: 'noopener' }, 'Open the token page')))),
        h('li', null, h('div', null, h('b', null, 'Paste it here'), h('span', null, 'The token is kept in this browser only. It is never sent anywhere but GitHub.'))), h('li', null, h('div', null, h('b', null, 'Send your invite link to your teammate'), h('span', null, 'When they open it and connect their own token, each of you sees the other on the map and the tracker.')))),
        h('div', { class: 'field', style: { marginTop: '16px', maxWidth: '520px' } }, h('label', { for: 'tok' }, 'GitHub token'), tok, h('small', null, sy.error ? 'Last try: ' + sy.error : 'Starts with ghp_ or github_pat_')), h('div', { style: { marginTop: '12px' } }, btn)]; }
    const link = store.inviteLink(); const add = h('input', { class: 'input', id: 'addm', type: 'text', autocomplete: 'off' });
    return [h('div', { class: 'row between' }, h('span', { class: 'status ' + (sy.error ? 'bad' : 'good') }, sy.error ? 'Sync problem: ' + sy.error : `Connected as ${sy.login}`), h('div', { class: 'row' }, h('button', { class: 'btn btn-sm', type: 'button', onclick: async () => { const ok = await store.syncNow(); say(ok ? 'Synced' : 'Sync did not finish', !ok); } }, 'Sync now'),
      h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: () => { store.disconnect(); say('Disconnected. Progress stays on this device'); } }, 'Disconnect'))),
      h('div', { class: 'field', style: { marginTop: '18px' } }, h('label', null, 'Your invite link'), h('div', { class: 'codebox' }, link), h('div', null, h('button', { class: 'btn btn-sm', type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(link); say('Invite link copied'); } catch { say('Select the link and copy it by hand', true); } } }, 'Copy link'))),
      h('h3', { style: { margin: '24px 0 10px' } }, 'Teammates'),
      team.length ? h('div', { class: 'miles' }, team.map((t) => h('div', { class: 'mile' }, h('div', { class: 'avatar t-b' }, initials(t.name || t.login || '?')), h('div', null, h('b', null, t.name || t.login || 'Waiting for their first sync'), h('span', null, t.error ? 'Could not read their progress: ' + t.error : t.data ? `${Object.values(t.data.lessons || {}).filter((l) => l.done).length} lessons done, last read ${new Date(t.at).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}` : 'Not read yet')),
        h('button', { class: 'btn btn-sm btn-quiet', type: 'button', onclick: () => store.removeMate(t.gist) }, 'Remove')))) : h('div', { class: 'empty' }, 'Nobody yet. Send your invite link, or paste a teammate\'s link below'),
      h('div', { class: 'field', style: { marginTop: '16px', maxWidth: '520px' } }, h('label', { for: 'addm' }, 'Add a teammate by their invite link'), add, h('div', null, h('button', { class: 'btn btn-sm', type: 'button', onclick: async () => { const g = gistFrom(add.value); if (!g) { say('That does not look like an invite link', true); return; } try { await store.join(g); say('Teammate added'); } catch (err) { say(err.message, true); } } }, 'Add')))]; });

  const file = h('input', { type: 'file', accept: 'application/json,.json', id: 'imp', hidden: true });
  file.addEventListener('change', async () => { const f = file.files[0]; if (!f) return; try { store.importData(await f.text()); say('Progress imported and merged'); } catch (err) { say(err.message, true); } file.value = ''; });
  const save = () => { const a = h('a', { href: URL.createObjectURL(new Blob([store.exportData()], { type: 'application/json' })), download: `credit-school-progress-${dayKey()}.json` }); document.body.append(a); a.click(); a.remove(); };
  return h('div', { class: 'page-read enter' }, h('div', { class: 'page-head' }, h('h1', null, 'Settings')),
    h('section', { class: 'section card' }, h('h2', null, 'You'), h('div', { class: 'field', style: { maxWidth: '360px' } }, h('label', { for: 'nm' }, 'Your first name'), name, h('small', null, 'Shown on the map and to teammates')), h('h3', { style: { margin: '22px 0 10px' } }, 'Look'), themeRow),
    h('section', { class: 'section card' }, h('h2', null, 'Shared progress'), h('p', { class: 'muted' }, 'Progress is saved in this browser. Connect a GitHub account to back it up, use it on a second device and see a teammate\'s progress next to yours. What is shared: your name, which lessons you finished and your quiz scores. Your notes are never shared.'), syncBox, msg),
    h('section', { class: 'section card' }, h('h2', null, 'Backup'), h('p', { class: 'muted' }, 'Save a copy of your progress and notes as a file, or bring one back.'), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: save }, 'Save a copy'), h('button', { class: 'btn', type: 'button', onclick: () => file.click() }, 'Import a copy'), file,
      h('button', { class: 'btn btn-quiet', type: 'button', onclick: () => { if (confirm('Erase all progress and notes on this device? This cannot be undone.')) { store.resetAll(); say('Progress erased on this device'); } } }, 'Erase my progress'))));
}

// ---------- invite link ----------
export async function joinPage(app, gist) {
  const { h, store } = app; const sy = store.getSync(); let note; let mate = null;
  try { await store.join(gist || ''); mate = store.getTeam().find((t) => t.gist === gist); note = null; } catch (err) { note = err.message; }
  if (!sy.token && !note) sessionStorage.setItem('cs.join', gist);
  const n = mate && mate.data ? Object.values(mate.data.lessons || {}).filter((l) => l.done).length : 0;
  return h('div', { class: 'page-read enter' }, h('div', { class: 'page-head' }, h('h1', null, note ? 'This invite did not work' : `You are now learning with ${(mate && (mate.name || mate.login)) || 'your teammate'}`),
    h('p', null, note || (mate && mate.data ? `They have finished ${n} ${n === 1 ? 'lesson' : 'lessons'} so far. You will see them on the map and the tracker.` : 'Their progress will show up after their first sync.'))),
    note ? h('div', { class: 'empty' }, 'Ask for the link again and open it whole.') : sy.token ? h('div', { class: 'card' }, h('span', { class: 'status good' }, 'They can see your progress too'), h('p', { class: 'muted', style: { margin: '10px 0 0' } }, 'The link works both ways once each of you has connected.'))
      : h('div', { class: 'card' }, h('span', { class: 'status warn' }, 'One more step so they can see you'), h('p', { class: 'muted', style: { margin: '10px 0 14px' } }, 'You can see their progress now. For them to see yours, connect your own GitHub account in Settings. It takes about a minute.'), h('a', { class: 'btn btn-primary', href: '#/settings' }, 'Open settings')),
    h('p', { style: { marginTop: '20px' } }, h('a', { class: 'btn', href: '#/' }, 'Go to the map')));
}
