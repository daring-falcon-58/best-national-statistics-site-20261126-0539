// views.js — one job: turn data.js into the HTML of each page.
// Every page is a function of the data; the router in main.js picks which
// one to show. Every figure on a page is followed by its source and year,
// because a statistics site that hides its sources is a poster, not a source.
import { KPIS, POPULATION, ECONOMY, HEALTH, EDUCATION, SOURCES, RELEASES, META } from './data.js';
import { lineChart, barChart, donutChart, donutLegend, statBlock, sourceLine } from './charts.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (n, d = 1) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

function kpiGrid() {
  return `<section class="kpis" aria-label="Headline indicators">` +
    KPIS.map((k) => `<a class="kpi" href="${k.href}"><div class="kpi-label">${esc(k.label)}</div><div class="kpi-value">${esc(k.value)}</div><div class="kpi-sub">${esc(k.sub)}</div><div class="kpi-change">${esc(k.change)}</div><div class="kpi-src">${esc(k.source)}</div></a>`).join('') +
    `</section>`;
}

function switcher(id, options, current) {
  return `<div class="switcher" role="group" aria-label="Choose chart" data-switcher="${id}">` +
    options.map((o) => `<button type="button" data-chart="${o.key}" class="${o.key === current ? 'on' : ''}" aria-pressed="${o.key === current}">${esc(o.label)}</button>`).join('') +
    `</div>`;
}

export function viewOverview() {
  return `
  <section class="hero">
    <p class="eyebrow">Republic of Indonesia · 38 provinces · 17,508 islands</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The country's official statistics, in one place: how many people live here, what the economy makes, how long people live and how far they get in school. Every figure names its publisher and year — check any of them against the source.</p>
    <p class="vintage">${esc(META.vintage)}</p>
  </section>
  ${kpiGrid()}
  <section class="panel">
    <div class="panel-head"><h2>Sixty years of growth, in three charts</h2>${switcher('featured', [{ key: 'pop', label: 'Population' }, { key: 'gdp', label: 'GDP ($bn)' }, { key: 'growth', label: 'GDP growth (%)' }], 'pop')}</div>
    <div data-chart-panel="pop">${lineChart(POPULATION.census, { label: 'Population of Indonesia, census years and 2024', decimals: 1 })}${sourceLine(POPULATION.censusSource)}</div>
    <div data-chart-panel="gdp" hidden>${lineChart(ECONOMY.gdpNominal, { label: 'Nominal GDP of Indonesia in billion US dollars', decimals: 0, color: '#0f766e' })}${sourceLine(ECONOMY.gdpSource)}</div>
    <div data-chart-panel="growth" hidden>${lineChart(ECONOMY.growth, { label: 'Real GDP growth of Indonesia, percent per year', decimals: 2, color: '#b98a1d' })}${sourceLine('BPS, real GDP growth 2015–2024.')}</div>
    <p class="note">Population note: ${esc(POPULATION.worldBankNote)}</p>
  </section>
  <section class="panel">
    <h2>At a glance</h2>
    <div class="facts">${POPULATION.facts.map((f) => statBlock(f.label, f.value, '', f.source)).join('')}</div>
  </section>
  <section class="panel">
    <h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span><span class="rel-text">${esc(r.text)}</span><span class="rel-src">${esc(r.source)}</span></li>`).join('')}</ul>
    <p class="note">New here? Start with <a href="#/population">Population</a>, <a href="#/economy">Economy</a>, <a href="#/health">Health</a> or <a href="#/education">Education</a> — each page carries its own charts, tables and sources.</p>
  </section>`;
}

export function viewPopulation() {
  const regions = POPULATION.regions.map((r) => ({ name: r.name, value: r.value }));
  return `
  <section class="hero slim"><p class="eyebrow">Population</p><h1>281.6 million people</h1>
  <p class="lede">The world's 4th most populous country. Java alone holds 55.6% of everyone — 158 million people on one island.</p></section>
  <section class="panel"><h2>Population, 1990–2024</h2>
    ${lineChart(POPULATION.census, { label: 'Population of Indonesia in millions, 1990 to 2024', decimals: 1 })}
    ${sourceLine(POPULATION.censusSource)}
    <p class="note">${esc(POPULATION.worldBankNote)}</p>
  </section>
  <section class="panel"><h2>Where people live</h2>
    ${barChart(regions, { label: 'Population by geographical unit in millions, mid-2025', unit: 'm', decimals: 2, colors: ['#b4232a', '#16233a', '#0f766e', '#b98a1d', '#4a6b8a', '#7a9e7e', '#8a5a83'] })}
    ${sourceLine(POPULATION.regionsSource)}
    <table class="data"><thead><tr><th>Region</th><th class="num">People (millions)</th><th class="num">Share of Indonesia</th></tr></thead><tbody>
    ${POPULATION.regions.map((r) => `<tr><td>${esc(r.name)}</td><td class="num">${fmt(r.value, 2)}</td><td class="num">${fmt(r.share, 1)}%</td></tr>`).join('')}
    </tbody></table>
  </section>
  <section class="panel"><div class="panel-head"><h2>Ten largest provinces</h2>
    <div class="table-tools"><label>Search <input type="search" id="prov-search" placeholder="Type a province…" aria-label="Search provinces"></label>
    <button type="button" id="prov-sort-pop" class="tool-btn">Sort: largest first</button>
    <button type="button" id="prov-sort-name" class="tool-btn">Sort: A–Z</button>
    <button type="button" id="prov-csv" class="tool-btn">Download CSV</button></div></div>
    <table class="data" id="prov-table"><thead><tr><th>Province</th><th>Capital</th><th class="num">People (millions)</th><th class="num">Share of Indonesia</th></tr></thead><tbody>
    ${POPULATION.provinces.map((p) => `<tr data-name="${esc(p.name.toLowerCase())}"><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt((p.pop / 281.6) * 100, 1)}%</td></tr>`).join('')}
    </tbody></table>
    ${sourceLine('BPS, 2020 Population Census.')}
    <p class="note">${esc(POPULATION.provincesNote)}</p>
  </section>`;
}

export function viewEconomy() {
  return `
  <section class="hero slim"><p class="eyebrow">Economy</p><h1>A $1.40 trillion economy</h1>
  <p class="lede">Southeast Asia's largest economy, 16th in the world — growing about 5% a year, with inflation at 1.57% and unemployment at 4.91%.</p></section>
  <section class="panel"><div class="panel-head"><h2>GDP, growth and prices</h2>${switcher('econ', [{ key: 'gdp', label: 'GDP ($bn)' }, { key: 'growth', label: 'Growth (%)' }, { key: 'cpi', label: 'Inflation (%)' }], 'gdp')}</div>
    <div data-chart-panel="gdp">${lineChart(ECONOMY.gdpNominal, { label: 'Nominal GDP in billion US dollars, 2015 to 2024', decimals: 0, color: '#0f766e' })}${sourceLine(ECONOMY.gdpSource)}</div>
    <div data-chart-panel="growth" hidden>${lineChart(ECONOMY.growth, { label: 'Real GDP growth, percent per year, 2015 to 2024', decimals: 2, color: '#b98a1d' })}${sourceLine('BPS, real GDP growth 2015–2024. The 2020 dip (−2.07%) is the COVID-19 contraction.')}</div>
    <div data-chart-panel="cpi" hidden>${lineChart(ECONOMY.inflation, { label: 'Consumer price inflation, percent per year, 2015 to 2024', decimals: 2 })}${sourceLine('BPS, CPI inflation 2015–2024.')}</div>
    <p class="note">GDP per person: $4,925 (World Bank, 2024) — Rp78.62 million (BPS, 2024). In purchasing-power terms: $4.66 trillion, $16,448 per person.</p>
  </section>
  <section class="panel"><div class="panel-head"><h2>What the economy makes</h2>
    <div class="table-tools"><button type="button" id="sector-toggle" class="tool-btn" aria-pressed="false">Show as table</button>
    <button type="button" id="sector-csv" class="tool-btn">Download CSV</button></div></div>
    <div id="sector-donut"><div class="donut-wrap">${donutChart(ECONOMY.sectors.filter((s) => s.share >= 1.9), { label: 'Share of GDP by sector, 2024' })}${donutLegend(ECONOMY.sectors.filter((s) => s.share >= 1.9))}</div>${sourceLine(ECONOMY.sectorsSource)}</div>
    <div id="sector-table" hidden><table class="data"><thead><tr><th>Sector</th><th class="num">Share of GDP</th><th class="num">Rp trillion</th></tr></thead><tbody>
    ${ECONOMY.sectors.map((s) => `<tr><td>${esc(s.name)}</td><td class="num">${fmt(s.share, 1)}%</td><td class="num">${fmt(s.rp, 1)}</td></tr>`).join('')}
    </tbody></table>${sourceLine(ECONOMY.sectorsSource)}</div>
    <p class="note">The donut shows sectors of 1.9% of GDP or more; the table lists all 17 sectors plus taxes less subsidies, adding to 100.0% (rounding).</p>
  </section>
  <section class="panel"><h2>What the economy spends</h2>
    ${barChart(ECONOMY.expenditure.map((e) => ({ name: e.name, value: e.share, short: e.name.replace(' of goods & services', '').replace(' consumption', '').replace('Non-profit consumption', 'Non-profits').replace('Inventories & discrepancy', 'Inventories') })), { label: 'GDP by expenditure as a share of GDP, 2024', unit: '%', decimals: 1, colors: ['#16233a', '#0f766e', '#b4232a', '#b98a1d', '#4a6b8a', '#7a9e7e', '#8a5a83'] })}
    ${sourceLine(ECONOMY.expenditureSource + ' Imports enter negative; inventories and the statistical discrepancy make up the remaining 6.0%.')}
  </section>
  <section class="panel"><h2>Trade: what Indonesia sells and buys</h2>
    <div class="facts">
      ${statBlock('Exports of goods', '$264.7bn', '2024, +1.0% on 2023', 'World Bank WDI, 2024')}
      ${statBlock('Imports of goods', '$233.7bn', '2024', 'World Bank WDI, 2024')}
      ${statBlock('Trade surplus', '$31.0bn', 'Exports pay for 113% of imports', 'World Bank WDI, 2024')}
      ${statBlock('FDI inflows', '$24.2bn', '2024', 'World Bank WDI, 2024')}
    </div>
    <h3>Biggest trading partners, 2024</h3>
    <table class="data"><thead><tr><th>Partner</th><th class="num">Share of exports</th><th class="num">Share of imports</th></tr></thead><tbody>
    ${ECONOMY.trade.partners.map((p) => `<tr><td>${esc(p.country)}</td><td class="num">${fmt(p.exportShare, 1)}%</td><td class="num">${fmt(p.importShare, 1)}%</td></tr>`).join('')}
    </tbody></table>
    ${sourceLine(ECONOMY.trade.partnersSource)}
    <h3>Biggest export products, 2024</h3>
    <table class="data"><thead><tr><th>Product group</th><th class="num">$ billion</th><th class="num">Share of exports</th></tr></thead><tbody>
    ${ECONOMY.trade.products.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${fmt(p.value, 0)}</td><td class="num">${fmt(p.share, 1)}%</td></tr>`).join('')}
    </tbody></table>
    ${sourceLine(ECONOMY.trade.productsSource)}
  </section>
  <section class="panel"><h2>Jobs and poverty</h2>
    ${lineChart(ECONOMY.unemployment, { label: 'Open unemployment rate, percent of labour force, August each year', decimals: 2, color: '#16233a' })}
    ${sourceLine('BPS, Sakernas August round. August 2024: 4.91%, or 7.47 million people.')}
    ${lineChart(ECONOMY.poverty, { label: 'Poverty rate, percent of population, September each year', decimals: 2, color: '#b4232a' })}
    ${sourceLine('BPS, September round. ' + ECONOMY.povertyNote)}
  </section>`;
}

export function viewHealth() {
  return `
  <section class="hero slim"><p class="eyebrow">Health</p><h1>Living longer, growing taller</h1>
  <p class="lede">Life expectancy is 74.15 years and still rising; stunting in under-fives has fallen from 37.2% (2013) to 19.8% (2024). Infant deaths are at their lowest on record.</p></section>
  <section class="panel"><div class="panel-head"><h2>How long people live</h2>${switcher('health', [{ key: 'life', label: 'Life expectancy' }, { key: 'stunt', label: 'Stunting (%)' }], 'life')}</div>
    <div data-chart-panel="life">${lineChart(HEALTH.lifeExpectancy, { label: 'Life expectancy at birth in years, 2020 to 2025', decimals: 2, color: '#0f766e' })}${sourceLine(HEALTH.lifeSource)}</div>
    <div data-chart-panel="stunt" hidden>${lineChart(HEALTH.stunting, { label: 'Stunting among children under five, percent, 2013 to 2024', decimals: 1, color: '#b4232a' })}${sourceLine(HEALTH.stuntingSource)}</div>
  </section>
  <section class="panel"><h2>Survival and care</h2>
    <div class="facts">${HEALTH.mortality.map((m) => statBlock(m.label, m.value, m.unit, m.source)).join('')}</div>
    <p class="note">Infant mortality 15.2 per 1,000 live births (2024) is the lowest in the 73-year UN series. Under-5 mortality fell from 224.5 in 1960 to 17.7 in 2024 (World Bank).</p>
  </section>`;
}

export function viewEducation() {
  return `
  <section class="hero slim"><p class="eyebrow">Education &amp; human development</p><h1>More schooling, every year</h1>
  <p class="lede">The average adult has 9.07 years of schooling, up from 8.48 in 2020; children can now expect 13.30 years. The Human Development Index reached 75.90 in 2025.</p></section>
  <section class="panel"><div class="panel-head"><h2>Human development</h2>${switcher('edu', [{ key: 'hdi', label: 'HDI (0–100)' }, { key: 'mys', label: 'Mean schooling (yrs)' }, { key: 'eys', label: 'Expected schooling (yrs)' }], 'hdi')}</div>
    <div data-chart-panel="hdi">${lineChart(EDUCATION.hdi, { label: 'Human Development Index, BPS 0 to 100 scale, 2020 to 2025', decimals: 2, color: '#16233a' })}${sourceLine(EDUCATION.hdiSource)}</div>
    <div data-chart-panel="mys" hidden>${lineChart(EDUCATION.meanSchooling, { label: 'Mean years of schooling, age 25 and over, 2020 to 2025', decimals: 2, color: '#0f766e' })}${sourceLine('BPS, mean years of schooling 2020–2025.')}</div>
    <div data-chart-panel="eys" hidden>${lineChart(EDUCATION.expectedSchooling, { label: 'Expected years of schooling, age 7 and over, 2020 to 2025', decimals: 2, color: '#b98a1d' })}${sourceLine('BPS, expected years of schooling 2020–2025.')}</div>
  </section>
  <section class="panel"><h2>Reading, writing and getting online</h2>
    <div class="facts">${EDUCATION.facts.map((f) => statBlock(f.label, f.value, '', f.source)).join('')}</div>
    <p class="note">UNDP's international HDI (0–1 scale) is 0.728 for 2023, rank 113 of 193 — the same concept as BPS's 0–100 index, on a different scale. Do not compare the two numbers directly.</p>
  </section>`;
}

export function viewSources() {
  return `
  <section class="hero slim"><p class="eyebrow">Sources &amp; method</p><h1>Where every number comes from</h1>
  <p class="lede">A statistics site is only as good as its sources. Every figure on this site appears below with its publisher, the year it describes, and the exact value used. No number here is estimated by us.</p></section>
  <section class="panel"><h2>How we work</h2>
    <ul class="method">
      <li><strong>Publishers, not aggregators.</strong> Figures come from BPS (Statistics Indonesia), the World Bank, the UN, the Ministry of Health, UNESCO and APJII — the bodies that collect the data.</li>
      <li><strong>Latest complete year.</strong> Most series end in 2024, the latest year fully published when this site was built (26 November 2026). Where a 2025 figure is already published — HDI, life expectancy, schooling — it is shown and labelled 2025.</li>
      <li><strong>Disagreements are shown, not hidden.</strong> BPS counts 281.6 million people in 2024; the World Bank counts 283.5 million. Both are published; the gap is different projection bases. The site headlines the national office and notes the other.</li>
      <li><strong>Shares add up.</strong> The sector table includes taxes less subsidies (4.3%) so it totals 100.0%; the expenditure chart includes inventories and the statistical discrepancy (6.0%) for the same reason.</li>
      <li><strong>Survey breaks are flagged.</strong> The stunting series changes survey between waves (Riskesdas, SSGI, SKI); the trend is real, the decimals are not precise to the tenth.</li>
      <li><strong>No network, no tracking.</strong> This site loads no file from outside itself and sends nothing anywhere. All charts are drawn from the figures on this page.</li>
    </ul>
    <h3>How to cite this site</h3>
    <p class="note">NusaData — Statistik Indonesia, figures as published to 26 November 2026. Cite the original publisher for any single figure (for example: “BPS, 2024”); cite this site only for the selection and presentation.</p>
  </section>
  <section class="panel"><h2>Every figure, with its source</h2>
    <table class="data sources"><thead><tr><th>Figure</th><th>Publisher</th><th>Detail</th></tr></thead><tbody>
    ${SOURCES.map((s) => `<tr><td>${esc(s.figure)}</td><td>${esc(s.publisher)}</td><td>${esc(s.detail)}</td></tr>`).join('')}
    </tbody></table>
  </section>`;
}

export const PAGES = {
  overview: { title: 'Overview', render: viewOverview },
  population: { title: 'Population', render: viewPopulation },
  economy: { title: 'Economy', render: viewEconomy },
  health: { title: 'Health', render: viewHealth },
  education: { title: 'Education', render: viewEducation },
  sources: { title: 'Sources & method', render: viewSources },
};
