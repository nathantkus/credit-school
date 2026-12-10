// A check to run in the browser console while the site is served locally:
//   const { sweep } = await import('/tools/browser-sweep.js'); await sweep('software')
// It opens every lesson of one school and reports any that fail to draw, show a broken value,
// or make the page scroll sideways. Pass a list of module ids to check only those.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const BROKEN = /.{0,30}(\bNaN\b|undefined|could not be drawn|\[object|\[\[|\]\]|\{\{|\bn\/a\b).{0,30}/s;

export async function sweep(school, only) {
  const file = school === 'credit' ? 'curriculum' : `curriculum-${school}`;
  const cur = await (await fetch(`content/${file}.json`, { cache: 'reload' })).json();
  const mods = cur.modules.filter((m) => !only || only.includes(m.id));
  location.hash = `#/s/${school}`; await wait(400);
  const problems = []; let checked = 0;
  for (const m of mods) for (const l of m.lessons) {
    location.hash = `#/l/${l.id}`; let ok = false;
    for (let i = 0; i < 40 && !ok; i++) { await wait(50); const h = document.querySelector('article.lesson h1'); ok = !!h && h.innerText.trim() === l.title.trim(); }
    await wait(60); checked++;
    const art = document.querySelector('article.lesson');
    if (!ok || !art) { problems.push(`${l.id}: did not draw`); continue; }
    const bad = []; const hit = art.innerText.match(BROKEN);
    if (hit) bad.push('text: ' + hit[0].replace(/\n/g, ' '));
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) bad.push('page scrolls sideways');
    if ([...art.querySelectorAll('svg')].some((s) => s.innerHTML.includes('NaN'))) bad.push('a drawing has a broken number');
    const cut = [...art.querySelectorAll('svg text')].filter((t) => { const b = t.getBoundingClientRect(), v = t.ownerSVGElement.getBoundingClientRect(); return b.width && (b.left < v.left - 1.5 || b.right > v.right + 1.5); }).map((t) => t.textContent);
    if (cut.length) bad.push('label cut off in a drawing: ' + cut.slice(0, 3).join(' / '));
    const box = art.getBoundingClientRect();
    for (const f of art.querySelectorAll('figure')) { const r = f.getBoundingClientRect(); if (r.width && r.right > box.right + 2) { bad.push('a figure is wider than the page'); break; } }
    if (bad.length) problems.push(`${l.id}: ${bad.join(' | ')}`);
  }
  return { school, modules: mods.length, checked, problems };
}
