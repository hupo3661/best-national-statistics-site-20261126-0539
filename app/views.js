// America by the Numbers — page templates.
//
// One function per section. Each page is plain HTML built from data.js:
// a headline, key figures, a chart with its data table, and a source
// note. Interactive controls are plain buttons, selects and inputs;
// main.js wires them up. Nothing here fetches anything.

import {
  YEARS, POP, STATE_POP, GDP_NOMINAL, GDP_GROWTH, GDP_MIX,
  JOBS, INDUSTRIES, CPI_LEVEL, CPI_RATE, CPI_GROUPS,
  TRADE, PARTNERS, DEBT, DEFICIT, LIVING, SOURCE_TABLE,
} from "./data.js";
import { drawLine, drawBars, drawRows, drawDonut } from "./charts.js";

export function num(n) {
  return Math.round(n).toLocaleString("en-US");
}
export function usd(n) {
  return "$" + num(n);
}
function pct1(n) {
  return (Math.round(n * 10) / 10).toFixed(1) + "%";
}
function html(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}
function cite(text) {
  return `<p class="cite-line"><strong>Source:</strong> ${html(text)}</p>`;
}
function head(title, intro) {
  return `<div class="sheet-head"><h1>${html(title)}</h1><p class="intro">${intro}</p></div>`;
}
function statCard(tag, value, sub, tone, href) {
  const inner = `<div class="stat-tag">${html(tag)}</div><div class="stat-num">${html(value)}</div><p class="stat-sub">${sub}</p>`;
  return `<div class="stat ${tone || ""}">${href ? `<a href="${href}">${inner}</a>` : inner}</div>`;
}
// GDP per person, current dollars, from the nominal GDP and population series.
export function perPersonGdp() {
  return YEARS.map((y, i) => Math.round((GDP_NOMINAL.series[i] * 1e12) / (POP.series[i] * 1e6)));
}

// ---------- Overview ----------

export function pageOverview(state) {
  const measure = state.ovMeasure || "nominal";
  const perCapita = perPersonGdp();
  let chartHtml = "";
  let tableRows = "";
  let chartTitle = "";
  let chartNote = "";
  if (measure === "nominal") {
    chartTitle = "Nominal GDP, $ trillion";
    chartHtml = drawLine({ xs: YEARS, ys: GDP_NOMINAL.series, heading: "Nominal GDP 2015 to 2024", label: (v) => "$" + v.toFixed(1) + "T", hue: "#14304d", axis: "$ trillion" });
    tableRows = YEARS.map((y, i) => `<tr><td>${y}</td><td class="r">$${GDP_NOMINAL.series[i].toFixed(1)}T</td><td class="r">${GDP_GROWTH.series[i] > 0 ? "+" : ""}${GDP_GROWTH.series[i].toFixed(1)}%</td><td class="r">${usd(perCapita[i])}</td></tr>`).join("");
    chartNote = "Nominal GDP reached $29.2 trillion in 2024. Real growth — output after inflation — was 2.8%.";
  } else if (measure === "growth") {
    chartTitle = "Real GDP growth, % per year";
    chartHtml = drawBars({ xs: YEARS, ys: GDP_GROWTH.series, heading: "Real GDP growth 2015 to 2024", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", hue: "#1f7a6b", axis: "% change" });
    tableRows = YEARS.map((y, i) => `<tr><td>${y}</td><td class="r">$${GDP_NOMINAL.series[i].toFixed(1)}T</td><td class="r">${GDP_GROWTH.series[i] > 0 ? "+" : ""}${GDP_GROWTH.series[i].toFixed(1)}%</td><td class="r">${usd(perCapita[i])}</td></tr>`).join("");
    chartNote = "The 2020 fall of 2.2% was the pandemic recession; growth rebounded 6.1% in 2021 and has run at 2.5% to 2.9% since.";
  } else {
    chartTitle = "GDP per person, current dollars";
    chartHtml = drawLine({ xs: YEARS, ys: perCapita, heading: "GDP per person 2015 to 2024", label: (v) => "$" + num(v), hue: "#b7791f", axis: "$ per person" });
    tableRows = YEARS.map((y, i) => `<tr><td>${y}</td><td class="r">$${GDP_NOMINAL.series[i].toFixed(1)}T</td><td class="r">${GDP_GROWTH.series[i] > 0 ? "+" : ""}${GDP_GROWTH.series[i].toFixed(1)}%</td><td class="r">${usd(perCapita[i])}</td></tr>`).join("");
    chartNote = "GDP per person was about $85,800 in 2024 — nominal GDP divided by the 340.1 million population.";
  }
  const seg = (id, label, pressed) => `<button type="button" data-ov-measure="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${head("America by the Numbers", "The United States in figures — <strong>340.1 million people</strong>, a <strong>$29.2 trillion economy</strong>, and the official statistics behind them, each with its source and year.")}
<div class="stat-grid">
  ${statCard("Population · 2024", "340.1m", "Up <b>+0.98%</b> on 2023 — fastest growth since 2001", "brass", "#/population")}
  ${statCard("GDP · 2024", "$29.2T", "Real growth <b>+2.8%</b> in 2024", "", "#/economy")}
  ${statCard("GDP per person · 2024", "$85,800", "Current dollars, 340.1m people", "", "#/economy")}
  ${statCard("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "pine", "#/jobs")}
  ${statCard("Inflation (CPI) · 2024", "2.9%", "Annual average; <b>2.9%</b> in December 2024", "pine", "#/prices")}
  ${statCard("Median household income · 2024", "$81,850", "Poverty rate <b>11.1%</b>", "rust", "#/methods")}
</div>
<section class="panel">
  <h2>${html(chartTitle)}</h2>
  <p class="hint">Switch the measure — the chart and the table change together.</p>
  <div class="toolbar" role="group" aria-label="Choose a measure">
    <span class="tool-tag">Measure</span>
    <span class="pill">${seg("nominal", "Nominal GDP", measure === "nominal")}${seg("growth", "Real growth", measure === "growth")}${seg("percapita", "GDP per person", measure === "percapita")}</span>
  </div>
  <div class="fig">${chartHtml}</div>
  <p class="fig-note">${html(chartNote)}</p>
  <div class="grid-scroll">
  <table class="grid">
    <caption>United States GDP, 2015–2024 (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="r">Nominal GDP</th><th class="r">Real growth</th><th class="r">GDP per person</th></tr></thead>
    <tbody>${tableRows}</tbody>
  </table>
  </div>
  ${cite("Bureau of Economic Analysis, National Income and Product Accounts; population: Census Bureau, Vintage 2024 estimates.")}
</section>
<div class="cols-2">
  <section class="panel">
    <h2>At a glance</h2>
    <ul class="points">
      <li><strong>340.1 million people</strong> on July 1, 2024 — up 3.3 million in a year, mostly from migration.</li>
      <li><strong>158.3 million payroll jobs</strong> in December 2024; average hourly pay <strong>$35.69</strong>.</li>
      <li><strong>$3.19 trillion exported, $4.11 trillion imported</strong> in 2024; a <strong>$918 billion</strong> deficit.</li>
      <li><strong>$36.2 trillion</strong> of federal debt at the end of 2024; the fiscal 2024 deficit was <strong>$1.83 trillion</strong>.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>Explore the sections</h2>
    <div class="link-grid" style="grid-template-columns:1fr">
      <a class="link-tile" href="#/population"><h3>Population <span class="arrow">→</span></h3><p>How many people, how old they are, and where they live — all 50 states.</p></a>
      <a class="link-tile" href="#/prices"><h3>Prices <span class="arrow">→</span></h3><p>What inflation did to the dollar, and a calculator for any year since 2015.</p></a>
    </div>
  </section>
</div>`;
}

// ---------- Population ----------

export function stateTableRows(state) {
  const q = (state.stFind || "").trim().toLowerCase();
  const scope = state.stScope || "top10";
  let rows = STATE_POP.filter((s) => !q || s.state.toLowerCase().includes(q));
  const key = state.stKey || "people";
  const dir = state.stDir || -1;
  rows = rows.slice().sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return cmp * dir;
  });
  const shown = scope === "top10" && !q ? rows.slice(0, 10) : rows;
  if (shown.length === 0) return `<tr><td colspan="4">No state matches “${html(state.stFind || "")}”. Try another spelling.</td></tr>`;
  return shown.map((s, i) => {
    const rank = scope === "top10" && !q ? i + 1 : STATE_POP.findIndex((x) => x.state === s.state) + 1;
    return `<tr><td>${rank}</td><td>${html(s.state)}</td><td class="r">${num(s.people)}</td><td class="r">${s.pct.toFixed(1)}%</td></tr>`;
  }).join("");
}

export function pagePopulation(state) {
  const scope = state.stScope || "top10";
  const age = drawDonut({
    parts: POP.ages.map((b) => ({ name: b.label, pct: b.pct, pctText: b.pct.toFixed(1) + "% of the population", middle: "340.1m", middleSub: "people, 2024" })),
    heading: "Population by age group, 2024",
  });
  const sortBtn = (key, label) => {
    const active = (state.stKey || "people") === key;
    const arrow = active ? ((state.stDir || -1) === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-btn" data-st-sort="${key}">${label}<span class="dir">${arrow}</span></button>`;
  };
  return `
${head("Population", "The United States had <strong>340.1 million residents</strong> on July 1, 2024 — up <strong>0.98%</strong> in a year, the fastest growth since 2001. Net international migration added 2.8 million people, 84% of the increase.")}
<div class="stat-grid">
  ${statCard("Population · 2024", "340.1m", "Up <b>3.3m</b> on 2023", "brass")}
  ${statCard("Growth · 2023–24", "+0.98%", "Fastest since 2001; low was <b>+0.2%</b> in 2021", "")}
  ${statCard("Median age · 2024", "39.1", "Years; <b>17.9%</b> of people are 65 or over", "pine")}
</div>
<section class="panel">
  <h2>Population, 2015–2024</h2>
  <p class="hint">Resident population on July 1 of each year, in millions.</p>
  <div class="fig">${drawLine({ xs: YEARS, ys: POP.series, heading: "United States population 2015 to 2024", label: (v) => v.toFixed(1) + "m", hue: "#14304d", axis: "Million people" })}</div>
  <p class="fig-note">${html(POP.blurb)}</p>
  ${cite("U.S. Census Bureau, Vintage 2024 National Population Estimates.")}
</section>
<div class="cols-2">
  <section class="panel">
    <h2>How old is the country?</h2>
    <p class="hint">Share of the population by age group, 2024.</p>
    <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
      <div style="flex:0 0 220px;max-width:100%">${age.svg}</div>
      <div style="flex:1;min-width:220px">${age.legend}</div>
    </div>
    <p class="cite-line"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 estimates. Median age 39.1 years.</p>
  </section>
  <section class="panel">
    <h2>Three facts</h2>
    <ul class="points">
      <li><strong>California</strong> is the largest state at 39.4 million people — more than the smallest 21 states combined.</li>
      <li><strong>Texas</strong> added the most people in 2023–24, ahead of Florida and California.</li>
      <li><strong>Wyoming</strong> is the smallest state at about 588,000 people — fewer than many single cities.</li>
    </ul>
    <p class="cite-line"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 State Population Estimates.</p>
  </section>
</div>
<section class="panel">
  <h2>Every state</h2>
  <p class="hint">Population on July 1, 2024, rounded to the nearest thousand. Search a name, or sort any column.</p>
  <div class="toolbar">
    <label class="tool-tag" for="state-find">Search</label>
    <input type="text" id="state-find" class="find-box" placeholder="Type a state name…" value="${html(state.stFind || "")}" autocomplete="off">
    <span class="pill" role="group" aria-label="How many states to show">
      <button type="button" data-st-scope="top10" aria-pressed="${scope === "top10"}">Top 10</button>
      <button type="button" data-st-scope="all" aria-pressed="${scope === "all"}">All 50 states + DC</button>
    </span>
  </div>
  <div class="grid-scroll">
  <table class="grid">
    <caption>State populations, July 1, 2024 (Census Bureau, Vintage 2024)</caption>
    <thead><tr><th>Rank</th><th>${sortBtn("state", "State")}</th><th class="r">${sortBtn("people", "Population")}</th><th class="r">${sortBtn("pct", "Share of US")}</th></tr></thead>
    <tbody id="state-body">${stateTableRows(state)}</tbody>
  </table>
  </div>
  <p class="cite-line"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 State Population Estimates. Shares are of the 340.1 million national total.</p>
</section>`;
}

// ---------- Economy ----------

export function pageEconomy(state) {
  const span = state.ecSpan || "all";
  const idx = span === "early" ? [0, 1, 2, 3, 4] : span === "recent" ? [5, 6, 7, 8, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const years = idx.map((i) => YEARS[i]);
  const nominal = idx.map((i) => GDP_NOMINAL.series[i]);
  const growth = idx.map((i) => GDP_GROWTH.series[i]);
  const perCapita = perPersonGdp();
  const seg = (id, label, pressed) => `<button type="button" data-ec-span="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${head("Economy", "The United States produced <strong>$29.2 trillion</strong> of goods and services in 2024 — the world's largest economy. Real output grew <strong>2.8%</strong>, and GDP per person was about <strong>$85,800</strong>.")}
<div class="stat-grid">
  ${statCard("GDP · 2024", "$29.2T", "Current dollars; <b>$23.5T</b> in 2017 dollars", "brass")}
  ${statCard("Real growth · 2024", "+2.8%", "After <b>+2.9%</b> in 2023", "pine")}
  ${statCard("GDP per person · 2024", "$85,800", "About <b>$69,200</b> in 2017 dollars", "")}
</div>
<section class="panel">
  <h2>GDP, 2015–2024</h2>
  <p class="hint">Nominal GDP in $ trillion. Pick a span — the chart, the growth bars and the table follow it.</p>
  <div class="toolbar" role="group" aria-label="Choose a span of years">
    <span class="tool-tag">Years</span>
    <span class="pill">${seg("all", "2015–2024", span === "all")}${seg("early", "2015–2019", span === "early")}${seg("recent", "2020–2024", span === "recent")}</span>
  </div>
  <div class="fig">${drawLine({ xs: years, ys: nominal, heading: "Nominal GDP", label: (v) => "$" + v.toFixed(1) + "T", hue: "#14304d", axis: "$ trillion" })}</div>
  <p class="fig-note">${html(GDP_NOMINAL.blurb)}</p>
  <div class="fig">${drawBars({ xs: years, ys: growth, heading: "Real GDP growth", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", hue: "#1f7a6b", axis: "% change" })}</div>
  <p class="fig-note">${html(GDP_GROWTH.blurb)}</p>
  <div class="grid-scroll">
  <table class="grid">
    <caption>GDP by year (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="r">Nominal GDP</th><th class="r">Real growth</th><th class="r">GDP per person</th></tr></thead>
    <tbody>${idx.map((i) => `<tr><td>${YEARS[i]}</td><td class="r">$${GDP_NOMINAL.series[i].toFixed(1)}T</td><td class="r">${GDP_GROWTH.series[i] > 0 ? "+" : ""}${GDP_GROWTH.series[i].toFixed(1)}%</td><td class="r">${usd(perCapita[i])}</td></tr>`).join("")}</tbody>
  </table>
  </div>
  ${cite("Bureau of Economic Analysis, National Income and Product Accounts, annual release.")}
</section>
<section class="panel">
  <h2>What the economy is made of</h2>
  <p class="hint">GDP by expenditure, 2024, as a share of GDP. Households do most of the spending.</p>
  <div class="fig">${drawRows({ rows: GDP_MIX.map((e) => ({ name: e.part, amount: e.pct, hue: e.pct < 0 ? "#b3402e" : undefined })), heading: "GDP by expenditure, 2024", label: (v) => v + "% of GDP" })}</div>
  <ul class="points">
    ${GDP_MIX.map((e) => `<li><strong>${html(e.part)} — ${e.pct}%:</strong> ${html(e.about)}.</li>`).join("")}
  </ul>
  ${cite("Bureau of Economic Analysis, 2024. Shares are rounded and add to 100% (68 + 18 + 17 − 3).")}
</section>`;
}

// ---------- Jobs ----------

export function pageJobs(state) {
  const key = state.indKey || "pct";
  const dir = state.indDir || -1;
  const rows = INDUSTRIES.slice().sort((a, b) => {
    const cmp = key === "industry" ? a.industry.localeCompare(b.industry) : a.pct - b.pct;
    return cmp * dir;
  });
  const sortBtn = (k, label) => {
    const active = key === k;
    const arrow = active ? (dir === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-btn" data-ind-sort="${k}">${label}<span class="dir">${arrow}</span></button>`;
  };
  return `
${head("Jobs", "The unemployment rate averaged <strong>4.0%</strong> in 2024, and employers had <strong>158.3 million</strong> people on payrolls in December 2024. Average hourly pay was <strong>$35.69</strong>, up 3.9% on the year.")}
<div class="stat-grid">
  ${statCard("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "pine")}
  ${statCard("Payroll jobs · Dec 2024", "158.3m", "Up <b>256,000</b> in December alone", "brass")}
  ${statCard("In the labor force · 2024", "62.5%", "Share of people 16+ working or looking", "")}
</div>
<section class="panel">
  <h2>Unemployment, 2015–2024</h2>
  <p class="hint">Civilian unemployment rate, annual average, percent.</p>
  <div class="fig">${drawLine({ xs: YEARS, ys: JOBS.series, heading: "Unemployment rate 2015 to 2024", label: (v) => v.toFixed(1) + "%", hue: "#b3402e", axis: "% of labor force" })}</div>
  <p class="fig-note">${html(JOBS.blurb)} The rate stayed below 4% for 28 straight months, February 2022 to May 2024 — the longest run since the 1970s.</p>
  ${cite("U.S. Bureau of Labor Statistics, Current Population Survey (LNS14000000).")}
</section>
<section class="panel">
  <h2>Where the jobs are</h2>
  <p class="hint">Share of all 158.3 million nonfarm payroll jobs, by industry, December 2024. Sort any column.</p>
  <div class="fig">${drawRows({ rows: INDUSTRIES.slice(0, 8).map((s) => ({ name: s.industry, amount: s.pct, hue: "#1f7a6b" })), heading: "Largest industries by payroll jobs", label: (v) => v.toFixed(1) + "%" })}</div>
  <div class="grid-scroll">
  <table class="grid">
    <caption>Payroll jobs by industry, December 2024 (BLS, Current Employment Statistics)</caption>
    <thead><tr><th>${sortBtn("industry", "Industry")}</th><th class="r">${sortBtn("pct", "Share of payroll jobs")}</th><th class="r">Jobs, approx.</th></tr></thead>
    <tbody>${rows.map((s) => `<tr><td>${html(s.industry)}</td><td class="r">${s.pct.toFixed(1)}%</td><td class="r">${(JOBS.payroll * s.pct / 100).toFixed(1)}m</td></tr>`).join("")}</tbody>
  </table>
  </div>
  <p class="cite-line"><strong>Source:</strong> U.S. Bureau of Labor Statistics, Current Employment Statistics, December 2024. Job counts are the shares applied to the 158.3 million total, rounded to 0.1 million.</p>
</section>
<div class="aside-note pine"><p><strong>Pay, in plain terms:</strong> average hourly earnings for private-sector workers were $35.69 in December 2024, up 3.9% on December 2023 — faster than the 2.9% rise in consumer prices, so real pay rose.</p></div>`;
}

// ---------- Prices ----------

export function pagePrices(state) {
  const amount = state.calcSum ?? 100;
  const fromYear = state.calcFrom ?? 2015;
  const iFrom = YEARS.indexOf(fromYear);
  const iTo = YEARS.indexOf(2024);
  const result = amount * (CPI_LEVEL.series[iTo] / CPI_LEVEL.series[iFrom]);
  const pct = ((CPI_LEVEL.series[iTo] / CPI_LEVEL.series[iFrom] - 1) * 100).toFixed(1);
  return `
${head("Prices", "Consumer prices rose <strong>2.9%</strong> in 2024 — down from the 8.0% peak of 2022. A basket that cost <strong>$100 in 2015</strong> cost <strong>$132.36 in 2024</strong>.")}
<div class="stat-grid">
  ${statCard("Inflation · 2024", "2.9%", "Annual average CPI; <b>2.9%</b> in Dec 2024", "pine")}
  ${statCard("Core inflation · Dec 2024", "3.2%", "Excluding food and energy", "")}
  ${statCard("CPI index · 2024", "313.7", "1982–84 = 100; was <b>237.0</b> in 2015", "brass")}
</div>
<section class="panel">
  <h2>Inflation, 2015–2024</h2>
  <p class="hint">Annual average change in the Consumer Price Index, percent.</p>
  <div class="fig">${drawBars({ xs: YEARS, ys: CPI_RATE.series, heading: "CPI inflation 2015 to 2024", label: (v) => v.toFixed(1) + "%", hue: "#b7791f", axis: "% per year" })}</div>
  <p class="fig-note">${html(CPI_RATE.blurb)}</p>
  <div class="fig">${drawLine({ xs: YEARS, ys: CPI_LEVEL.series, heading: "CPI index 2015 to 2024", label: (v) => v.toFixed(1), hue: "#14304d", axis: "Index, 1982–84 = 100" })}</div>
  ${cite("U.S. Bureau of Labor Statistics, Consumer Price Index (CPI-U), annual averages.")}
</section>
<section class="panel">
  <h2>What got more expensive in 2024?</h2>
  <p class="hint">Price change over the 12 months to December 2024, by category.</p>
  <div class="fig">${drawRows({ rows: CPI_GROUPS.map((c) => ({ name: c.group, amount: c.change, hue: c.change < 0 ? "#b3402e" : "#1f7a6b" })), heading: "Price change by category, December 2024", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" })}</div>
  <p class="fig-note">Shelter — rents and owners' costs — was the biggest driver: up 4.6% over the year. Energy was the only major category to fall.</p>
  ${cite("U.S. Bureau of Labor Statistics, Consumer Price Index news release, December 2024.")}
</section>
<section class="panel">
  <h2>What is an old dollar worth today?</h2>
  <p class="hint">Pick an amount and a year. The calculator uses the annual-average CPI-U to restate it in 2024 dollars.</p>
  <div class="calc-row">
    <div><label for="calc-sum">Amount ($)</label><input type="number" id="calc-sum" min="1" max="100000000" step="1" value="${html(String(amount))}"></div>
    <div><label for="calc-from">From year</label><select id="calc-from">${YEARS.slice(0, 9).map((y) => `<option value="${y}"${y === fromYear ? " selected" : ""}>${y}</option>`).join("")}</select></div>
    <button type="button" class="action" id="calc-run">Work it out</button>
  </div>
  <div class="answer" id="calc-result" aria-live="polite">
    <span class="big">${usd(result)}</span><br>
    $${num(amount)} in ${fromYear} buys what $${num(result)} bought in 2024 — prices rose ${pct}% over that span.
  </div>
  <p class="cite-line"><strong>How it works:</strong> ${num(amount)} × (CPI 2024 ÷ CPI ${fromYear}) = ${num(amount)} × (${CPI_LEVEL.series[iTo]} ÷ ${CPI_LEVEL.series[iFrom]}) = $${num(result)}. Annual-average CPI-U, Bureau of Labor Statistics.</p>
</section>`;
}

// ---------- Trade ----------

export function pageTrade(state) {
  const mode = state.trMode || "deficits";
  const partners = mode === "surpluses"
    ? PARTNERS.filter((p) => p.gap > 0).sort((a, b) => b.gap - a.gap)
    : mode === "all"
      ? PARTNERS.slice().sort((a, b) => a.gap - b.gap)
      : PARTNERS.filter((p) => p.gap < 0).sort((a, b) => a.gap - b.gap);
  const seg = (id, label, pressed) => `<button type="button" data-tr-mode="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${head("Trade", "The United States exported <strong>$3.19 trillion</strong> of goods and services in 2024 and imported <strong>$4.11 trillion</strong> — a deficit of <strong>$918.4 billion</strong>, 3.1% of GDP.")}
<div class="stat-grid">
  ${statCard("Exports · 2024", "$3.19T", "Up <b>3.9%</b> on 2023; services <b>$1.11T</b>", "pine")}
  ${statCard("Imports · 2024", "$4.11T", "Up <b>6.6%</b> on 2023; goods <b>$3.30T</b>", "rust")}
  ${statCard("Deficit · 2024", "$918.4B", "Goods <b>−$1,211.7B</b>, services <b>+$293.4B</b>", "")}
</div>
<section class="panel">
  <h2>The deficit, 2020–2024</h2>
  <p class="hint">Goods and services balance, $ billion. Negative is a deficit.</p>
  <div class="fig">${drawBars({ xs: TRADE.yrs, ys: TRADE.gap, heading: "Trade balance 2020 to 2024", label: (v) => "$" + num(v) + "B", hue: "#b3402e", axis: "$ billion" })}</div>
  <p class="fig-note">${html(TRADE.blurb)}</p>
  <div class="grid-scroll">
  <table class="grid">
    <caption>Trade in goods and services, $ billion (Census Bureau and BEA)</caption>
    <thead><tr><th>Year</th><th class="r">Exports</th><th class="r">Imports</th><th class="r">Balance</th></tr></thead>
    <tbody>
      <tr><td>2024</td><td class="r">$3,191.6B</td><td class="r">$4,110.0B</td><td class="r down">−$918.4B</td></tr>
      <tr><td>2023</td><td class="r">$3,071.8B</td><td class="r">$3,856.7B</td><td class="r down">−$784.9B</td></tr>
    </tbody>
  </table>
  </div>
  ${cite("Census Bureau and Bureau of Economic Analysis, U.S. International Trade in Goods and Services, Annual 2024 (BEA 25-04), balance-of-payments basis.")}
</section>
<section class="panel">
  <h2>By trading partner</h2>
  <p class="hint">Goods trade, 2024, $ billion, Census basis. Mexico was the largest source of goods imports for the second year running, at $505.9 billion.</p>
  <div class="toolbar" role="group" aria-label="Which partners to show">
    <span class="tool-tag">Show</span>
    <span class="pill">${seg("deficits", "Largest deficits", mode === "deficits")}${seg("surpluses", "Largest surpluses", mode === "surpluses")}${seg("all", "All listed", mode === "all")}</span>
  </div>
  <div class="grid-scroll">
  <table class="grid">
    <caption>Goods trade by partner, 2024 (Census Bureau, Census basis)</caption>
    <thead><tr><th>Partner</th><th class="r">US exports</th><th class="r">US imports</th><th class="r">Balance</th></tr></thead>
    <tbody>${partners.map((p) => `<tr><td>${html(p.country)}</td><td class="r">$${p.sold.toFixed(1)}B</td><td class="r">$${p.bought.toFixed(1)}B</td><td class="r ${p.gap < 0 ? "down" : "up"}">${p.gap < 0 ? "−" : "+"}$${Math.abs(p.gap).toFixed(1)}B</td></tr>`).join("")}</tbody>
  </table>
  </div>
  <p class="cite-line"><strong>Source:</strong> U.S. Census Bureau, goods trade by country, 2024, Census basis. The European Union is counted as one partner.</p>
</section>`;
}

// ---------- Budget ----------

export function pageBudget(state) {
  const unit = state.dbUnit || "total";
  const perResident = DEBT.series.map((d, i) => Math.round((d * 1e12) / (POP.series[i] * 1e6)));
  const chartValues = unit === "total" ? DEBT.series : perResident;
  const chartLabel = unit === "total" ? (v) => "$" + v.toFixed(1) + "T" : (v) => "$" + num(v);
  const seg = (id, label, pressed) => `<button type="button" data-db-unit="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${head("Budget", "The federal government collected <strong>$4.92 trillion</strong> and spent <strong>$6.75 trillion</strong> in fiscal year 2024 — a deficit of <strong>$1.83 trillion</strong>. Total federal debt stood at <strong>$36.22 trillion</strong> on December 31, 2024.")}
<div class="stat-grid">
  ${statCard("Federal debt · Dec 2024", "$36.22T", "About <b>$106,500</b> per resident", "rust")}
  ${statCard("Deficit · FY 2024", "$1.83T", "Receipts <b>$4.92T</b>, outlays <b>$6.75T</b>", "")}
  ${statCard("Interest · FY 2024", "$881B", "Up <b>34%</b> on FY 2023; more than defense", "brass")}
</div>
<section class="panel">
  <h2>Federal debt, 2015–2024</h2>
  <p class="hint">Total public debt outstanding on December 31. Switch the units — the chart and table follow.</p>
  <div class="toolbar" role="group" aria-label="Choose the units">
    <span class="tool-tag">Show as</span>
    <span class="pill">${seg("total", "Total debt", unit === "total")}${seg("perperson", "Per resident", unit === "perperson")}</span>
  </div>
  <div class="fig">${drawLine({ xs: YEARS, ys: chartValues, heading: "Federal debt 2015 to 2024", label: chartLabel, hue: "#b3402e", axis: unit === "total" ? "$ trillion" : "$ per resident" })}</div>
  <p class="fig-note">${html(DEBT.blurb)}</p>
  <div class="grid-scroll">
  <table class="grid">
    <caption>Federal debt, December 31 (U.S. Treasury, Debt to the Penny)</caption>
    <thead><tr><th>Year</th><th class="r">Total debt</th><th class="r">Per resident</th></tr></thead>
    <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td class="r">$${DEBT.series[i].toFixed(2)}T</td><td class="r">${usd(perResident[i])}</td></tr>`).join("")}</tbody>
  </table>
  </div>
  ${cite("U.S. Department of the Treasury, Debt to the Penny. Per-resident figures divide the debt by the Census Bureau population estimate for that year.")}
</section>
<section class="panel">
  <h2>The deficit, by fiscal year</h2>
  <p class="hint">Fiscal years run October to September. The pandemic years dominate the picture.</p>
  <div class="fig">${drawBars({ xs: YEARS, ys: DEFICIT.series, heading: "Federal deficit by fiscal year", label: (v) => "$" + v.toFixed(2) + "T", hue: "#b3402e", axis: "$ trillion" })}</div>
  <p class="fig-note">${html(DEFICIT.blurb)}</p>
  ${cite("U.S. Department of the Treasury, Monthly Treasury Statement.")}
</section>
<div class="aside-note"><p><strong>Where the money went in FY 2024:</strong> Social Security $1.46 trillion, Medicare and Medicaid $1.65 trillion, defense $0.87 trillion, net interest $0.88 trillion — interest alone now costs more than defense.</p></div>`;
}

// ---------- Methods ----------

export function pageMethods() {
  return `
${head("Sources & methods", "Every figure on this site comes from a published release of a United States federal statistical agency. Nothing is estimated by this site, and nothing is fetched from the internet when you browse it.")}
<section class="panel">
  <h2>Where each figure comes from</h2>
  <div class="grid-scroll">
  <table class="grid">
    <thead><tr><th>Publisher</th><th>Release</th><th>What it covers</th><th>Published</th></tr></thead>
    <tbody>${SOURCE_TABLE.map((s) => `<tr><td>${html(s.org)}</td><td>${html(s.doc)}</td><td>${html(s.topic)}</td><td>${html(s.when)}</td></tr>`).join("")}</tbody>
  </table>
  </div>
</section>
<div class="cols-2">
  <section class="panel">
    <h2>How to read the figures</h2>
    <ul class="points">
      <li><strong>Latest year is 2024</strong> throughout, unless a figure says otherwise (life expectancy is 2023, the latest final figure).</li>
      <li><strong>Nominal</strong> means current dollars; <strong>real</strong> means adjusted for inflation.</li>
      <li><strong>Fiscal years</strong> run October to September, so FY 2024 ended September 30, 2024.</li>
      <li><strong>Trade</strong> figures are on the balance-of-payments basis, except the by-partner table, which is on the Census basis — the two do not add up exactly.</li>
      <li>Values are <strong>rounded for reading</strong> (GDP to $0.1 trillion, state populations to the nearest thousand). Rounding can make shares add to 99% or 101%.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>Living standards</h2>
    <ul class="points">
      <li><strong>Median household income, 2024: $81,850.</strong> Half of households earned more, half less.</li>
      <li><strong>Poverty rate, 2024: 11.1%</strong> of people lived below the official poverty line.</li>
      <li><strong>Life expectancy at birth, 2023: 78.4 years.</strong></li>
    </ul>
    <p class="cite-line"><strong>Source:</strong> U.S. Census Bureau, Income in the United States: 2024 (P60-286); National Center for Health Statistics, United States Life Tables, 2023.</p>
  </section>
</div>
<section class="panel">
  <h2>Take the figures with you</h2>
  <p class="hint">Download the headline series used on this site as a CSV file — population, GDP, unemployment, CPI, trade balance, debt and deficit, 2015–2024. It is generated from the figures on this page, in your browser, with no network request.</p>
  <button type="button" class="action" id="get-csv">Download the figures (CSV)</button>
  <span id="csv-note" style="margin-left:10px;color:var(--soft);font-size:14px" aria-live="polite"></span>
</section>`;
}

export function pageMissing() {
  return `<div class="gone"><h1>That section does not exist</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p></div>`;
}

// CSV of the headline series, for the download button.
export function csvText() {
  const lines = ["America by the Numbers — headline series, 2015-2024", "Sources: Census Bureau, BEA, BLS, U.S. Treasury (see Sources & methods page)", ""];
  const perCapita = perPersonGdp();
  lines.push("Year,Population (million),Nominal GDP ($ trillion),Real GDP growth (%),GDP per person ($),Unemployment rate (%),CPI index (1982-84=100),CPI inflation (%),Federal debt Dec 31 ($ trillion),Federal deficit FY ($ trillion)");
  YEARS.forEach((y, i) => {
    lines.push([y, POP.series[i], GDP_NOMINAL.series[i], GDP_GROWTH.series[i], perCapita[i], JOBS.series[i], CPI_LEVEL.series[i], CPI_RATE.series[i], DEBT.series[i], DEFICIT.series[i]].join(","));
  });
  lines.push("", "Trade balance, goods and services ($ billion)");
  lines.push("Year,Balance");
  TRADE.yrs.forEach((y, i) => lines.push(`${y},${TRADE.gap[i]}`));
  return lines.join("\n");
}
