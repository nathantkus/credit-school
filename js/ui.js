// DOM helper, rich text, tooltip. No framework.
import { fmt, dig } from './calc.js';

export function h(tag, attrs, ...kids) {
  const el = tag === 'svg' || tag === 'path' ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) { if (p.startsWith('--')) el.style.setProperty(p, x); else el.style[p] = x; }
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) { if (kid === null || kid === undefined || kid === false) continue; el.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
  return el;
}

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let ctx = { caseFile: {}, glossary: {} };
export function setContext(c) { ctx = { ...ctx, ...c }; }
export function getContext() { return ctx; }

// {{opco.fy2025.revenue|usd}} reads the case file. Returns the formatted value.
export function fillTokens(str) {
  return String(str).replace(/\{\{\s*([^}|]+?)\s*(?:\|\s*([a-z0-9]+)\s*)?\}\}/g, (m, path, kind) => {
    const v = dig(ctx.caseFile, path.replace(/^case\./, ''));
    if (v === undefined) return '[missing ' + path + ']';
    return typeof v === 'number' ? fmt(v, kind || 'num') : String(v);
  });
}

// Inline marks: **bold**, *italic*, `code`, [[term]] or [[term|shown words]], [words](https://link)
export function rich(str) {
  let s = esc(fillTokens(str === undefined || str === null ? '' : str));
  s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, id, shown) => {
    const key = id.trim().toLowerCase(); const g = ctx.glossary[key];
    const label = shown || (g ? (/^[A-Z][a-z][^A-Z0-9]*$/.test(g.term) ? g.term[0].toLowerCase() + g.term.slice(1) : g.term) : id);
    return g ? `<button type="button" class="term" data-term="${key}">${label}</button>` : label;
  });
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  s = s.replace(/\[([^\]]+)\]\((#\/[a-z0-9\/-]+)\)/g, '<a href="$2">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>').replace(/`([^`]+)`/g, '<code>$1</code>');
  return s;
}
export const R = (tag, cls, str) => h(tag, { class: cls || null, html: rich(str) });

// One shared tooltip for chart marks: any element with data-tip.
let tipEl;
export function initTips() {
  tipEl = h('div', { class: 'tip', role: 'status' }); document.body.append(tipEl);
  const show = (t, x, y) => { tipEl.textContent = t.getAttribute('data-tip'); tipEl.classList.add('on');
    const r = tipEl.getBoundingClientRect(); let lx = x + 14, ly = y + 14;
    if (lx + r.width > innerWidth - 8) lx = x - r.width - 10; if (ly + r.height > innerHeight - 8) ly = y - r.height - 10;
    tipEl.style.left = Math.max(8, lx) + 'px'; tipEl.style.top = Math.max(8, ly) + 'px'; };
  const hide = () => tipEl.classList.remove('on');
  document.addEventListener('pointermove', (e) => { const t = e.target.closest && e.target.closest('[data-tip]'); if (t) show(t, e.clientX, e.clientY); else hide(); });
  document.addEventListener('focusin', (e) => { const t = e.target.closest && e.target.closest('[data-tip]'); if (t) { const r = t.getBoundingClientRect(); show(t, r.left + r.width / 2, r.top); } });
  document.addEventListener('focusout', hide);
}

// Glossary popover on any .term button.
let popEl;
export function initTerms() {
  const close = () => { if (popEl) { popEl.remove(); popEl = null; } };
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.term');
    if (!b) { if (popEl && !e.target.closest('.pop')) close(); return; }
    close(); const g = ctx.glossary[b.dataset.term]; if (!g) return;
    popEl = h('div', { class: 'pop', role: 'dialog', 'aria-label': g.term }, h('b', null, g.term), h('div', { html: rich(g.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, id, w) => w || (ctx.glossary[id] ? ctx.glossary[id].term.toLowerCase() : id.replace(/-/g, ' ')))) }),
      g.see ? h('div', { class: 'small muted', style: { marginTop: '6px' } }, 'See also: ' + g.see.map((k) => (ctx.glossary[k] ? ctx.glossary[k].term : k)).join(', ')) : null);
    document.body.append(popEl);
    const r = b.getBoundingClientRect(); const pr = popEl.getBoundingClientRect();
    let left = r.left + scrollX; if (left + pr.width > scrollX + innerWidth - 16) left = scrollX + innerWidth - pr.width - 16;
    let top = r.bottom + scrollY + 8; if (r.bottom + pr.height + 16 > innerHeight) top = r.top + scrollY - pr.height - 8;
    popEl.style.left = Math.max(8, left) + 'px'; popEl.style.top = Math.max(8, top) + 'px';
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  addEventListener('hashchange', close);
}

export const initials = (name) => (name || 'You').trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export { fmt };
