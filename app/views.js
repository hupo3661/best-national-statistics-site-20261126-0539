// America by the Numbers — turning the figures into pages, v4.
//
// One render function per section. Each takes the visitor's page
// state and hands back HTML: a heading, headline figures, a chart
// with a table of the same numbers, and a note naming the source.
// Controls are plain buttons, selects and inputs; main.js listens
// for them. Nothing in this file reaches the network.

import {
  CPI_GROUPS,
  CPI_LEVEL,
  CPI_RATE,
  DEBT,
  DEFICIT,
  GDP_MIX,
  GDP_NOMINAL,
  GDP_REAL,
  INDUSTRIES,
  JOBS,
  LIVING,
  POP,
  PARTNERS,
  SOURCES,
  STATES,
  TRADE,
  YEARS,
} from "./data.js";
import { barChart, donutChart, lineChart, rowChart } from "./charts.js";

// GDP per person, current dollars, from nominal GDP and population.
export function perPersonGdp() {
  return YEARS.map((_, i) =>
    Math.round((GDP_NOMINAL.points[i].v * 1e12) / (POP.points[i].v * 1e6)),
  );
}

// Whole numbers with thousands separators, en-US style.
export function fmtInt(n) {
  return Math.round(n).toLocaleString("en-US");
}

// A dollar amount, whole dollars, with separators.
export function fmtMoney(n) {
  return "$" + fmtInt(n);
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// One source line, used under every figure and table.
function srcLine(text) {
  return `<p class="source-line"><strong>Source:</strong> ${esc(text)}</p>`;
}

// The heading block every section opens with.
function headBlock(title, intro) {
  return `<div class="page-top"><h1>${esc(title)}</h1><p class="lede">${intro}</p></div>`;
}

// One headline tile. `tone` picks the top border colour; `href`
// makes the whole tile a link to another section.
function kpiTile(tag, value, sub, tone, href) {
  const body =
    `<div class="stat-label">${esc(tag)}</div>` +
    `<div class="stat-value">${esc(value)}</div>` +
    `<p class="stat-sub">${sub}</p>`;
  const cls = tone ? `stat ${tone}` : "stat";
  return href ? `<div class="${cls}"><a href="${href}">${body}</a></div>` : `<div class="${cls}">${body}</div>`;
}

// One pill button in a toolbar group.
function pillBtn(attr, id, label, pressed) {
  return `<button type="button" ${attr}="${id}" aria-pressed="${pressed}">${label}</button>`;
}

// ---------- Overview ----------

export function renderOverview(state) {
  const measure = state.overviewMeasure || "nominal";
  const perHead = perPersonGdp();
  const rows = YEARS.map((y, i) => {
    const growth = REAL_GDP_GROWTH_POINTS[i];
    return `<tr><td>${y}</td><td class="num">$${GDP_NOMINAL.points[i].v.toFixed(1)}T</td>` +
      `<td class="num">${growth > 0 ? "+" : ""}${growth.toFixed(1)}%</td>` +
      `<td class="num">${fmtMoney(perHead[i])}</td></tr>`;
  }).join("");
  const figure = measure === "growth"
    ? {
        title: "Real GDP growth, % per year",
        html: barChart({
          xValues: YEARS,
          yValues: GDP_REAL.points.map((p) => p.v),
          title: "Real GDP growth 2015 to 2024",
          label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%",
          color: "#1f7a6b",
          axisLabel: "% change",
        }),
        note: "The 2020 fall of 2.2% was the pandemic recession; growth rebounded 6.1% in 2021 and has run at 2.5% to 2.9% since.",
      }
    : measure === "percapita"
      ? {
          title: "GDP per person, current dollars",
          html: lineChart({
            xValues: YEARS,
            yValues: perHead,
            title: "GDP per person 2015 to 2024",
            label: (v) => "$" + fmtInt(v),
            color: "#b7791f",
            axisLabel: "$ per person",
          }),
          note: "GDP per person was about $85,800 in 2024 — nominal GDP divided by the 340.1 million population.",
        }
      : {
          title: "Nominal GDP, $ trillion",
          html: lineChart({
            xValues: YEARS,
            yValues: GDP_NOMINAL.points.map((p) => p.v),
            title: "Nominal GDP 2015 to 2024",
            label: (v) => "$" + v.toFixed(1) + "T",
            color: "#14304d",
            axisLabel: "$ trillion",
          }),
          note: "Nominal GDP reached $29.2 trillion in 2024. Real growth — output after inflation — was 2.8%.",
        };
  const tiles = [
    kpiTile("Population · 2024", "340.1m", "Up <b>+0.98%</b> on 2023 — fastest growth since 2001", "gold", "#/population"),
    kpiTile("GDP · 2024", "$29.2T", "Real growth <b>+2.8%</b> in 2024", "", "#/economy"),
    kpiTile("GDP per person · 2024", "$85,800", "Current dollars, 340.1m people", "", "#/economy"),
    kpiTile("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "green", "#/jobs"),
    kpiTile("Inflation (CPI) · 2024", "2.9%", "Annual average; <b>2.9%</b> in December 2024", "green", "#/prices"),
    kpiTile("Median household income · 2024", "$81,850", "Poverty rate <b>11.1%</b>", "red", "#/methods"),
  ].join("\n  ");
  const pills = [
    pillBtn("data-overview-measure", "nominal", "Nominal GDP", measure === "nominal"),
    pillBtn("data-overview-measure", "growth", "Real growth", measure === "growth"),
    pillBtn("data-overview-measure", "percapita", "GDP per person", measure === "percapita"),
  ].join("");
  return `
${headBlock("America by the Numbers", "The United States in figures — <strong>340.1 million people</strong>, a <strong>$29.2 trillion economy</strong>, and the official statistics behind them, each with its source and year.")}
<div class="stat-grid">
  ${tiles}
</div>
<section class="panel">
  <h2>${esc(figure.title)}</h2>
  <p class="hint">Switch the measure — the chart and the table change together.</p>
  <div class="toolbar" role="group" aria-label="Choose a measure">
    <span class="toolbar-label">Measure</span>
    <span class="pill-group">${pills}</span>
  </div>
  <div class="figure-wrap">${figure.html}</div>
  <p class="figure-note">${esc(figure.note)}</p>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>United States GDP, 2015–2024 (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="num">Nominal GDP</th><th class="num">Real growth</th><th class="num">GDP per person</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  </div>
  ${srcLine("Bureau of Economic Analysis, National Income and Product Accounts; population: Census Bureau, Vintage 2024 estimates.")}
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

// Real GDP growth values, pulled out once for the overview table.
const REAL_GDP_GROWTH_POINTS = GDP_REAL.points.map((p) => p.v);

// ---------- Economy ----------

export function renderEconomy(state) {
  const span = state.economySpan || "all";
  const idx = span === "early" ? [0, 1, 2, 3, 4] : span === "recent" ? [5, 6, 7, 8, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const years = idx.map((i) => YEARS[i]);
  const nominal = idx.map((i) => GDP_NOMINAL.points[i].v);
  const growth = idx.map((i) => GDP_REAL.points[i].v);
  const perHead = perPersonGdp();
  const pills = [
    pillBtn("data-economy-span", "all", "2015–2024", span === "all"),
    pillBtn("data-economy-span", "early", "2015–2019", span === "early"),
    pillBtn("data-economy-span", "recent", "2020–2024", span === "recent"),
  ].join("");
  const rows = idx.map((i) =>
    `<tr><td>${YEARS[i]}</td><td class="num">$${GDP_NOMINAL.points[i].v.toFixed(1)}T</td>` +
    `<td class="num">${GDP_REAL.points[i].v > 0 ? "+" : ""}${GDP_REAL.points[i].v.toFixed(1)}%</td>` +
    `<td class="num">${fmtMoney(perHead[i])}</td></tr>`,
  ).join("");
  const mixItems = GDP_MIX.slice().sort((a, b) => b.share - a.share).map((e) =>
    `<li><strong>${esc(e.part)} — ${e.share}%:</strong> ${esc(e.blurb)}.</li>`,
  ).join("\n    ");
  return `
${headBlock("Economy", "The United States produced <strong>$29.2 trillion</strong> of goods and services in 2024 — the world's largest economy. Real output grew <strong>2.8%</strong>, and GDP per person was about <strong>$85,800</strong>.")}
<div class="stat-grid">
  ${kpiTile("GDP · 2024", "$29.2T", "Current dollars; <b>$23.5T</b> in 2017 dollars", "gold")}
  ${kpiTile("Real growth · 2024", "+2.8%", "After <b>+2.9%</b> in 2023", "green")}
  ${kpiTile("GDP per person · 2024", "$85,800", "About <b>$69,200</b> in 2017 dollars", "")}
</div>
<section class="panel">
  <h2>GDP, 2015–2024</h2>
  <p class="hint">Nominal GDP in $ trillion. Pick a span — the chart, the growth bars and the table follow it.</p>
  <div class="toolbar" role="group" aria-label="Choose a span of years">
    <span class="toolbar-label">Years</span>
    <span class="pill-group">${pills}</span>
  </div>
  <div class="figure-wrap">${lineChart({ xValues: years, yValues: nominal, title: "Nominal GDP", label: (v) => "$" + v.toFixed(1) + "T", color: "#14304d", axisLabel: "$ trillion" })}</div>
  <p class="figure-note">${esc(GDP_NOMINAL.note)}</p>
  <div class="figure-wrap">${barChart({ xValues: years, yValues: growth, title: "Real GDP growth", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", color: "#1f7a6b", axisLabel: "% change" })}</div>
  <p class="figure-note">${esc(GDP_REAL.note)}</p>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>GDP by year (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="num">Nominal GDP</th><th class="num">Real growth</th><th class="num">GDP per person</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  </div>
  ${srcLine("Bureau of Economic Analysis, National Income and Product Accounts, annual release.")}
</section>
<section class="panel">
  <h2>What the economy is made of</h2>
  <p class="hint">GDP by expenditure, 2024, as a share of GDP. Households do most of the spending.</p>
  <div class="figure-wrap">${rowChart({ entries: GDP_MIX.map((e) => ({ label: e.part, value: e.share, color: e.share < 0 ? "#b3402e" : undefined })), title: "GDP by expenditure, 2024", label: (v) => v + "% of GDP" })}</div>
  <ul class="dot-list">
    ${mixItems}
  </ul>
  ${srcLine("Bureau of Economic Analysis, 2024. Shares are rounded and add to 100% (68 + 18 + 17 − 3).")}
</section>`;
}

// ---------- Population ----------

// The rows of the state table, filtered and sorted from page state.
export function stateRows(state) {
  // Ranks come from a largest-first copy of the list, so they stay
  // right whatever order STATES itself is filed in.
  const q = (state.stateQuery || "").trim().toLowerCase();
  const scope = state.stateScope || "top10";
  const ranked = STATES.slice().sort((a, b) => b.pop - a.pop);
  const key = state.stateSortKey || "pop";
  const dir = state.stateSortDir || -1;
  let rows = STATES.filter((s) => !q || s.name.toLowerCase().includes(q));
  rows = rows.slice().sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return cmp * dir;
  });
  const shown = scope === "top10" && !q ? rows.slice(0, 10) : rows;
  if (shown.length === 0) {
    return `<tr><td colspan="4">No state matches “${esc(state.stateQuery || "")}”. Try another spelling.</td></tr>`;
  }
  return shown.map((s) => {
    const rank = ranked.findIndex((x) => x.name === s.name) + 1;
    return `<tr><td>${rank}</td><td>${esc(s.name)}</td><td class="num">${fmtInt(s.pop)}</td><td class="num">${s.share.toFixed(1)}%</td></tr>`;
  }).join("");
}

export function renderPopulation(state) {
  const scope = state.stateScope || "top10";
  const age = donutChart({
    slices: POP.ageBands.map((b) => ({
      label: b.band,
      share: b.share,
      shareText: b.share.toFixed(1) + "% of the population",
      center: "340.1m",
      centerSub: "people, 2024",
    })),
    title: "Population by age group, 2024",
  });
  const sortBtn = (key, label) => {
    const active = (state.stateSortKey || "pop") === key;
    const arrow = active ? ((state.stateSortDir || -1) === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-btn" data-state-sort="${key}">${label}<span class="sort-arrow">${arrow}</span></button>`;
  };
  return `
${headBlock("Population", "The United States had <strong>340.1 million residents</strong> on July 1, 2024 — gain <strong>0.98%</strong> in a year, the fastest growth since 2001. Net international migration added 2.8 million people, 84% of the increase.")}
<div class="stat-grid">
  ${kpiTile("Population · 2024", "340.1m", "Up <b>3.3m</b> on 2023", "gold")}
  ${kpiTile("Growth · 2023–24", "+0.98%", "Fastest since 2001; low was <b>+0.2%</b> in 2021", "")}
  ${kpiTile("Median age · 2024", "39.1", "Years; <b>17.9%</b> of people are 65 or over", "green")}
</div>
<section class="panel">
  <h2>Population, 2015–2024</h2>
  <p class="hint">Resident population on July 1 of each year, in millions.</p>
  <div class="figure-wrap">${lineChart({ xValues: YEARS, yValues: POP.points.map((p) => p.v), title: "United States population 2015 to 2024", label: (v) => v.toFixed(1) + "m", color: "#14304d", axisLabel: "Million people" })}</div>
  <p class="figure-note">${esc(POP.note)}</p>
  ${srcLine("U.S. Census Bureau, Vintage 2024 National Population Estimates.")}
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
    <input type="text" id="state-search" class="search-field" placeholder="Type a state name…" value="${esc(state.stateQuery || "")}" autocomplete="off">
    <span class="pill-group" role="group" aria-label="How many states to show">
      <button type="button" data-state-scope="top10" aria-pressed="${scope === "top10"}">Top 10</button>
      <button type="button" data-state-scope="all" aria-pressed="${scope === "all"}">All 50 states + DC</button>
    </span>
  </div>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>State populations, July 1, 2024 (Census Bureau, Vintage 2024)</caption>
    <thead><tr><th>Rank</th><th>${sortBtn("name", "State")}</th><th class="num">${sortBtn("pop", "Population")}</th><th class="num">${sortBtn("share", "Share of US")}</th></tr></thead>
    <tbody id="state-rows">${stateRows(state)}</tbody>
  </table>
  </div>
  <p class="source-line"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 State Population Estimates. Shares are of the 340.1 million national total.</p>
</section>`;
}

// ---------- Jobs ----------

export function renderJobs(state) {
  const key = state.industrySortKey || "share";
  const dir = state.industrySortDir || -1;
  const rows = INDUSTRIES.slice().sort((a, b) => {
    const cmp = key === "industry" ? a.industry.localeCompare(b.industry) : a.share - b.share;
    return cmp * dir;
  });
  const sortBtn = (k, label) => {
    const active = key === k;
    const arrow = active ? (dir === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-btn" data-industry-sort="${k}">${label}<span class="sort-arrow">${arrow}</span></button>`;
  };
  const tableRows = rows.map((s) =>
    `<tr><td>${esc(s.industry)}</td><td class="num">${s.share.toFixed(1)}%</td>` +
    `<td class="num">${(JOBS.payrollM * s.share / 100).toFixed(1)}m</td></tr>`,
  ).join("");
  const topEight = INDUSTRIES.slice().sort((a, b) => b.share - a.share).slice(0, 8).map((s) => ({
    label: s.industry,
    value: s.share,
    color: "#1f7a6b",
  }));
  return `
${headBlock("Jobs", "The unemployment rate averaged <strong>4.0%</strong> in 2024, and employers had <strong>158.3 million</strong> people on payrolls in December 2024. Average hourly pay was <strong>$35.69</strong>, gain 3.9% on the year.")}
<div class="stat-grid">
  ${kpiTile("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "green")}
  ${kpiTile("Payroll jobs · Dec 2024", "158.3m", "Up <b>256,000</b> in December alone", "gold")}
  ${kpiTile("In the labor force · 2024", "62.5%", "Share of people 16+ working or looking", "")}
</div>
<section class="panel">
  <h2>Unemployment, 2015–2024</h2>
  <p class="hint">Civilian unemployment rate, annual average, percent.</p>
  <div class="figure-wrap">${lineChart({ xValues: YEARS, yValues: JOBS.points.map((p) => p.v), title: "Unemployment rate 2015 to 2024", label: (v) => v.toFixed(1) + "%", color: "#b3402e", axisLabel: "% of labor force" })}</div>
  <p class="figure-note">${esc(JOBS.note)} The rate stayed below 4% for 28 straight months, February 2022 to May 2024 — the longest run since the 1970s.</p>
  ${srcLine("U.S. Bureau of Labor Statistics, Current Population Survey (LNS14000000).")}
</section>
<section class="panel">
  <h2>Where the jobs are</h2>
  <p class="hint">Share of all 158.3 million nonfarm payroll jobs, by industry, December 2024. Sort any column.</p>
  <div class="figure-wrap">${rowChart({ entries: topEight, title: "Largest industries by payroll jobs", label: (v) => v.toFixed(1) + "%" })}</div>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>Payroll jobs by industry, December 2024 (BLS, Current Employment Statistics)</caption>
    <thead><tr><th>${sortBtn("industry", "Industry")}</th><th class="num">${sortBtn("share", "Share of payroll jobs")}</th><th class="num">Jobs, approx.</th></tr></thead>
    <tbody>${tableRows}</tbody>
  </table>
  </div>
  <p class="source-line"><strong>Source:</strong> U.S. Bureau of Labor Statistics, Current Employment Statistics, December 2024. Job counts are the shares applied to the 158.3 million total, rounded to 0.1 million.</p>
</section>
<div class="note-box pine"><p><strong>Pay, in plain terms:</strong> average hourly earnings for private-sector workers were $35.69 in December 2024, gain 3.9% on December 2023 — faster than the 2.9% rise in consumer prices, so real pay rose.</p></div>`;
}

// ---------- Prices ----------

export function renderPrices(state) {
  const amount = state.calcAmount ?? 100;
  const fromYear = state.calcYear ?? 2015;
  const iFrom = YEARS.indexOf(fromYear);
  const iTo = YEARS.indexOf(2024);
  const result = amount * (CPI_LEVEL.points[iTo].v / CPI_LEVEL.points[iFrom].v);
  const pct = ((CPI_LEVEL.points[iTo].v / CPI_LEVEL.points[iFrom].v - 1) * 100).toFixed(1);
  const options = YEARS.slice(0, 9).map((y) =>
    `<option value="${y}"${y === fromYear ? " selected" : ""}>${y}</option>`,
  ).join("");
  const groups = CPI_GROUPS.slice().sort((a, b) => b.change - a.change).map((c) => ({
    label: c.group,
    value: c.change,
    color: c.change < 0 ? "#b3402e" : "#1f7a6b",
  }));
  return `
${headBlock("Prices", "Consumer prices rose <strong>2.9%</strong> in 2024 — loss from the 8.0% peak of 2022. A basket that cost <strong>$100 in 2015</strong> cost <strong>$132.36 in 2024</strong>.")}
<div class="stat-grid">
  ${kpiTile("Inflation · 2024", "2.9%", "Annual average CPI; <b>2.9%</b> in Dec 2024", "green")}
  ${kpiTile("Core inflation · Dec 2024", "3.2%", "Excluding food and energy", "")}
  ${kpiTile("CPI index · 2024", "313.7", "1982–84 = 100; was <b>237.0</b> in 2015", "gold")}
</div>
<section class="panel">
  <h2>Inflation, 2015–2024</h2>
  <p class="hint">Annual average change in the Consumer Price Index, percent.</p>
  <div class="figure-wrap">${barChart({ xValues: YEARS, yValues: CPI_RATE.points.map((p) => p.v), title: "CPI inflation 2015 to 2024", label: (v) => v.toFixed(1) + "%", color: "#b7791f", axisLabel: "% per year" })}</div>
  <p class="figure-note">${esc(CPI_RATE.note)}</p>
  <div class="figure-wrap">${lineChart({ xValues: YEARS, yValues: CPI_LEVEL.points.map((p) => p.v), title: "CPI index 2015 to 2024", label: (v) => v.toFixed(1), color: "#14304d", axisLabel: "Index, 1982–84 = 100" })}</div>
  ${srcLine("U.S. Bureau of Labor Statistics, Consumer Price Index (CPI-U), annual averages.")}
</section>
<section class="panel">
  <h2>What got more expensive in 2024?</h2>
  <p class="hint">Price change over the 12 months to December 2024, by category.</p>
  <div class="figure-wrap">${rowChart({ entries: groups, title: "Price change by category, December 2024", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" })}</div>
  <p class="figure-note">Shelter — rents and owners' costs — was the biggest driver: gain 4.6% over the year. Energy was the only major category to fall.</p>
  ${srcLine("U.S. Bureau of Labor Statistics, Consumer Price Index news release, December 2024.")}
</section>
<section class="panel">
  <h2>What is an old dollar worth today?</h2>
  <p class="hint">Pick an amount and a year. The calculator uses the annual-average CPI-U to restate it in 2024 dollars.</p>
  <div class="calc-box">
    <div><label for="calc-amount">Amount ($)</label><input type="number" id="calc-amount" min="1" max="100000000" step="1" value="${esc(String(amount))}"></div>
    <div><label for="calc-year">From year</label><select id="calc-year">${options}</select></div>
    <button type="button" class="btn-main" id="calc-go">Work it out</button>
  </div>
  <div class="calc-result" id="calc-outcome" aria-live="polite">
    <span class="calc-total">${fmtMoney(result)}</span><br>
    $${fmtInt(amount)} in ${fromYear} buys what $${fmtInt(result)} bought in 2024 — prices rose ${pct}% over that span.
  </div>
  <p class="source-line"><strong>How it works:</strong> ${fmtInt(amount)} × (CPI 2024 ÷ CPI ${fromYear}) = ${fmtInt(amount)} × (${CPI_LEVEL.points[iTo].v} ÷ ${CPI_LEVEL.points[iFrom].v}) = $${fmtInt(result)}. Annual-average CPI-U, Bureau of Labor Statistics.</p>
</section>`;
}

// ---------- Trade ----------

export function renderTrade(state) {
  const mode = state.tradeMode || "deficits";
  const partners = mode === "surpluses"
    ? PARTNERS.filter((p) => p.net > 0).sort((a, b) => b.net - a.net)
    : mode === "all"
      ? PARTNERS.slice().sort((a, b) => a.net - b.net)
      : PARTNERS.filter((p) => p.net < 0).sort((a, b) => a.net - b.net);
  const pills = [
    pillBtn("data-trade-mode", "deficits", "Largest deficits", mode === "deficits"),
    pillBtn("data-trade-mode", "surpluses", "Largest surpluses", mode === "surpluses"),
    pillBtn("data-trade-mode", "all", "All listed", mode === "all"),
  ].join("");
  const rows = partners.map((p) =>
    `<tr><td>${esc(p.partner)}</td><td class="num">$${p.sold.toFixed(1)}B</td>` +
    `<td class="num">$${p.bought.toFixed(1)}B</td>` +
    `<td class="num ${p.net < 0 ? "loss" : "gain"}">${p.net < 0 ? "−" : "+"}$${Math.abs(p.net).toFixed(1)}B</td></tr>`,
  ).join("");
  return `
${headBlock("Trade", "The United States exported <strong>$3.19 trillion</strong> of goods and services in 2024 and imported <strong>$4.11 trillion</strong> — a deficit of <strong>$918.4 billion</strong>, 3.1% of GDP.")}
<div class="stat-grid">
  ${kpiTile("Exports · 2024", "$3.19T", "Up <b>3.9%</b> on 2023; services <b>$1.11T</b>", "green")}
  ${kpiTile("Imports · 2024", "$4.11T", "Up <b>6.6%</b> on 2023; goods <b>$3.30T</b>", "red")}
  ${kpiTile("Deficit · 2024", "$918.4B", "Goods <b>−$1,211.7B</b>, services <b>+$293.4B</b>", "")}
</div>
<section class="panel">
  <h2>The deficit, 2020–2024</h2>
  <p class="hint">Goods and services balance, $ billion. Negative is a deficit.</p>
  <div class="figure-wrap">${barChart({ xValues: TRADE.spanYears, yValues: TRADE.netBalance.map((p) => p.v), title: "Trade balance 2020 to 2024", label: (v) => "$" + fmtInt(v) + "B", color: "#b3402e", axisLabel: "$ billion" })}</div>
  <p class="figure-note">${esc(TRADE.note)}</p>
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
  ${srcLine("Census Bureau and Bureau of Economic Analysis, U.S. International Trade in Goods and Services, Annual 2024 (BEA 25-04), balance-of-payments basis.")}
</section>
<section class="panel">
  <h2>By trading partner</h2>
  <p class="hint">Goods trade, 2024, $ billion, Census basis. Mexico was the largest source of goods imports for the second year running, at $505.9 billion.</p>
  <div class="toolbar" role="group" aria-label="Which partners to show">
    <span class="toolbar-label">Show</span>
    <span class="pill-group">${pills}</span>
  </div>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>Goods trade by partner, 2024 (Census Bureau, Census basis)</caption>
    <thead><tr><th>Partner</th><th class="num">US exports</th><th class="num">US imports</th><th class="num">Balance</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  </div>
  <p class="source-line"><strong>Source:</strong> U.S. Census Bureau, goods trade by country, 2024, Census basis. The European Union is counted as one partner.</p>
</section>`;
}

// ---------- Budget ----------

export function renderBudget(state) {
  const unit = state.debtUnit || "total";
  const perResident = DEBT.points.map((d, i) =>
    Math.round((d.v * 1e12) / (POP.points[i].v * 1e6)),
  );
  const chartValues = unit === "total" ? DEBT.points.map((p) => p.v) : perResident;
  const chartLabel = unit === "total" ? (v) => "$" + v.toFixed(1) + "T" : (v) => "$" + fmtInt(v);
  const pills = [
    pillBtn("data-debt-unit", "total", "Total debt", unit === "total"),
    pillBtn("data-debt-unit", "perperson", "Per resident", unit === "perperson"),
  ].join("");
  const rows = YEARS.map((y, i) =>
    `<tr><td>${y}</td><td class="num">$${DEBT.points[i].v.toFixed(2)}T</td>` +
    `<td class="num">${fmtMoney(perResident[i])}</td></tr>`,
  ).join("");
  return `
${headBlock("Budget", "The federal government collected <strong>$4.92 trillion</strong> and spent <strong>$6.75 trillion</strong> in fiscal year 2024 — a deficit of <strong>$1.83 trillion</strong>. Total federal debt stood at <strong>$36.22 trillion</strong> on December 31, 2024.")}
<div class="stat-grid">
  ${kpiTile("Federal debt · Dec 2024", "$36.22T", "About <b>$106,500</b> per resident", "red")}
  ${kpiTile("Deficit · FY 2024", "$1.83T", "Receipts <b>$4.92T</b>, outlays <b>$6.75T</b>", "")}
  ${kpiTile("Interest · FY 2024", "$881B", "Up <b>34%</b> on FY 2023; more than defense", "gold")}
</div>
<section class="panel">
  <h2>Federal debt, 2015–2024</h2>
  <p class="hint">Total public debt outstanding on December 31. Switch the units — the chart and table follow.</p>
  <div class="toolbar" role="group" aria-label="Choose the units">
    <span class="toolbar-label">Show as</span>
    <span class="pill-group">${pills}</span>
  </div>
  <div class="figure-wrap">${lineChart({ xValues: YEARS, yValues: chartValues, title: "Federal debt 2015 to 2024", label: chartLabel, color: "#b3402e", axisLabel: unit === "total" ? "$ trillion" : "$ per resident" })}</div>
  <p class="figure-note">${esc(DEBT.note)}</p>
  <div class="table-scroll">
  <table class="figures-table">
    <caption>Federal debt, December 31 (U.S. Treasury, Debt to the Penny)</caption>
    <thead><tr><th>Year</th><th class="num">Total debt</th><th class="num">Per resident</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  </div>
  ${srcLine("U.S. Department of the Treasury, Debt to the Penny. Per-resident figures divide the debt by the Census Bureau population estimate for that year.")}
</section>
<section class="panel">
  <h2>The deficit, by fiscal year</h2>
  <p class="hint">Fiscal years run October to September. The pandemic years dominate the picture.</p>
  <div class="figure-wrap">${barChart({ xValues: YEARS, yValues: DEFICIT.points.map((p) => p.v), title: "Federal deficit by fiscal year", label: (v) => "$" + v.toFixed(2) + "T", color: "#b3402e", axisLabel: "$ trillion" })}</div>
  <p class="figure-note">${esc(DEFICIT.note)}</p>
  ${srcLine("U.S. Department of the Treasury, Monthly Treasury Statement.")}
</section>
<div class="note-box"><p><strong>Where the money went in FY 2024:</strong> Social Security $1.46 trillion, Medicare and Medicaid $1.65 trillion, defense $0.87 trillion, net interest $0.88 trillion — interest alone now costs more than defense.</p></div>`;
}

// ---------- Methods ----------

export function renderMethods() {
  const rows = SOURCES.map((s) =>
    `<tr><td>${esc(s.org)}</td><td>${esc(s.release)}</td><td>${esc(s.covers)}</td><td>${esc(s.when)}</td></tr>`,
  ).join("");
  return `
${headBlock("Sources & methods", "Every figure on this site comes from a published release of a United States federal statistical agency. Nothing is estimated by this site, and nothing is fetched from the internet when you browse it.")}
<section class="panel">
  <h2>Where each figure comes from</h2>
  <div class="table-scroll">
  <table class="figures-table">
    <thead><tr><th>Publisher</th><th>Release</th><th>What it covers</th><th>Published</th></tr></thead>
    <tbody>${rows}</tbody>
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

export function renderMissing() {
  return `<div class="missing-page"><h1>That section does not exist</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p></div>`;
}

// CSV of the headline series, for the download button.
export function buildCsv() {
  const lines = ["America by the Numbers — headline series, 2015-2024", "Sources: Census Bureau, BEA, BLS, U.S. Treasury (see Sources & methods page)", ""];
  const perHead = perPersonGdp();
  lines.push("Year,Population (million),Nominal GDP ($ trillion),Real GDP growth (%),GDP per person ($),Unemployment rate (%),CPI index (1982-84=100),CPI inflation (%),Federal debt Dec 31 ($ trillion),Federal deficit FY ($ trillion)");
  YEARS.forEach((y, i) => {
    lines.push([y, POP.points[i].v, GDP_NOMINAL.points[i].v, GDP_REAL.points[i].v, perHead[i], JOBS.points[i].v, CPI_LEVEL.points[i].v, CPI_RATE.points[i].v, DEBT.points[i].v, DEFICIT.points[i].v].join(","));
  });
  lines.push("", "Trade balance, goods and services ($ billion)");
  lines.push("Year,Balance");
  TRADE.netBalance.forEach((p) => lines.push(`${p.y},${p.v}`));
  return lines.join("\n");
}
