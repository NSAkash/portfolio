import '@fontsource-variable/space-grotesk';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import './style.css';
import { site, metrics, groups, projects, experience, skills } from './data.js';
import { startMotion } from './motion.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const kindLabel = { client: 'Client', own: 'My brand', site: 'Website', concept: 'Concept' };

// ---------- static content ----------
// Each phrase stays on one line, so the headline only wraps at the dots.
const hlParts = site.headline.split(' · ');
const hlHTML = hlParts.map((p, i) => `<span class="hl-part">${esc(p)}${i < hlParts.length - 1 ? ' ·' : ''}</span>`).join(' ');
$$('[data-headline]').forEach((el) => (el.innerHTML = hlHTML));
$('[data-subline]').textContent = site.subline;
$('[data-tags]').innerHTML = site.tags.map((t) => `<li>${esc(t)}</li>`).join('');
$('[data-location]').textContent = site.location;
$('[data-year]').textContent = new Date().getFullYear();

$('[data-metrics]').innerHTML = metrics
  .map((m) => `<button class="metric" type="button" data-open="${m.project}">
      <span class="metric-value">${esc(m.value)}</span>
      <span class="metric-label">${esc(m.label)}</span>
    </button>`)
  .join('');

$('[data-timeline]').innerHTML = experience
  .map((e) => `<li><p class="when">${esc(e.when)}</p><div><h3>${esc(e.role)}</h3><p class="where">${esc(e.where)}</p><p>${esc(e.text)}</p></div></li>`)
  .join('');

$('[data-skills]').innerHTML = skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

const actions = [`<a class="btn btn-main" href="${site.linkedin}" target="_blank" rel="noopener">Message me on LinkedIn</a>`];
if (site.email?.length === 2) {
  const addr = site.email.join(String.fromCharCode(64));
  actions.push(`<a class="btn" href="mailto:${esc(addr)}">Email ${esc(addr)}</a>`);
}
if (site.cvUrl) actions.push(`<a class="btn" href="${esc(site.cvUrl)}" download>Download CV (PDF)</a>`);
$('[data-actions]').innerHTML = actions.join('');

// ---------- work tabs + cards ----------
const usedGroups = groups.filter((g) => projects.some((p) => p.group === g.id));
const tabs = $('[data-tabs]');
tabs.innerHTML = usedGroups
  .map((g, i) => `<button role="tab" type="button" id="tab-${g.id}" aria-selected="${i === 0}" aria-controls="cards" tabindex="${i === 0 ? 0 : -1}" data-group="${g.id}">${esc(g.label)}</button>`)
  .join('');
const cardsEl = $('[data-cards]');
cardsEl.id = 'cards';
cardsEl.setAttribute('role', 'tabpanel');

function renderCards(group) {
  cardsEl.setAttribute('aria-labelledby', `tab-${group}`);
  cardsEl.innerHTML = projects
    .filter((p) => p.group === group)
    .map((p) => `<li><button class="card" type="button" data-open="${p.id}">
        ${p.kind === 'concept' && p.images ? `<img class="card-shot" src="${p.images[0].src}" alt="" loading="lazy" width="1600" height="1000" />` : ''}
        <span class="card-kind kind-${p.kind}">${kindLabel[p.kind]}</span>
        <span class="card-metric">${esc(p.metric)}</span>
        <span class="card-metric-label">${esc(p.metricLabel)}</span>
        <span class="card-title">${esc(p.title)}</span>
        <span class="card-period">${esc(p.period)}</span>
      </button></li>`)
    .join('');
}
function selectTab(btn) {
  $$('[role=tab]', tabs).forEach((b) => { const on = b === btn; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  renderCards(btn.dataset.group);
}
tabs.addEventListener('click', (e) => { const b = e.target.closest('[role=tab]'); if (b) selectTab(b); });
tabs.addEventListener('keydown', (e) => {
  const list = $$('[role=tab]', tabs); const i = list.indexOf(document.activeElement);
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const n = list[(i + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length];
    n.focus(); selectTab(n);
  }
});
renderCards(usedGroups[0].id);

// ---------- case study dialog ----------
const dialog = $('#case');
function chartSVG(data, caption) {
  const max = Math.max(...data.map((d) => d[1]));
  const w = 640, h = 220, bw = w / data.length;
  const bars = data.map(([lab, v], i) => {
    const bh = (v / max) * (h - 40);
    const hi = lab === 'Feb 25' || lab === 'Aug 25';
    return `<g><rect x="${i * bw + 4}" y="${h - 22 - bh}" width="${bw - 8}" height="${bh}" rx="2" class="${hi ? 'bar bar-hi' : 'bar'}"><title>${lab}: BDT ${v}</title></rect>
      <text x="${i * bw + bw / 2}" y="${h - 6}" text-anchor="middle" class="bar-lab">${lab}</text>
      ${hi ? `<text x="${i * bw + bw / 2}" y="${h - 28 - bh}" text-anchor="middle" class="bar-val">${v}</text>` : ''}</g>`;
  }).join('');
  return `<figure class="chart"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(caption)}">${bars}</svg><figcaption>${esc(caption)}</figcaption></figure>`;
}
export function openCase(id) {
  const p = projects.find((x) => x.id === id);
  if (!p) return;
  $('[data-case]', dialog).innerHTML = `
    <p class="case-meta"><span class="card-kind kind-${p.kind}">${kindLabel[p.kind]}</span> ${esc(p.period)}</p>
    <h2 id="case-title">${esc(p.title)}</h2>
    <p class="case-metric"><span>${esc(p.metric)}</span> ${esc(p.metricLabel)}</p>
    <div class="case-steps">
      <section><h3>Problem</h3><p>${esc(p.problem)}</p></section>
      <section><h3>Strategy</h3><p>${esc(p.strategy)}</p></section>
      <section><h3>Execution</h3><p>${esc(p.execution)}</p></section>
      <section><h3>Results</h3><ul>${p.results.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
    </div>
    ${p.url ? `<p class="case-links"><a class="btn btn-main" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.urlLabel || 'Open the live site')}</a>${p.repo ? `<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">See the code</a>` : ''}</p>` : ''}
    ${p.chart ? chartSVG(p.chart, p.chartCaption) : ''}
    ${(p.images || []).map((im) => `<figure class="proof"><img src="${im.src}" alt="${esc(im.alt)}" loading="lazy" /></figure>`).join('')}
    ${p.note ? `<p class="fine">${esc(p.note)}</p>` : ''}`;
  dialog.showModal();
  dialog.scrollTop = 0;
}
document.addEventListener('click', (e) => { const t = e.target.closest('[data-open]'); if (t) openCase(t.dataset.open); });
$('.case-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
window.openCase = openCase;

// ---------- 3D orbit: only on capable, wide screens without reduced motion ----------
function canOrbit() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!matchMedia('(min-width: 900px) and (pointer: fine)').matches) return false;
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
if (canOrbit()) {
  import('./orbit.js').then((m) => m.startOrbit({ projects, openCase })).catch((err) => console.warn('Orbit unavailable, using flat layout', err));
}

// ---------- scroll polish (Lenis, heading reveals, progress line, wavy divider) ----------
startMotion();
