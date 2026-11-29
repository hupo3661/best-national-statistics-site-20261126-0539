// America by the Numbers — turning the figures into pages.
//
// One render function per section. Each takes the visitor's page
// state and returns HTML: a heading, headline figures, a chart with
// a table of the same numbers, and a note naming the source. Controls
// are plain buttons, selects and inputs; main.js listens for them.
// Nothing in this file reaches the network.

import {
  CPI_CATEGORIES,
  CPI_INDEX,
  CPI_INFLATION,
  FEDERAL_DEBT,
  FEDERAL_DEFICIT,
  GDP_COMPONENTS,
  INDUSTRY_SHARES,
  JOB_MARKET,
  LIVING_STANDARDS,
  NOMINAL_GDP,
  POPULATION_SERIES,
  REAL_GDP_GROWTH,
  SOURCE_INDEX,
  STATE_POPULATIONS,
  TRADE_BALANCE,
  TRADE_PARTNERS,
  YEAR_LIST,
} from "./data.js";
import { drawBars, drawDonut, drawLine, drawRows } from "./charts.js";

// GDP per person, current dollars, from nominal GDP and population.
export function gdpPerCapita() {
  return YEAR_LIST.map((year, i) =>
    Math.round((NOMINAL_GDP.series[i] * 1e12) / (POPULATION_SERIES.series[i] * 1e6)),
  );
}

export function wholeNumber(n) {
  return Math.round(n).toLocaleString("en-US");
}

export function dollarAmount(n) {
  return "$" + wholeNumber(n);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function citeSource(text) {
  return `<p class="source-line"><strong>Source:</strong> ${escapeHtml(text)}</p>`;
}

function pageIntro(title, intro) {
  return `<div class="page-top"><h1>${escapeHtml(title)}</h1><p class="lede">${intro}</p></div>`;
}

function statTile(tag, value, sub, tone, href) {
  const inner =
    `<div class="stat-label">${escapeHtml(tag)}</div>` +
    `<div class="stat-value">${escapeHtml(value)}</div>` +
    `<p class="stat-sub">${sub}</p>`;
  return `<div class="stat ${tone || ""}">${href ? `<a href="${href}">${inner}</a>` : inner}</div>`;
}

function switchButton(attr, id, label, pressed) {
  return `<button type="button" ${attr}="${id}" aria-pressed="${pressed}">${label}</button>`;
}

// ---------- Overview ----------

export function overviewPage(state) {
  const measure = state.overviewMeasure || "nominal";
  const perHead = gdpPerCapita();
  const tableBody = YEAR_LIST.map((y, i) =>
    `<tr><td>${y}</td><td class="num">$${NOMINAL_GDP.series[i].toFixed(1)}T</td>` +
    `<td class="num">${REAL_GDP_GROWTH.series[i] > 0 ? "+" : ""}${REAL_GDP_GROWTH.series[i].toFixed(1)}%</td>` +
    `<td class="num">${dollarAmount(perHead[i])}</td></tr>`,
  ).join("");
  let figureTitle;
  let figureHtml;
  let figureNote;
  if (measure === "growth") {
    figureTitle = "Real GDP growth, % per year";
    figureHtml = drawBars({
      xValues: YEAR_LIST,
      yValues: REAL_GDP_GROWTH.series,
      title: "Real GDP growth 2015 to 2024",
      label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%",
      color: "#1f7a6b",
      axisLabel: "% change",
    });
    figureNote = "The 2020 fall of 2.2% was the pandemic recession; growth rebounded 6.1% in 2021 and has run at 2.5% to 2.9% since.";
  } else if (measure === "percapita") {
    figureTitle = "GDP per person, current dollars";
    figureHtml = drawLine({
      xValues: YEAR_LIST,
      yValues: perHead,
      title: "GDP per person 2015 to 2024",
      label: (v) => "$" + wholeNumber(v),
      color: "#b7791f",
      axisLabel: "$ per person",
    });
    figureNote = "GDP per person was about $85,800 in 2024 — nominal GDP divided by the 340.1 million population.";
  } else {
    figureTitle = "Nominal GDP, $ trillion";
    figureHtml = drawLine({
      xValues: YEAR_LIST,
      yValues: NOMINAL_GDP.series,
      title: "Nominal GDP 2015 to 2024",
      label: (v) => "$" + v.toFixed(1) + "T",
      color: "#14304d",
      axisLabel: "$ trillion",
    });
    figureNote = "Nominal GDP reached $29.2 trillion in 2024. Real growth — output after inflation — was 2.8%.";
  }
  return `
${pageIntro("America by the Numbers", "The United States in figures — <strong>340.1 million people</strong>, a <strong>$29.2 trillion economy</strong>, and the official statistics behind them, each with its source and year.")}
<div class="stat-grid">
  ${statTile("Population · 2024", "340.1m", "Up <b>+0.98%</b> on 2023 — fastest growth since 2001", "gold", "#/population")}
  ${statTile("GDP · 2024", "$29.2T", "Real growth <b>+2.8%</b> in 2024", "", "#/economy")}
  ${statTile("GDP per person · 2024", "$85,800", "Current dollars, 340.1m people", "", "#/economy")}
  ${statTile("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "green", "#/jobs")}
  ${statTile("Inflation (CPI) · 2024", "2.9%", "Annual average; <b>2.9%</b> in December 2024", "green", "#/prices")}
  ${statTile("Median household income · 2024", "$81,850", "Poverty rate <b>11.1%</b>", "red", "#/methods")}
</div>
<section class="panel">
  <h2>${escapeHtml(figureTitle)}</h2>
  <p class="hint">Switch the measure — the chart and the table change together.</p>
  <div class="toolbar" role="group" aria-label="Choose a measure">
    <span class="toolbar-label">Measure</span>
    <span class="pill-group">${switchButton("data-overview-measure", "nominal", "Nominal GDP", measure === "nominal")}${switchButton("data-overview-measure", "growth", "Real growth", measure === "growth")}${switchButton("data-overview-measure", "percapita", "GDP per person", measure === "percapita")}</span>
  </div>
  <div class="figure-wrap">${figureHtml}</div>
  <p class="figure-note">${escapeHtml(figureNote)}</p>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>United States GDP, 2015–2024 (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="num">Nominal GDP</th><th class="num">Real growth</th><th class="num">GDP per person</th></tr></thead>
    <tbody>${tableBody}</tbody>
  </table>
  </div>
  ${citeSource("Bureau of Economic Analysis, National Income and Product Accounts; population: Census Bureau, Vintage 2024 estimates.")}
</section>
<div class="cols-2">
  <section class="panel">
    <h2>At a glance</h2>
    <ul class="dot-list">
      <li><strong>340.1 million people</strong> on July 1, 2024 — gain 3.3 million in a year, mostly from migration.</li>
      <li><strong>158.3 million payroll jobs</strong> in December 2024; average hourly pay <strong>$35.69</strong>.</li>
      <li><strong>$3.19 trillion exported, $4.11 trillion imported</strong> in 2024; a <strong>$918 billion</strong> deficit.</li>
      <li><strong>$36.2 trillion</strong> of federal debt at the end of 2024; the fiscal 2024 deficit was <strong>$1.83 trillion</strong>.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>Explore the sections</h2>
    <div class="explore-list" style="grid-template-columns:1fr">
      <a class="explore-card" href="#/population"><h3>Population <span class="arrow">→</span></h3><p>How many people, how old they are, and where they live — all 50 states.</p></a>
      <a class="explore-card" href="#/prices"><h3>Prices <span class="arrow">→</span></h3><p>What inflation did to the dollar, and a calculator for any year since 2015.</p></a>
    </div>
  </section>
</div>`;
}

// ---------- Population ----------

export function stateTableRows(state) {
  // Ranks come from a largest-first copy of the list, so they stay
  // right even though STATE_POPULATIONS itself runs smallest first.
  const q = (state.stateQuery || "").trim().toLowerCase();
  const scope = state.stateScope || "top10";
  const ranked = STATE_POPULATIONS.slice().sort((a, b) => b.people - a.people);
  let rows = STATE_POPULATIONS.filter((s) => !q || s.state.toLowerCase().includes(q));
  const key = state.stateSortKey || "people";
  const sortDir = state.stateSortDir || -1;
  rows = rows.slice().sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return cmp * sortDir;
  });
  const shown = scope === "top10" && !q ? rows.slice(0, 10) : rows;
  if (shown.length === 0) {
    return `<tr><td colspan="4">No state matches “${escapeHtml(state.stateQuery || "")}”. Try another spelling.</td></tr>`;
  }
  return shown.map((s) => {
    const rank = ranked.findIndex((x) => x.state === s.state) + 1;
    return `<tr><td>${rank}</td><td>${escapeHtml(s.state)}</td><td class="num">${wholeNumber(s.people)}</td><td class="num">${s.pct.toFixed(1)}%</td></tr>`;
  }).join("");
}

export function populationPage(state) {
  const scope = state.stateScope || "top10";
  const age = drawDonut({
    slices: POPULATION_SERIES.ageMix.map((b) => ({
      label: b.group,
      share: b.pct,
      shareText: b.pct.toFixed(1) + "% of the population",
      center: "340.1m",
      centerSub: "people, 2024",
    })),
    title: "Population by age group, 2024",
  });
  const sortButton = (key, label) => {
    const active = (state.stateSortKey || "people") === key;
    const arrow = active ? ((state.stateSortDir || -1) === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-btn" data-state-sort="${key}">${label}<span class="sort-arrow">${arrow}</span></button>`;
  };
  return `
${pageIntro("Population", "The United States had <strong>340.1 million residents</strong> on July 1, 2024 — gain <strong>0.98%</strong> in a year, the fastest growth since 2001. Net international migration added 2.8 million people, 84% of the increase.")}
<div class="stat-grid">
  ${statTile("Population · 2024", "340.1m", "Up <b>3.3m</b> on 2023", "gold")}
  ${statTile("Growth · 2023–24", "+0.98%", "Fastest since 2001; low was <b>+0.2%</b> in 2021", "")}
  ${statTile("Median age · 2024", "39.1", "Years; <b>17.9%</b> of people are 65 or over", "green")}
</div>
<section class="panel">
  <h2>Population, 2015–2024</h2>
  <p class="hint">Resident population on July 1 of each year, in millions.</p>
  <div class="figure-wrap">${drawLine({ xValues: YEAR_LIST, yValues: POPULATION_SERIES.series, title: "United States population 2015 to 2024", label: (v) => v.toFixed(1) + "m", color: "#14304d", axisLabel: "Million people" })}</div>
  <p class="figure-note">${escapeHtml(POPULATION_SERIES.note)}</p>
  ${citeSource("U.S. Census Bureau, Vintage 2024 National Population Estimates.")}
</section>
<div class="cols-2">
  <section class="panel">
    <h2>How old is the country?</h2>
    <p class="hint">Share of the population by age group, 2024.</p>
    <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
      <div style="flex:0 0 220px;max-width:100%">${age.svg}</div>
      <div style="flex:1;min-width:220px">${age.legend}</div>
    </div>
    <p class="source-line"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 estimates. Median age 39.1 years.</p>
  </section>
  <section class="panel">
    <h2>Three facts</h2>
    <ul class="dot-list">
      <li><strong>California</strong> is the largest state at 39.4 million people — more than the smallest 21 states combined.</li>
      <li><strong>Texas</strong> added the most people in 2023–24, ahead of Florida and California.</li>
      <li><strong>Wyoming</strong> is the smallest state at about 588,000 people — fewer than many single cities.</li>
    </ul>
    <p class="source-line"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 State Population Estimates.</p>
  </section>
</div>
<section class="panel">
  <h2>Every state</h2>
  <p class="hint">Population on July 1, 2024, rounded to the nearest thousand. Search a name, or sort any column.</p>
  <div class="toolbar">
    <label class="toolbar-label" for="state-search">Search</label>
    <input type="text" id="state-search" class="search-field" placeholder="Type a state name…" value="${escapeHtml(state.stateQuery || "")}" autocomplete="off">
    <span class="pill-group" role="group" aria-label="How many states to show">
      <button type="button" data-state-scope="top10" aria-pressed="${scope === "top10"}">Top 10</button>
      <button type="button" data-state-scope="all" aria-pressed="${scope === "all"}">All 50 states + DC</button>
    </span>
  </div>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>State populations, July 1, 2024 (Census Bureau, Vintage 2024)</caption>
    <thead><tr><th>Rank</th><th>${sortButton("state", "State")}</th><th class="num">${sortButton("people", "Population")}</th><th class="num">${sortButton("pct", "Share of US")}</th></tr></thead>
    <tbody id="state-rows">${stateTableRows(state)}</tbody>
  </table>
  </div>
  <p class="source-line"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 State Population Estimates. Shares are of the 340.1 million national total.</p>
</section>`;
}

// ---------- Economy ----------

export function economyPage(state) {
  const span = state.economySpan || "all";
  const idx = span === "early" ? [0, 1, 2, 3, 4] : span === "recent" ? [5, 6, 7, 8, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const years = idx.map((i) => YEAR_LIST[i]);
  const nominal = idx.map((i) => NOMINAL_GDP.series[i]);
  const growth = idx.map((i) => REAL_GDP_GROWTH.series[i]);
  const perHead = gdpPerCapita();
  return `
${pageIntro("Economy", "The United States produced <strong>$29.2 trillion</strong> of goods and services in 2024 — the world's largest economy. Real output grew <strong>2.8%</strong>, and GDP per person was about <strong>$85,800</strong>.")}
<div class="stat-grid">
  ${statTile("GDP · 2024", "$29.2T", "Current dollars; <b>$23.5T</b> in 2017 dollars", "gold")}
  ${statTile("Real growth · 2024", "+2.8%", "After <b>+2.9%</b> in 2023", "green")}
  ${statTile("GDP per person · 2024", "$85,800", "About <b>$69,200</b> in 2017 dollars", "")}
</div>
<section class="panel">
  <h2>GDP, 2015–2024</h2>
  <p class="hint">Nominal GDP in $ trillion. Pick a span — the chart, the growth bars and the table follow it.</p>
  <div class="toolbar" role="group" aria-label="Choose a span of years">
    <span class="toolbar-label">Years</span>
    <span class="pill-group">${switchButton("data-economy-span", "all", "2015–2024", span === "all")}${switchButton("data-economy-span", "early", "2015–2019", span === "early")}${switchButton("data-economy-span", "recent", "2020–2024", span === "recent")}</span>
  </div>
  <div class="figure-wrap">${drawLine({ xValues: years, yValues: nominal, title: "Nominal GDP", label: (v) => "$" + v.toFixed(1) + "T", color: "#14304d", axisLabel: "$ trillion" })}</div>
  <p class="figure-note">${escapeHtml(NOMINAL_GDP.note)}</p>
  <div class="figure-wrap">${drawBars({ xValues: years, yValues: growth, title: "Real GDP growth", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", color: "#1f7a6b", axisLabel: "% change" })}</div>
  <p class="figure-note">${escapeHtml(REAL_GDP_GROWTH.note)}</p>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>GDP by year (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="num">Nominal GDP</th><th class="num">Real growth</th><th class="num">GDP per person</th></tr></thead>
    <tbody>${idx.map((i) => `<tr><td>${YEAR_LIST[i]}</td><td class="num">$${NOMINAL_GDP.series[i].toFixed(1)}T</td><td class="num">${REAL_GDP_GROWTH.series[i] > 0 ? "+" : ""}${REAL_GDP_GROWTH.series[i].toFixed(1)}%</td><td class="num">${dollarAmount(perHead[i])}</td></tr>`).join("")}</tbody>
  </table>
  </div>
  ${citeSource("Bureau of Economic Analysis, National Income and Product Accounts, annual release.")}
</section>
<section class="panel">
  <h2>What the economy is made of</h2>
  <p class="hint">GDP by expenditure, 2024, as a share of GDP. Households do most of the spending.</p>
  <div class="figure-wrap">${drawRows({ entries: GDP_COMPONENTS.map((e) => ({ label: e.part, value: e.pct, color: e.pct < 0 ? "#b3402e" : undefined })), title: "GDP by expenditure, 2024", label: (v) => v + "% of GDP" })}</div>
  <ul class="dot-list">
    ${GDP_COMPONENTS.slice().sort((a, b) => b.pct - a.pct).map((e) => `<li><strong>${escapeHtml(e.part)} — ${e.pct}%:</strong> ${escapeHtml(e.about)}.</li>`).join("")}
  </ul>
  ${citeSource("Bureau of Economic Analysis, 2024. Shares are rounded and add to 100% (68 + 18 + 17 − 3).")}
</section>`;
}

// ---------- Jobs ----------

export function jobsPage(state) {
  const key = state.industrySortKey || "pct";
  const sortDir = state.industrySortDir || -1;
  const rows = INDUSTRY_SHARES.slice().sort((a, b) => {
    const cmp = key === "industry" ? a.industry.localeCompare(b.industry) : a.pct - b.pct;
    return cmp * sortDir;
  });
  const sortButton = (k, label) => {
    const active = key === k;
    const arrow = active ? (sortDir === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-btn" data-industry-sort="${k}">${label}<span class="sort-arrow">${arrow}</span></button>`;
  };
  return `
${pageIntro("Jobs", "The unemployment rate averaged <strong>4.0%</strong> in 2024, and employers had <strong>158.3 million</strong> people on payrolls in December 2024. Average hourly pay was <strong>$35.69</strong>, gain 3.9% on the year.")}
<div class="stat-grid">
  ${statTile("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "green")}
  ${statTile("Payroll jobs · Dec 2024", "158.3m", "Up <b>256,000</b> in December alone", "gold")}
  ${statTile("In the labor force · 2024", "62.5%", "Share of people 16+ working or looking", "")}
</div>
<section class="panel">
  <h2>Unemployment, 2015–2024</h2>
  <p class="hint">Civilian unemployment rate, annual average, percent.</p>
  <div class="figure-wrap">${drawLine({ xValues: YEAR_LIST, yValues: JOB_MARKET.series, title: "Unemployment rate 2015 to 2024", label: (v) => v.toFixed(1) + "%", color: "#b3402e", axisLabel: "% of labor force" })}</div>
  <p class="figure-note">${escapeHtml(JOB_MARKET.note)} The rate stayed below 4% for 28 straight months, February 2022 to May 2024 — the longest run since the 1970s.</p>
  ${citeSource("U.S. Bureau of Labor Statistics, Current Population Survey (LNS14000000).")}
</section>
<section class="panel">
  <h2>Where the jobs are</h2>
  <p class="hint">Share of all 158.3 million nonfarm payroll jobs, by industry, December 2024. Sort any column.</p>
  <div class="figure-wrap">${drawRows({ entries: INDUSTRY_SHARES.slice().sort((a, b) => b.pct - a.pct).slice(0, 8).map((s) => ({ label: s.industry, value: s.pct, color: "#1f7a6b" })), title: "Largest industries by payroll jobs", label: (v) => v.toFixed(1) + "%" })}</div>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>Payroll jobs by industry, December 2024 (BLS, Current Employment Statistics)</caption>
    <thead><tr><th>${sortButton("industry", "Industry")}</th><th class="num">${sortButton("pct", "Share of payroll jobs")}</th><th class="num">Jobs, approx.</th></tr></thead>
    <tbody>${rows.map((s) => `<tr><td>${escapeHtml(s.industry)}</td><td class="num">${s.pct.toFixed(1)}%</td><td class="num">${(JOB_MARKET.payrollMillions * s.pct / 100).toFixed(1)}m</td></tr>`).join("")}</tbody>
  </table>
  </div>
  <p class="source-line"><strong>Source:</strong> U.S. Bureau of Labor Statistics, Current Employment Statistics, December 2024. Job counts are the shares applied to the 158.3 million total, rounded to 0.1 million.</p>
</section>
<div class="note-box pine"><p><strong>Pay, in plain terms:</strong> average hourly earnings for private-sector workers were $35.69 in December 2024, gain 3.9% on December 2023 — faster than the 2.9% rise in consumer prices, so real pay rose.</p></div>`;
}

// ---------- Prices ----------

export function pricesPage(state) {
  const amount = state.calcAmount ?? 100;
  const fromYear = state.calcYear ?? 2015;
  const iFrom = YEAR_LIST.indexOf(fromYear);
  const iTo = YEAR_LIST.indexOf(2024);
  const result = amount * (CPI_INDEX.series[iTo] / CPI_INDEX.series[iFrom]);
  const pct = ((CPI_INDEX.series[iTo] / CPI_INDEX.series[iFrom] - 1) * 100).toFixed(1);
  return `
${pageIntro("Prices", "Consumer prices rose <strong>2.9%</strong> in 2024 — loss from the 8.0% peak of 2022. A basket that cost <strong>$100 in 2015</strong> cost <strong>$132.36 in 2024</strong>.")}
<div class="stat-grid">
  ${statTile("Inflation · 2024", "2.9%", "Annual average CPI; <b>2.9%</b> in Dec 2024", "green")}
  ${statTile("Core inflation · Dec 2024", "3.2%", "Excluding food and energy", "")}
  ${statTile("CPI index · 2024", "313.7", "1982–84 = 100; was <b>237.0</b> in 2015", "gold")}
</div>
<section class="panel">
  <h2>Inflation, 2015–2024</h2>
  <p class="hint">Annual average change in the Consumer Price Index, percent.</p>
  <div class="figure-wrap">${drawBars({ xValues: YEAR_LIST, yValues: CPI_INFLATION.series, title: "CPI inflation 2015 to 2024", label: (v) => v.toFixed(1) + "%", color: "#b7791f", axisLabel: "% per year" })}</div>
  <p class="figure-note">${escapeHtml(CPI_INFLATION.note)}</p>
  <div class="figure-wrap">${drawLine({ xValues: YEAR_LIST, yValues: CPI_INDEX.series, title: "CPI index 2015 to 2024", label: (v) => v.toFixed(1), color: "#14304d", axisLabel: "Index, 1982–84 = 100" })}</div>
  ${citeSource("U.S. Bureau of Labor Statistics, Consumer Price Index (CPI-U), annual averages.")}
</section>
<section class="panel">
  <h2>What got more expensive in 2024?</h2>
  <p class="hint">Price change over the 12 months to December 2024, by category.</p>
  <div class="figure-wrap">${drawRows({ entries: CPI_CATEGORIES.slice().sort((a, b) => b.change - a.change).map((c) => ({ label: c.group, value: c.change, color: c.change < 0 ? "#b3402e" : "#1f7a6b" })), title: "Price change by category, December 2024", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" })}</div>
  <p class="figure-note">Shelter — rents and owners' costs — was the biggest driver: gain 4.6% over the year. Energy was the only major category to fall.</p>
  ${citeSource("U.S. Bureau of Labor Statistics, Consumer Price Index news release, December 2024.")}
</section>
<section class="panel">
  <h2>What is an old dollar worth today?</h2>
  <p class="hint">Pick an amount and a year. The calculator uses the annual-average CPI-U to restate it in 2024 dollars.</p>
  <div class="calc-box">
    <div><label for="calc-amount">Amount ($)</label><input type="number" id="calc-amount" min="1" max="100000000" step="1" value="${escapeHtml(String(amount))}"></div>
    <div><label for="calc-year">From year</label><select id="calc-year">${YEAR_LIST.slice(0, 9).map((y) => `<option value="${y}"${y === fromYear ? " selected" : ""}>${y}</option>`).join("")}</select></div>
    <button type="button" class="btn-main" id="calc-go">Work it out</button>
  </div>
  <div class="calc-result" id="calc-outcome" aria-live="polite">
    <span class="calc-total">${dollarAmount(result)}</span><br>
    $${wholeNumber(amount)} in ${fromYear} buys what $${wholeNumber(result)} bought in 2024 — prices rose ${pct}% over that span.
  </div>
  <p class="source-line"><strong>How it works:</strong> ${wholeNumber(amount)} × (CPI 2024 ÷ CPI ${fromYear}) = ${wholeNumber(amount)} × (${CPI_INDEX.series[iTo]} ÷ ${CPI_INDEX.series[iFrom]}) = $${wholeNumber(result)}. Annual-average CPI-U, Bureau of Labor Statistics.</p>
</section>`;
}

// ---------- Trade ----------

export function tradePage(state) {
  const mode = state.tradeMode || "deficits";
  const partners = mode === "surpluses"
    ? TRADE_PARTNERS.filter((p) => p.net > 0).sort((a, b) => b.net - a.net)
    : mode === "all"
      ? TRADE_PARTNERS.slice().sort((a, b) => a.net - b.net)
      : TRADE_PARTNERS.filter((p) => p.net < 0).sort((a, b) => a.net - b.net);
  return `
${pageIntro("Trade", "The United States exported <strong>$3.19 trillion</strong> of goods and services in 2024 and imported <strong>$4.11 trillion</strong> — a deficit of <strong>$918.4 billion</strong>, 3.1% of GDP.")}
<div class="stat-grid">
  ${statTile("Exports · 2024", "$3.19T", "Up <b>3.9%</b> on 2023; services <b>$1.11T</b>", "green")}
  ${statTile("Imports · 2024", "$4.11T", "Up <b>6.6%</b> on 2023; goods <b>$3.30T</b>", "red")}
  ${statTile("Deficit · 2024", "$918.4B", "Goods <b>−$1,211.7B</b>, services <b>+$293.4B</b>", "")}
</div>
<section class="panel">
  <h2>The deficit, 2020–2024</h2>
  <p class="hint">Goods and services balance, $ billion. Negative is a deficit.</p>
  <div class="figure-wrap">${drawBars({ xValues: TRADE_BALANCE.span, yValues: TRADE_BALANCE.net, title: "Trade balance 2020 to 2024", label: (v) => "$" + wholeNumber(v) + "B", color: "#b3402e", axisLabel: "$ billion" })}</div>
  <p class="figure-note">${escapeHtml(TRADE_BALANCE.note)}</p>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>Trade in goods and services, $ billion (Census Bureau and BEA)</caption>
    <thead><tr><th>Year</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th></tr></thead>
    <tbody>
      <tr><td>2024</td><td class="num">$3,191.6B</td><td class="num">$4,110.0B</td><td class="num loss">−$918.4B</td></tr>
      <tr><td>2023</td><td class="num">$3,071.8B</td><td class="num">$3,856.7B</td><td class="num loss">−$784.9B</td></tr>
    </tbody>
  </table>
  </div>
  ${citeSource("Census Bureau and Bureau of Economic Analysis, U.S. International Trade in Goods and Services, Annual 2024 (BEA 25-04), balance-of-payments basis.")}
</section>
<section class="panel">
  <h2>By trading partner</h2>
  <p class="hint">Goods trade, 2024, $ billion, Census basis. Mexico was the largest source of goods imports for the second year running, at $505.9 billion.</p>
  <div class="toolbar" role="group" aria-label="Which partners to show">
    <span class="toolbar-label">Show</span>
    <span class="pill-group">${switchButton("data-trade-mode", "deficits", "Largest deficits", mode === "deficits")}${switchButton("data-trade-mode", "surpluses", "Largest surpluses", mode === "surpluses")}${switchButton("data-trade-mode", "all", "All listed", mode === "all")}</span>
  </div>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>Goods trade by partner, 2024 (Census Bureau, Census basis)</caption>
    <thead><tr><th>Partner</th><th class="num">US exports</th><th class="num">US imports</th><th class="num">Balance</th></tr></thead>
    <tbody>${partners.map((p) => `<tr><td>${escapeHtml(p.partner)}</td><td class="num">$${p.sold.toFixed(1)}B</td><td class="num">$${p.bought.toFixed(1)}B</td><td class="num ${p.net < 0 ? "loss" : "gain"}">${p.net < 0 ? "−" : "+"}$${Math.abs(p.net).toFixed(1)}B</td></tr>`).join("")}</tbody>
  </table>
  </div>
  <p class="source-line"><strong>Source:</strong> U.S. Census Bureau, goods trade by country, 2024, Census basis. The European Union is counted as one partner.</p>
</section>`;
}

// ---------- Budget ----------

export function budgetPage(state) {
  const unit = state.debtUnit || "total";
  const perResident = FEDERAL_DEBT.series.map((d, i) => Math.round((d * 1e12) / (POPULATION_SERIES.series[i] * 1e6)));
  const chartValues = unit === "total" ? FEDERAL_DEBT.series : perResident;
  const chartLabel = unit === "total" ? (v) => "$" + v.toFixed(1) + "T" : (v) => "$" + wholeNumber(v);
  return `
${pageIntro("Budget", "The federal government collected <strong>$4.92 trillion</strong> and spent <strong>$6.75 trillion</strong> in fiscal year 2024 — a deficit of <strong>$1.83 trillion</strong>. Total federal debt stood at <strong>$36.22 trillion</strong> on December 31, 2024.")}
<div class="stat-grid">
  ${statTile("Federal debt · Dec 2024", "$36.22T", "About <b>$106,500</b> per resident", "red")}
  ${statTile("Deficit · FY 2024", "$1.83T", "Receipts <b>$4.92T</b>, outlays <b>$6.75T</b>", "")}
  ${statTile("Interest · FY 2024", "$881B", "Up <b>34%</b> on FY 2023; more than defense", "gold")}
</div>
<section class="panel">
  <h2>Federal debt, 2015–2024</h2>
  <p class="hint">Total public debt outstanding on December 31. Switch the units — the chart and table follow.</p>
  <div class="toolbar" role="group" aria-label="Choose the units">
    <span class="toolbar-label">Show as</span>
    <span class="pill-group">${switchButton("data-debt-unit", "total", "Total debt", unit === "total")}${switchButton("data-debt-unit", "perperson", "Per resident", unit === "perperson")}</span>
  </div>
  <div class="figure-wrap">${drawLine({ xValues: YEAR_LIST, yValues: chartValues, title: "Federal debt 2015 to 2024", label: chartLabel, color: "#b3402e", axisLabel: unit === "total" ? "$ trillion" : "$ per resident" })}</div>
  <p class="figure-note">${escapeHtml(FEDERAL_DEBT.note)}</p>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>Federal debt, December 31 (U.S. Treasury, Debt to the Penny)</caption>
    <thead><tr><th>Year</th><th class="num">Total debt</th><th class="num">Per resident</th></tr></thead>
    <tbody>${YEAR_LIST.map((y, i) => `<tr><td>${y}</td><td class="num">$${FEDERAL_DEBT.series[i].toFixed(2)}T</td><td class="num">${dollarAmount(perResident[i])}</td></tr>`).join("")}</tbody>
  </table>
  </div>
  ${citeSource("U.S. Department of the Treasury, Debt to the Penny. Per-resident figures divide the debt by the Census Bureau population estimate for that year.")}
</section>
<section class="panel">
  <h2>The deficit, by fiscal year</h2>
  <p class="hint">Fiscal years run October to September. The pandemic years dominate the picture.</p>
  <div class="figure-wrap">${drawBars({ xValues: YEAR_LIST, yValues: FEDERAL_DEFICIT.series, title: "Federal deficit by fiscal year", label: (v) => "$" + v.toFixed(2) + "T", color: "#b3402e", axisLabel: "$ trillion" })}</div>
  <p class="figure-note">${escapeHtml(FEDERAL_DEFICIT.note)}</p>
  ${citeSource("U.S. Department of the Treasury, Monthly Treasury Statement.")}
</section>
<div class="note-box"><p><strong>Where the money went in FY 2024:</strong> Social Security $1.46 trillion, Medicare and Medicaid $1.65 trillion, defense $0.87 trillion, net interest $0.88 trillion — interest alone now costs more than defense.</p></div>`;
}

// ---------- Methods ----------

export function methodsPage() {
  return `
${pageIntro("Sources & methods", "Every figure on this site comes from a published release of a United States federal statistical agency. Nothing is estimated by this site, and nothing is fetched from the internet when you browse it.")}
<section class="panel">
  <h2>Where each figure comes from</h2>
  <div class="table-scroll">
  <table class="figures-table">
    <thead><tr><th>Publisher</th><th>Release</th><th>What it covers</th><th>Published</th></tr></thead>
    <tbody>${SOURCE_INDEX.map((s) => `<tr><td>${escapeHtml(s.agency)}</td><td>${escapeHtml(s.publication)}</td><td>${escapeHtml(s.topics)}</td><td>${escapeHtml(s.date)}</td></tr>`).join("")}</tbody>
  </table>
  </div>
</section>
<div class="cols-2">
  <section class="panel">
    <h2>How to read the figures</h2>
    <ul class="dot-list">
      <li><strong>Latest year is 2024</strong> throughout, unless a figure says otherwise (life expectancy is 2023, the latest final figure).</li>
      <li><strong>Nominal</strong> means current dollars; <strong>real</strong> means adjusted for inflation.</li>
      <li><strong>Fiscal years</strong> run October to September, so FY 2024 ended September 30, 2024.</li>
      <li><strong>Trade</strong> figures are on the balance-of-payments basis, except the by-partner table, which is on the Census basis — the two do not add gain exactly.</li>
      <li>Values are <strong>rounded for reading</strong> (GDP to $0.1 trillion, state populations to the nearest thousand). Rounding can make shares add to 99% or 101%.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>Living standards</h2>
    <ul class="dot-list">
      <li><strong>Median household income, 2024: $81,850.</strong> Half of households earned more, half less.</li>
      <li><strong>Poverty rate, 2024: 11.1%</strong> of people lived below the official poverty line.</li>
      <li><strong>Life expectancy at birth, 2023: 78.4 years.</strong></li>
    </ul>
    <p class="source-line"><strong>Source:</strong> U.S. Census Bureau, Income in the United States: 2024 (P60-286); National Center for Health Statistics, United States Life Tables, 2023.</p>
  </section>
</div>
<section class="panel">
  <h2>Take the figures with you</h2>
  <p class="hint">Download the headline series used on this site as a CSV file — population, GDP, unemployment, CPI, trade balance, debt and deficit, 2015–2024. It is generated from the figures on this page, in your browser, with no network request.</p>
  <button type="button" class="btn-main" id="download-csv">Download the figures (CSV)</button>
  <span id="csv-status" style="margin-left:10px;color:var(--muted);font-size:14px" aria-live="polite"></span>
</section>`;
}

export function missingPage() {
  return `<div class="missing-page"><h1>That section does not exist</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p></div>`;
}

// CSV of the headline series, for the download button.
export function buildCsv() {
  const lines = ["America by the Numbers — headline series, 2015-2024", "Sources: Census Bureau, BEA, BLS, U.S. Treasury (see Sources & methods page)", ""];
  const perHead = gdpPerCapita();
  lines.push("Year,Population (million),Nominal GDP ($ trillion),Real GDP growth (%),GDP per person ($),Unemployment rate (%),CPI index (1982-84=100),CPI inflation (%),Federal debt Dec 31 ($ trillion),Federal deficit FY ($ trillion)");
  YEAR_LIST.forEach((y, i) => {
    lines.push([y, POPULATION_SERIES.series[i], NOMINAL_GDP.series[i], REAL_GDP_GROWTH.series[i], perHead[i], JOB_MARKET.series[i], CPI_INDEX.series[i], CPI_INFLATION.series[i], FEDERAL_DEBT.series[i], FEDERAL_DEFICIT.series[i]].join(","));
  });
  lines.push("", "Trade balance, goods and services ($ billion)");
  lines.push("Year,Balance");
  TRADE_BALANCE.span.forEach((y, i) => lines.push(`${y},${TRADE_BALANCE.net[i]}`));
  return lines.join("\n");
}
