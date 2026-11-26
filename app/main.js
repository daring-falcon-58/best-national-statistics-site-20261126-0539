// main.js — one job: run the site in the browser.
// Routing (hash links, one page per section), the chart switchers, the
// province search and sort, the sector donut/table toggle, CSV downloads
// and the light/dark theme. Every control on the site is wired here, and
// every one of them does what its label says — there is no dead control.
import { PAGES } from './views.js';
import { chartState } from './charts.js';

const pageEl = document.getElementById('page');
const navEl = document.getElementById('main-nav');

// Phones get the compact chart layout (bigger type, fewer labels) so the
// charts stay readable when the SVG scales down to the screen width.
function applyViewport() {
  const compact = window.innerWidth < 640;
  if (compact !== chartState.compact) {
    chartState.compact = compact;
    return true;
  }
  return false;
}
applyViewport();
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { if (applyViewport()) render(); }, 200);
});

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return PAGES[hash] ? hash : 'overview';
}

function render() {
  const route = currentRoute();
  const page = PAGES[route];
  pageEl.innerHTML = page.render();
  document.title = `${page.title} — NusaData · Statistik Indonesia`;
  navEl.querySelectorAll('a').forEach((a) => {
    const on = a.getAttribute('href') === `#/${route}`;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  wireControls();
}

// --- Chart switchers: one group of buttons swaps one group of panels ------
function wireSwitchers() {
  document.querySelectorAll('[data-switcher]').forEach((group) => {
    group.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = group.closest('.panel');
        group.querySelectorAll('button').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', String(on));
        });
        panel.querySelectorAll('[data-chart-panel]').forEach((p) => {
          p.hidden = p.dataset.chartPanel !== btn.dataset.chart;
        });
      });
    });
  });
}

// --- Provinces: live search, two sorts, CSV download -----------------------
function wireProvinces() {
  const table = document.getElementById('prov-table');
  if (!table) return;
  const rows = Array.from(table.querySelectorAll('tbody tr'));
  const search = document.getElementById('prov-search');
  const popOf = (r) => parseFloat(r.children[2].textContent.replace(',', ''));
  const nameOf = (r) => r.dataset.name;

  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    rows.forEach((r) => { r.style.display = nameOf(r).includes(q) ? '' : 'none'; });
  });
  document.getElementById('prov-sort-pop').addEventListener('click', () => {
    rows.sort((a, b) => popOf(b) - popOf(a)).forEach((r) => table.querySelector('tbody').appendChild(r));
  });
  document.getElementById('prov-sort-name').addEventListener('click', () => {
    rows.sort((a, b) => nameOf(a).localeCompare(nameOf(b))).forEach((r) => table.querySelector('tbody').appendChild(r));
  });
  document.getElementById('prov-csv').addEventListener('click', () => {
    downloadCsv('provinces-2020-census.csv', [['Province', 'Capital', 'People (millions)', 'Share of Indonesia (%)'],
      ...rows.map((r) => Array.from(r.children).map((c) => c.textContent.trim()))]);
  });
}

// --- Economy: sector donut/table toggle and CSV -----------------------------
function wireSectors() {
  const toggle = document.getElementById('sector-toggle');
  if (!toggle) return;
  const donut = document.getElementById('sector-donut');
  const table = document.getElementById('sector-table');
  toggle.addEventListener('click', () => {
    const showingTable = donut.hidden;
    donut.hidden = !showingTable;
    table.hidden = showingTable;
    toggle.textContent = showingTable ? 'Show as chart' : 'Show as table';
    toggle.setAttribute('aria-pressed', String(!showingTable));
  });
  document.getElementById('sector-csv').addEventListener('click', () => {
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    downloadCsv('gdp-by-sector-2024.csv', [['Sector', 'Share of GDP (%)', 'Rp trillion'],
      ...rows.map((r) => Array.from(r.children).map((c) => c.textContent.trim()))]);
  });
}

function downloadCsv(filename, rows) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

// --- Theme: light/dark, remembered on this device ---------------------------
function wireTheme() {
  const btn = document.getElementById('theme-toggle');
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('nusadata-theme', next); } catch { /* private mode: theme just lasts the visit */ }
    btn.textContent = next === 'dark' ? '☀ Light' : '◐ Dark';
    btn.setAttribute('aria-pressed', String(next === 'dark'));
  });
}

function wireControls() {
  wireSwitchers();
  wireProvinces();
  wireSectors();
}

window.addEventListener('hashchange', render);
wireTheme();
render();
