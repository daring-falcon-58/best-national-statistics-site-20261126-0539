// data.js — every figure on NusaData, with its source and year.
// One job: hold the numbers. No rendering here; views.js reads this file.
// All figures were checked against their publisher on 2026-11-26. Where two
// publishers disagree (BPS 281.6m people vs World Bank 283.5m), the site says
// so in its note instead of hiding one of them. Nothing here is estimated by
// us: every number names its publisher below, and the Sources page lists
// each figure again with publisher, year and the exact value used.
export const META = {
  country: 'Indonesia',
  countryId: 'IDN',
  siteName: 'NusaData',
  tagline: 'Indonesia in numbers — every figure sourced, every chart drawn from the figures.',
  vintage: 'Figures as published to 26 November 2026. Latest complete year: 2024.',
  updated: '26 November 2026',
};

// Headline indicators for the overview page. value is the display string;
// change is the year-on-year move shown beside it.
export const KPIS = [
  { label: 'Population', value: '281.6m', sub: '4th largest in the world', change: '+1.1% on 2023', source: 'BPS, 2024', href: '#/population' },
  { label: 'GDP', value: '$1.40tr', sub: '16th largest economy', change: '+1.8% on 2023', source: 'World Bank, 2024', href: '#/economy' },
  { label: 'GDP per person', value: '$4,925', sub: 'Rp78.62 million', change: '+$194 on 2023', source: 'World Bank / BPS, 2024', href: '#/economy' },
  { label: 'Real GDP growth', value: '5.03%', sub: '2023: 5.05%', change: '5th straight year near 5%', source: 'BPS, 2024', href: '#/economy' },
  { label: 'Inflation (CPI)', value: '1.57%', sub: '2023: 2.61%', change: 'Lowest since 2020', source: 'BPS, 2024', href: '#/economy' },
  { label: 'Unemployment', value: '4.91%', sub: '7.47 million people', change: 'Aug 2024, down from 5.32%', source: 'BPS, Aug 2024', href: '#/economy' },
  { label: 'Poverty rate', value: '8.57%', sub: '24.06 million people', change: 'Lowest ever recorded', source: 'BPS, Sep 2024', href: '#/economy' },
  { label: 'Human Development Index', value: '75.02', sub: 'UNDP: 0.728 (rank 113 of 193)', change: '+0.63 on 2023', source: 'BPS 2024 / UNDP 2023', href: '#/education' },
];

// --- Population -------------------------------------------------------------
export const POPULATION = {
  census: [ // population in millions; census years, plus the 2024 BPS estimate
    { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 },
    { year: 2010, value: 237.6 }, { year: 2020, value: 270.2 },
    { year: 2024, value: 281.6 },
  ],
  censusSource: 'BPS censuses 1990–2020; BPS mid-year estimate 2024.',
  // World Bank's 2024 population is 283.5m; the 1.9m gap is methodology
  // (BPS projects from the 2020 census, the Bank from UN projections).
  // We headline the national office's figure and note the Bank's here.
  worldBankNote: 'World Bank WDI puts 2024 population at 283.5 million; the gap to the BPS 281.6 million is different projection bases, not an error in either.',
  facts: [
    { label: 'Land area', value: '1,904,569 km²', source: 'World Bank, 2023' },
    { label: 'Islands', value: '17,508', source: 'BPS' },
    { label: 'Provinces', value: '38', source: 'BPS, 2024' },
    { label: 'Regencies & cities', value: '514', source: 'BPS, 2024' },
    { label: 'Population density', value: '148 per km²', source: 'BPS / World Bank, 2024' },
    { label: 'Median age', value: '29.8 years', source: 'UN World Population Prospects, 2023' },
    { label: 'Capital', value: 'Jakarta', source: 'Nusantara is being built as the new capital (Law 3/2022)' },
  ],
  // Share of the national population by geographical unit, mid-2025 (BPS).
  regions: [
    { name: 'Java', value: 158.08, share: 55.6 },
    { name: 'Sumatra', value: 62.26, share: 21.9 },
    { name: 'Sulawesi', value: 21.04, share: 7.4 },
    { name: 'Kalimantan', value: 17.95, share: 6.3 },
    { name: 'Nusa Tenggara', value: 15.94, share: 5.6 },
    { name: 'Papua', value: 5.82, share: 2.0 },
    { name: 'Maluku', value: 3.34, share: 1.2 },
  ],
  regionsSource: 'BPS mid-2025 estimates; national total 284.44 million.',
  // Ten largest provinces, 2020 Population Census (BPS), millions.
  provinces: [
    { name: 'West Java', pop: 48.27, capital: 'Bandung' },
    { name: 'East Java', pop: 40.67, capital: 'Surabaya' },
    { name: 'Central Java', pop: 36.52, capital: 'Semarang' },
    { name: 'North Sumatra', pop: 14.80, capital: 'Medan' },
    { name: 'Banten', pop: 11.90, capital: 'Serang' },
    { name: 'Jakarta', pop: 10.56, capital: 'Jakarta' },
    { name: 'South Sulawesi', pop: 9.07, capital: 'Makassar' },
    { name: 'Lampung', pop: 9.01, capital: 'Bandar Lampung' },
    { name: 'South Sumatra', pop: 8.47, capital: 'Palembang' },
    { name: 'Riau', pop: 6.39, capital: 'Pekanbaru' },
  ],
  provincesNote: '2020 Census counts. BPS mid-2025 estimates put West Java at 50.76 million and the national total at 284.44 million.',
};

// --- Economy ---------------------------------------------------------------
export const ECONOMY = {
  gdpNominal: [ // $ billion, current US$, World Bank WDI
    { year: 2015, value: 860.7 }, { year: 2016, value: 931.9 },
    { year: 2017, value: 1015.6 }, { year: 2018, value: 1042.3 },
    { year: 2019, value: 1119.1 }, { year: 2020, value: 1059.6 },
    { year: 2021, value: 1186.1 }, { year: 2022, value: 1319.1 },
    { year: 2023, value: 1371.2 }, { year: 2024, value: 1396.3 },
  ],
  gdpSource: 'World Bank, World Development Indicators (GDP, current US$).',
  growth: [ // real GDP growth, % per year, BPS
    { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
    { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
    { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
    { year: 2021, value: 3.69 }, { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
  ],
  inflation: [ // CPI inflation, % per year, BPS
    { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
    { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
  ],
  // GDP by sector, % of GDP, 2024 (BPS). Shares sum to 95.7%; the remaining
  // 4.3% is taxes less subsidies on products, shown as its own row so the
  // table adds to 100.0 instead of quietly dropping a slice.
  sectors: [
    { name: 'Manufacturing', share: 19.0, rp: 4202.9 },
    { name: 'Wholesale & retail trade', share: 13.1, rp: 2893.3 },
    { name: 'Agriculture, forestry & fishing', share: 12.6, rp: 2791.7 },
    { name: 'Construction', share: 10.1, rp: 2233.5 },
    { name: 'Mining & quarrying', share: 9.2, rp: 2026.6 },
    { name: 'Transportation & storage', share: 6.1, rp: 1358.1 },
    { name: 'Information & communication', share: 4.3, rp: 960.0 },
    { name: 'Financial & insurance', share: 4.2, rp: 922.8 },
    { name: 'Public administration & defence', share: 3.0, rp: 673.5 },
    { name: 'Education', share: 2.8, rp: 621.4 },
    { name: 'Accommodation & food services', share: 2.6, rp: 583.9 },
    { name: 'Real estate', share: 2.4, rp: 520.7 },
    { name: 'Other services', share: 2.1, rp: 454.3 },
    { name: 'Business services', share: 1.9, rp: 424.2 },
    { name: 'Health & social work', share: 1.3, rp: 278.2 },
    { name: 'Electricity & gas', share: 1.0, rp: 227.5 },
    { name: 'Water supply & waste', share: 0.1, rp: 14.3 },
    { name: 'Taxes less subsidies on products', share: 4.3, rp: 952.1 },
  ],
  sectorsSource: 'BPS GDP by industry 2024 (Rp22,139.0 trillion total). Sector rupiah values as published; shares are each value ÷ total.',
  // GDP by expenditure, % of GDP, 2024 (BPS). Imports enter negative; the
  // 6.0% remainder is change in inventories plus the statistical discrepancy.
  expenditure: [
    { name: 'Household consumption', share: 54.0 },
    { name: 'Fixed investment', share: 29.1 },
    { name: 'Exports of goods & services', share: 22.3 },
    { name: 'Government consumption', share: 7.7 },
    { name: 'Non-profit consumption', share: 1.4 },
    { name: 'Inventories & discrepancy', share: 6.0 },
    { name: 'Imports of goods & services', share: -20.5 },
  ],
  expenditureSource: 'BPS GDP by expenditure 2024.',
  trade: {
    exports: 264.7, imports: 233.7, balance: 31.0,
    source: 'World Bank WDI merchandise trade, 2024 (current US$ billion).',
    partners: [
      { country: 'China', exportShare: 23.6, importShare: 31.4 },
      { country: 'United States', exportShare: 10.4, importShare: 5.2 },
      { country: 'Japan', exportShare: 7.7, importShare: 5.5 },
      { country: 'India', exportShare: 6.9, importShare: 3.7 },
      { country: 'Singapore', exportShare: 4.9, importShare: 7.2 },
    ],
    partnersSource: 'Indonesia customs / UN Comtrade partner shares, 2024.',
    products: [
      { name: 'Mineral fuels & oils', value: 61, share: 20.5 },
      { name: 'Base metals', value: 45, share: 15.2 },
      { name: 'Vegetable products', value: 34, share: 11.4 },
      { name: 'Machinery & electronics', value: 29, share: 9.7 },
    ],
    productsSource: 'UN Comtrade BACI reconciled export values, 2024 ($ billion). BACI totals ($296bn) run above customs totals; shares are of the BACI total.',
  },
  fdi: { value: 24.2, source: 'World Bank WDI, net FDI inflows 2024 ($ billion).' },
  unemployment: [ // open unemployment rate, % of labour force, August, BPS
    { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
  poverty: [ // % of population below the national poverty line, September, BPS
    { year: 2018, value: 9.66 }, { year: 2019, value: 9.22 },
    { year: 2020, value: 10.19 }, { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 },
  ],
  povertyNote: 'September 2024: 24.06 million people below the line of Rp595,242 per person per month (BPS). Gini ratio 0.381, September 2024 (BPS).',
};

// --- Health -----------------------------------------------------------------
export const HEALTH = {
  lifeExpectancy: [ // years at birth, BPS
    { year: 2020, value: 73.37 }, { year: 2021, value: 73.46 },
    { year: 2022, value: 73.70 }, { year: 2023, value: 73.93 },
    { year: 2024, value: 74.15 }, { year: 2025, value: 74.47 },
  ],
  lifeSource: 'BPS. UNDP (Human Development Report 2025, 2023 data) gives 71.1 years on a different method; the World Bank gives 71.3 for 2024. BPS is the national series and is what the chart shows.',
  stunting: [ // % of children under five stunted, Ministry of Health
    { year: 2013, value: 37.2 }, { year: 2018, value: 30.8 },
    { year: 2019, value: 27.7 }, { year: 2021, value: 24.4 },
    { year: 2022, value: 21.6 }, { year: 2023, value: 21.5 },
    { year: 2024, value: 19.8 },
  ],
  stuntingSource: 'Ministry of Health: Riskesdas 2013/2018, SSGI 2019–2024 (2023: SKI). Survey methods changed between waves; the direction, not the decimal, is the story.',
  mortality: [
    { label: 'Infant mortality', value: '15.2', unit: 'per 1,000 live births', source: 'UN IGME / World Bank, 2024' },
    { label: 'Under-5 mortality', value: '17.7', unit: 'per 1,000 live births', source: 'World Bank, 2024' },
    { label: 'Maternal mortality', value: '140', unit: 'per 100,000 live births', source: 'UN, 2023' },
    { label: 'Births in a health facility', value: '90.0%', unit: 'of births', source: 'SKI, Ministry of Health, 2023' },
    { label: 'Health spending', value: '2.7%', unit: 'of GDP', source: 'WHO / World Bank, 2023' },
  ],
};

// --- Education --------------------------------------------------------------
export const EDUCATION = {
  hdi: [ // BPS Human Development Index, 0–100 scale
    { year: 2020, value: 72.81 }, { year: 2021, value: 73.16 },
    { year: 2022, value: 73.77 }, { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 }, { year: 2025, value: 75.90 },
  ],
  meanSchooling: [ // mean years of schooling, age 25+, BPS
    { year: 2020, value: 8.48 }, { year: 2021, value: 8.54 },
    { year: 2022, value: 8.69 }, { year: 2023, value: 8.77 },
    { year: 2024, value: 8.85 }, { year: 2025, value: 9.07 },
  ],
  expectedSchooling: [ // expected years of schooling, age 7+, BPS
    { year: 2020, value: 12.98 }, { year: 2021, value: 13.08 },
    { year: 2022, value: 13.10 }, { year: 2023, value: 13.15 },
    { year: 2024, value: 13.21 }, { year: 2025, value: 13.30 },
  ],
  hdiSource: 'BPS, Indeks Pembangunan Manusia 2020–2025. UNDP scales the same concept 0–1: 0.728 for 2023, rank 113 of 193 (Human Development Report 2025).',
  facts: [
    { label: 'Adult literacy', value: '96.0%', source: 'UNESCO, 2020' },
    { label: 'Internet users', value: '221.6m (79.5%)', source: 'APJII survey, 2024' },
    { label: 'People who used the internet', value: '72.8%', source: 'BPS Susenas, 2024' },
    { label: 'UNDP expected schooling', value: '13.3 years', source: 'UNDP, 2023 data' },
    { label: 'UNDP mean schooling', value: '8.7 years', source: 'UNDP, 2023 data' },
  ],
};

// --- Sources page: one row per figure family --------------------------------
export const SOURCES = [
  { figure: 'Population 281.6 million (2024)', publisher: 'BPS — Statistics Indonesia', detail: 'Mid-year population estimate, 2024; 2020 Population Census 270.2 million.' },
  { figure: 'Population 283.5 million (2024, World Bank)', publisher: 'World Bank, WDI indicator SP.POP.TOTL', detail: 'UN-based projection; differs from BPS by projection base.' },
  { figure: 'Provincial populations (2020 Census)', publisher: 'BPS, 2020 Population Census', detail: 'West Java 48.27m; East Java 40.67m; Central Java 36.52m; North Sumatra 14.80m; Banten 11.90m; Jakarta 10.56m; South Sulawesi 9.07m; Lampung 9.01m; South Sumatra 8.47m; Riau 6.39m.' },
  { figure: 'Regional shares (mid-2025)', publisher: 'BPS mid-2025 estimates', detail: 'Java 158.08m (55.6%), Sumatra 62.26m, Sulawesi 21.04m, Kalimantan 17.95m, Nusa Tenggara 15.94m, Papua 5.82m, Maluku 3.34m; total 284.44m.' },
  { figure: 'Land area 1,904,569 km²; 17,508 islands; 38 provinces', publisher: 'World Bank (area); BPS (islands, provinces)', detail: 'Density 148 per km² follows from 281.6m ÷ 1,904,569 km².' },
  { figure: 'Median age 29.8 years (2023)', publisher: 'UN World Population Prospects', detail: 'Median age of the population, 2023.' },
  { figure: 'GDP $1,396.3 billion; $4,925 per person (2024)', publisher: 'World Bank, WDI', detail: 'GDP current US$; GDP per capita current US$. PPP: $4.66 trillion, $16,448 per person.' },
  { figure: 'GDP Rp22,139.0 trillion; Rp78.62 million per person (2024)', publisher: 'BPS', detail: 'Nominal GDP and GDP per capita in rupiah, as released February 2025.' },
  { figure: 'Real GDP growth 2015–2024', publisher: 'BPS', detail: '4.88, 5.03, 5.07, 5.17, 5.02, −2.07, 3.69, 5.31, 5.05, 5.03.' },
  { figure: 'CPI inflation 2015–2024', publisher: 'BPS', detail: '3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57.' },
  { figure: 'GDP by sector (2024)', publisher: 'BPS, GDP by industry', detail: 'Manufacturing 19.0%, trade 13.1%, agriculture 12.6%, construction 10.1%, mining 9.2%; full 17-sector table on the Economy page.' },
  { figure: 'GDP by expenditure (2024)', publisher: 'BPS, GDP by expenditure', detail: 'Household consumption 54.0%, fixed investment 29.1%, exports 22.3%, government 7.7%.' },
  { figure: 'Merchandise exports $264.7bn; imports $233.7bn (2024)', publisher: 'World Bank WDI (TX.VAL.MRCH.CD.WT / TM.VAL.MRCH.CD.WT)', detail: 'Surplus $31.0bn. Top partner China: 23.6% of exports, 31.4% of imports (customs).' },
  { figure: 'FDI inflows $24.2 billion (2024)', publisher: 'World Bank WDI', detail: 'Net foreign direct investment inflows, current US$.' },
  { figure: 'Unemployment 4.91% (Aug 2024); series 2020–2024', publisher: 'BPS, Sakernas', detail: 'Open unemployment rate, August round each year; 7.47 million people in Aug 2024.' },
  { figure: 'Poverty 8.57% (Sep 2024); Gini 0.381', publisher: 'BPS, Profil Kemiskinan September 2024', detail: '24.06 million people; poverty line Rp595,242 per person per month.' },
  { figure: 'Life expectancy 74.15 years (2024)', publisher: 'BPS', detail: 'Life expectancy at birth, 2020–2025 series on the Health page. UNDP 71.1 (2023) and World Bank 71.3 (2024) use different methods.' },
  { figure: 'Infant mortality 15.2; under-5 17.7 (2024)', publisher: 'UN IGME via World Bank WDI', detail: 'Deaths per 1,000 live births. Maternal mortality 140 per 100,000 (UN, 2023).' },
  { figure: 'Stunting 19.8% (2024); 37.2% (2013)', publisher: 'Ministry of Health (Riskesdas / SSGI / SKI)', detail: 'Children under five stunted; 2023: 21.5% (SKI).' },
  { figure: 'Health spending 2.7% of GDP (2023)', publisher: 'WHO / World Bank', detail: 'Current health expenditure as a share of GDP.' },
  { figure: 'HDI 75.02 (2024); 75.90 (2025)', publisher: 'BPS, Indeks Pembangunan Manusia', detail: 'BPS 0–100 scale. UNDP 0–1 scale: 0.728, rank 113 of 193 (2023 data).' },
  { figure: 'Mean schooling 9.07 yrs; expected 13.30 yrs (2025)', publisher: 'BPS', detail: 'Mean years (age 25+) and expected years (age 7+) of schooling.' },
  { figure: 'Adult literacy 96.0% (2020)', publisher: 'UNESCO Institute for Statistics', detail: 'Literacy rate, population age 15+.' },
  { figure: 'Internet users 221.56m, 79.5% (2024)', publisher: 'APJII, Survei Internet 2024', detail: 'BPS Susenas 2024 separately reports 72.78% of people used the internet; the two surveys ask the question differently.' },
];

// Latest releases the visitor can act on: what changed, when, where it came from.
export const RELEASES = [
  { date: '5 Nov 2026', text: 'BPS released the 2026 Human Development Index: 76.59, up 0.69 on 2025.', source: 'BPS' },
  { date: '5 Aug 2026', text: 'BPS: poverty fell to 8.07% in March 2026 (22.93 million people).', source: 'BPS' },
  { date: '5 Feb 2025', text: 'BPS: 2024 GDP grew 5.03%; GDP per person Rp78.62 million.', source: 'BPS' },
  { date: '15 Jan 2025', text: 'BPS: poverty 8.57% in September 2024 — the lowest since records began in 1960.', source: 'BPS' },
  { date: '7 Feb 2024', text: 'APJII: 221.56 million internet users, 79.5% of the population.', source: 'APJII' },
];
