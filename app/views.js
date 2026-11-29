// America by the Numbers — turning the figures into pages.
//
// Every section is one render function that takes the visitor's page
// state and returns HTML: a heading, headline figures, a chart with a
// table of the same numbers, and a note naming the source. Controls are
// plain buttons, selects and inputs; main.js listens for them. Nothing
// in this file reaches the network.

import {
  CPI_GROUPS, CPI_LEVEL, CPI_RATE, DEBT, DEFICIT, GDP_GROWTH, GDP_MIX,
  GDP_NOMINAL, INDUSTRIES, JOBS, LIVING, PARTNERS, POP, SOURCE_TABLE,
  STATE_POP, TRADE, YEARS,
} from "./data.js";
import { lineChart, barChart, rowChart, donutChart } from "./charts.js";

export function fmtInt(n) {
  return Math.round(n).toLocaleString("en-US");
}
export function fmtUsd(n) {
  return "$" + fmtInt(n);
}
function pctOne(n) {
  return (Math.round(n * 10) / 10).toFixed(1) + "%";
}
function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}
function sourceNote(text) {
  return `<p class="source-note"><strong>Source:</strong> ${esc(text)}</p>`;
}
function pageHead(title, intro) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p class="intro">${intro}</p></div>`;
}
function kpiCard(tag, value, sub, tone, href) {
  const inner = `<div class="kpi-label">${esc(tag)}</div><div class="kpi-value">${esc(value)}</div><p class="kpi-note">${sub}</p>`;
  return `<div class="kpi ${tone || ""}">${href ? `<a href="${href}">${inner}</a>` : inner}</div>`;
}
// GDP per person, current dollars, from the nominal GDP and population series.
export function gdpPerHead() {
  return YEARS.map((y, i) => Math.round((GDP_NOMINAL.values[i] * 1e12) / (POP.values[i] * 1e6)));
}

// ---------- Methods ----------

export function renderMethods() {
  return `
${pageHead("Sources & methods", "Every figure on this site comes from a published release of a United States federal statistical agency. Nothing is estimated by this site, and nothing is fetched from the internet when you browse it.")}
<section class="card">
  <h2>Where each figure comes from</h2>
  <div class="table-wrap">
  <table class="data-table">
    <thead><tr><th>Publisher</th><th>Release</th><th>What it covers</th><th>Published</th></tr></thead>
    <tbody>${SOURCE_TABLE.map((s) => `<tr><td>${esc(s.publisher)}</td><td>${esc(s.release)}</td><td>${esc(s.covers)}</td><td>${esc(s.issued)}</td></tr>`).join("")}</tbody>
  </table>
  </div>
</section>
<div class="two-col">
  <section class="card">
    <h2>How to read the figures</h2>
    <ul class="bullets">
      <li><strong>Latest year is 2024</strong> throughout, unless a figure says otherwise (life expectancy is 2023, the latest final figure).</li>
      <li><strong>Nominal</strong> means current dollars; <strong>real</strong> means adjusted for inflation.</li>
      <li><strong>Fiscal years</strong> run October to September, so FY 2024 ended September 30, 2024.</li>
      <li><strong>Trade</strong> figures are on the balance-of-payments basis, except the by-partner table, which is on the Census basis — the two do not add gain exactly.</li>
      <li>Values are <strong>rounded for reading</strong> (GDP to $0.1 trillion, state populations to the nearest thousand). Rounding can make shares add to 99% or 101%.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Living standards</h2>
    <ul class="bullets">
      <li><strong>Median household income, 2024: $81,850.</strong> Half of households earned more, half less.</li>
      <li><strong>Poverty rate, 2024: 11.1%</strong> of people lived below the official poverty line.</li>
      <li><strong>Life expectancy at birth, 2023: 78.4 years.</strong></li>
    </ul>
    <p class="source-note"><strong>Source:</strong> U.S. Census Bureau, Income in the United States: 2024 (P60-286); National Center for Health Statistics, United States Life Tables, 2023.</p>
  </section>
</div>
<section class="card">
  <h2>Take the figures with you</h2>
  <p class="hint-text">Download the headline series used on this site as a CSV file — population, GDP, unemployment, CPI, trade balance, debt and deficit, 2015–2024. It is generated from the figures on this page, in your browser, with no network request.</p>
  <button type="button" class="btn-primary" id="download-csv">Download the figures (CSV)</button>
  <span id="csv-status" style="margin-left:10px;color:var(--muted);font-size:14px" aria-live="polite"></span>
</section>`;
}

export function renderMissing() {
  return `<div class="not-found"><h1>That section does not exist</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p></div>`;
}

// CSV of the headline series, for the download button.
export function csvExport() {
  const lines = ["America by the Numbers — headline series, 2015-2024", "Sources: Census Bureau, BEA, BLS, U.S. Treasury (see Sources & methods page)", ""];
  const perHead = gdpPerHead();
  lines.push("Year,Population (million),Nominal GDP ($ trillion),Real GDP growth (%),GDP per person ($),Unemployment rate (%),CPI index (1982-84=100),CPI inflation (%),Federal debt Dec 31 ($ trillion),Federal deficit FY ($ trillion)");
  YEARS.forEach((y, i) => {
    lines.push([y, POP.values[i], GDP_NOMINAL.values[i], GDP_GROWTH.values[i], perHead[i], JOBS.values[i], CPI_LEVEL.values[i], CPI_RATE.values[i], DEBT.values[i], DEFICIT.values[i]].join(","));
  });
  lines.push("", "Trade balance, goods and services ($ billion)");
  lines.push("Year,Balance");
  TRADE.years.forEach((y, i) => lines.push(`${y},${TRADE.balance[i]}`));
  return lines.join("\n");
}
// ---------- Budget ----------

export function renderBudget(state) {
  const unit = state.debtUnit || "total";
  const perResident = DEBT.values.map((d, i) => Math.round((d * 1e12) / (POP.values[i] * 1e6)));
  const chartValues = unit === "total" ? DEBT.values : perResident;
  const chartLabel = unit === "total" ? (v) => "$" + v.toFixed(1) + "T" : (v) => "$" + fmtInt(v);
  const switchBtn = (id, label, pressed) => `<button type="button" data-debt-unit="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${pageHead("Budget", "The federal government collected <strong>$4.92 trillion</strong> and spent <strong>$6.75 trillion</strong> in fiscal year 2024 — a deficit of <strong>$1.83 trillion</strong>. Total federal debt stood at <strong>$36.22 trillion</strong> on December 31, 2024.")}
<div class="kpi-grid">
  ${kpiCard("Federal debt · Dec 2024", "$36.22T", "About <b>$106,500</b> per resident", "red")}
  ${kpiCard("Deficit · FY 2024", "$1.83T", "Receipts <b>$4.92T</b>, outlays <b>$6.75T</b>", "")}
  ${kpiCard("Interest · FY 2024", "$881B", "Up <b>34%</b> on FY 2023; more than defense", "gold")}
</div>
<section class="card">
  <h2>Federal debt, 2015–2024</h2>
  <p class="hint-text">Total public debt outstanding on December 31. Switch the units — the chart and table follow.</p>
  <div class="controls" role="group" aria-label="Choose the units">
    <span class="controls-label">Show as</span>
    <span class="seg">${switchBtn("total", "Total debt", unit === "total")}${switchBtn("perperson", "Per resident", unit === "perperson")}</span>
  </div>
  <div class="chart-wrap">${lineChart({ xValues: YEARS, yValues: chartValues, title: "Federal debt 2015 to 2024", label: chartLabel, color: "#b3402e", axisLabel: unit === "total" ? "$ trillion" : "$ per resident" })}</div>
  <p class="chart-note">${esc(DEBT.note)}</p>
  <div class="table-wrap">
  <table class="data-table">
    <caption>Federal debt, December 31 (U.S. Treasury, Debt to the Penny)</caption>
    <thead><tr><th>Year</th><th class="num">Total debt</th><th class="num">Per resident</th></tr></thead>
    <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">$${DEBT.values[i].toFixed(2)}T</td><td class="num">${fmtUsd(perResident[i])}</td></tr>`).join("")}</tbody>
  </table>
  </div>
  ${sourceNote("U.S. Department of the Treasury, Debt to the Penny. Per-resident figures divide the debt by the Census Bureau population estimate for that year.")}
</section>
<section class="card">
  <h2>The deficit, by fiscal year</h2>
  <p class="hint-text">Fiscal years run October to September. The pandemic years dominate the picture.</p>
  <div class="chart-wrap">${barChart({ xValues: YEARS, yValues: DEFICIT.values, title: "Federal deficit by fiscal year", label: (v) => "$" + v.toFixed(2) + "T", color: "#b3402e", axisLabel: "$ trillion" })}</div>
  <p class="chart-note">${esc(DEFICIT.note)}</p>
  ${sourceNote("U.S. Department of the Treasury, Monthly Treasury Statement.")}
</section>
<div class="callout"><p><strong>Where the money went in FY 2024:</strong> Social Security $1.46 trillion, Medicare and Medicaid $1.65 trillion, defense $0.87 trillion, net interest $0.88 trillion — interest alone now costs more than defense.</p></div>`;
}

// ---------- Trade ----------

export function renderTrade(state) {
  const mode = state.tradeMode || "deficits";
  const partners = mode === "surpluses"
    ? PARTNERS.filter((p) => p.balance > 0).sort((a, b) => b.balance - a.balance)
    : mode === "all"
      ? PARTNERS.slice().sort((a, b) => a.balance - b.balance)
      : PARTNERS.filter((p) => p.balance < 0).sort((a, b) => a.balance - b.balance);
  const switchBtn = (id, label, pressed) => `<button type="button" data-trade-mode="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${pageHead("Trade", "The United States exported <strong>$3.19 trillion</strong> of goods and services in 2024 and imported <strong>$4.11 trillion</strong> — a deficit of <strong>$918.4 billion</strong>, 3.1% of GDP.")}
<div class="kpi-grid">
  ${kpiCard("Exports · 2024", "$3.19T", "Up <b>3.9%</b> on 2023; services <b>$1.11T</b>", "green")}
  ${kpiCard("Imports · 2024", "$4.11T", "Up <b>6.6%</b> on 2023; goods <b>$3.30T</b>", "red")}
  ${kpiCard("Deficit · 2024", "$918.4B", "Goods <b>−$1,211.7B</b>, services <b>+$293.4B</b>", "")}
</div>
<section class="card">
  <h2>The deficit, 2020–2024</h2>
  <p class="hint-text">Goods and services balance, $ billion. Negative is a deficit.</p>
  <div class="chart-wrap">${barChart({ xValues: TRADE.years, yValues: TRADE.balance, title: "Trade balance 2020 to 2024", label: (v) => "$" + fmtInt(v) + "B", color: "#b3402e", axisLabel: "$ billion" })}</div>
  <p class="chart-note">${esc(TRADE.note)}</p>
  <div class="table-wrap">
  <table class="data-table">
    <caption>Trade in goods and services, $ billion (Census Bureau and BEA)</caption>
    <thead><tr><th>Year</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th></tr></thead>
    <tbody>
      <tr><td>2024</td><td class="num">$3,191.6B</td><td class="num">$4,110.0B</td><td class="num loss">−$918.4B</td></tr>
      <tr><td>2023</td><td class="num">$3,071.8B</td><td class="num">$3,856.7B</td><td class="num loss">−$784.9B</td></tr>
    </tbody>
  </table>
  </div>
  ${sourceNote("Census Bureau and Bureau of Economic Analysis, U.S. International Trade in Goods and Services, Annual 2024 (BEA 25-04), balance-of-payments basis.")}
</section>
<section class="card">
  <h2>By trading partner</h2>
  <p class="hint-text">Goods trade, 2024, $ billion, Census basis. Mexico was the largest source of goods imports for the second year running, at $505.9 billion.</p>
  <div class="controls" role="group" aria-label="Which partners to show">
    <span class="controls-label">Show</span>
    <span class="seg">${switchBtn("deficits", "Largest deficits", mode === "deficits")}${switchBtn("surpluses", "Largest surpluses", mode === "surpluses")}${switchBtn("all", "All listed", mode === "all")}</span>
  </div>
  <div class="table-wrap">
  <table class="data-table">
    <caption>Goods trade by partner, 2024 (Census Bureau, Census basis)</caption>
    <thead><tr><th>Partner</th><th class="num">US exports</th><th class="num">US imports</th><th class="num">Balance</th></tr></thead>
    <tbody>${partners.map((p) => `<tr><td>${esc(p.place)}</td><td class="num">$${p.exports.toFixed(1)}B</td><td class="num">$${p.imports.toFixed(1)}B</td><td class="num ${p.balance < 0 ? "loss" : "gain"}">${p.balance < 0 ? "−" : "+"}$${Math.abs(p.balance).toFixed(1)}B</td></tr>`).join("")}</tbody>
  </table>
  </div>
  <p class="source-note"><strong>Source:</strong> U.S. Census Bureau, goods trade by country, 2024, Census basis. The European Union is counted as one partner.</p>
</section>`;
}

// ---------- Prices ----------

export function renderPrices(state) {
  const amount = state.calcAmount ?? 100;
  const fromYear = state.calcYear ?? 2015;
  const iFrom = YEARS.indexOf(fromYear);
  const iTo = YEARS.indexOf(2024);
  const result = amount * (CPI_LEVEL.values[iTo] / CPI_LEVEL.values[iFrom]);
  const pct = ((CPI_LEVEL.values[iTo] / CPI_LEVEL.values[iFrom] - 1) * 100).toFixed(1);
  return `
${pageHead("Prices", "Consumer prices rose <strong>2.9%</strong> in 2024 — loss from the 8.0% peak of 2022. A basket that cost <strong>$100 in 2015</strong> cost <strong>$132.36 in 2024</strong>.")}
<div class="kpi-grid">
  ${kpiCard("Inflation · 2024", "2.9%", "Annual average CPI; <b>2.9%</b> in Dec 2024", "green")}
  ${kpiCard("Core inflation · Dec 2024", "3.2%", "Excluding food and energy", "")}
  ${kpiCard("CPI index · 2024", "313.7", "1982–84 = 100; was <b>237.0</b> in 2015", "gold")}
</div>
<section class="card">
  <h2>Inflation, 2015–2024</h2>
  <p class="hint-text">Annual average change in the Consumer Price Index, percent.</p>
  <div class="chart-wrap">${barChart({ xValues: YEARS, yValues: CPI_RATE.values, title: "CPI inflation 2015 to 2024", label: (v) => v.toFixed(1) + "%", color: "#b7791f", axisLabel: "% per year" })}</div>
  <p class="chart-note">${esc(CPI_RATE.note)}</p>
  <div class="chart-wrap">${lineChart({ xValues: YEARS, yValues: CPI_LEVEL.values, title: "CPI index 2015 to 2024", label: (v) => v.toFixed(1), color: "#14304d", axisLabel: "Index, 1982–84 = 100" })}</div>
  ${sourceNote("U.S. Bureau of Labor Statistics, Consumer Price Index (CPI-U), annual averages.")}
</section>
<section class="card">
  <h2>What got more expensive in 2024?</h2>
  <p class="hint-text">Price change over the 12 months to December 2024, by category.</p>
  <div class="chart-wrap">${rowChart({ entries: CPI_GROUPS.map((c) => ({ label: c.category, value: c.delta, color: c.delta < 0 ? "#b3402e" : "#1f7a6b" })), title: "Price change by category, December 2024", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" })}</div>
  <p class="chart-note">Shelter — rents and owners' costs — was the biggest driver: gain 4.6% over the year. Energy was the only major category to fall.</p>
  ${sourceNote("U.S. Bureau of Labor Statistics, Consumer Price Index news release, December 2024.")}
</section>
<section class="card">
  <h2>What is an old dollar worth today?</h2>
  <p class="hint-text">Pick an amount and a year. The calculator uses the annual-average CPI-U to restate it in 2024 dollars.</p>
  <div class="calc-form">
    <div><label for="calc-amount">Amount ($)</label><input type="number" id="calc-amount" min="1" max="100000000" step="1" value="${esc(String(amount))}"></div>
    <div><label for="calc-year">From year</label><select id="calc-year">${YEARS.slice(0, 9).map((y) => `<option value="${y}"${y === fromYear ? " selected" : ""}>${y}</option>`).join("")}</select></div>
    <button type="button" class="btn-primary" id="calc-go">Work it out</button>
  </div>
  <div class="calc-answer" id="calc-outcome" aria-live="polite">
    <span class="calc-big">${fmtUsd(result)}</span><br>
    $${fmtInt(amount)} in ${fromYear} buys what $${fmtInt(result)} bought in 2024 — prices rose ${pct}% over that span.
  </div>
  <p class="source-note"><strong>How it works:</strong> ${fmtInt(amount)} × (CPI 2024 ÷ CPI ${fromYear}) = ${fmtInt(amount)} × (${CPI_LEVEL.values[iTo]} ÷ ${CPI_LEVEL.values[iFrom]}) = $${fmtInt(result)}. Annual-average CPI-U, Bureau of Labor Statistics.</p>
</section>`;
}

// ---------- Jobs ----------

export function renderJobs(state) {
  const key = state.industrySortKey || "share";
  const sortDir = state.industrySortDir || -1;
  const rows = INDUSTRIES.slice().sort((a, b) => {
    const cmp = key === "sector" ? a.sector.localeCompare(b.sector) : a.share - b.share;
    return cmp * sortDir;
  });
  const sortButton = (k, label) => {
    const active = key === k;
    const arrow = active ? (sortDir === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-button" data-industry-sort="${k}">${label}<span class="sort-dir">${arrow}</span></button>`;
  };
  return `
${pageHead("Jobs", "The unemployment rate averaged <strong>4.0%</strong> in 2024, and employers had <strong>158.3 million</strong> people on payrolls in December 2024. Average hourly pay was <strong>$35.69</strong>, gain 3.9% on the year.")}
<div class="kpi-grid">
  ${kpiCard("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "green")}
  ${kpiCard("Payroll jobs · Dec 2024", "158.3m", "Up <b>256,000</b> in December alone", "gold")}
  ${kpiCard("In the labor force · 2024", "62.5%", "Share of people 16+ working or looking", "")}
</div>
<section class="card">
  <h2>Unemployment, 2015–2024</h2>
  <p class="hint-text">Civilian unemployment rate, annual average, percent.</p>
  <div class="chart-wrap">${lineChart({ xValues: YEARS, yValues: JOBS.values, title: "Unemployment rate 2015 to 2024", label: (v) => v.toFixed(1) + "%", color: "#b3402e", axisLabel: "% of labor force" })}</div>
  <p class="chart-note">${esc(JOBS.note)} The rate stayed below 4% for 28 straight months, February 2022 to May 2024 — the longest run since the 1970s.</p>
  ${sourceNote("U.S. Bureau of Labor Statistics, Current Population Survey (LNS14000000).")}
</section>
<section class="card">
  <h2>Where the jobs are</h2>
  <p class="hint-text">Share of all 158.3 million nonfarm payroll jobs, by industry, December 2024. Sort any column.</p>
  <div class="chart-wrap">${rowChart({ entries: INDUSTRIES.slice(0, 8).map((s) => ({ label: s.sector, value: s.share, color: "#1f7a6b" })), title: "Largest industries by payroll jobs", label: (v) => v.toFixed(1) + "%" })}</div>
  <div class="table-wrap">
  <table class="data-table">
    <caption>Payroll jobs by industry, December 2024 (BLS, Current Employment Statistics)</caption>
    <thead><tr><th>${sortButton("sector", "Industry")}</th><th class="num">${sortButton("share", "Share of payroll jobs")}</th><th class="num">Jobs, approx.</th></tr></thead>
    <tbody>${rows.map((s) => `<tr><td>${esc(s.sector)}</td><td class="num">${s.share.toFixed(1)}%</td><td class="num">${(JOBS.payrollJobs * s.share / 100).toFixed(1)}m</td></tr>`).join("")}</tbody>
  </table>
  </div>
  <p class="source-note"><strong>Source:</strong> U.S. Bureau of Labor Statistics, Current Employment Statistics, December 2024. Job counts are the shares applied to the 158.3 million total, rounded to 0.1 million.</p>
</section>
<div class="callout pine"><p><strong>Pay, in plain terms:</strong> average hourly earnings for private-sector workers were $35.69 in December 2024, gain 3.9% on December 2023 — faster than the 2.9% rise in consumer prices, so real pay rose.</p></div>`;
}

// ---------- Economy ----------

export function renderEconomy(state) {
  const span = state.economySpan || "all";
  const idx = span === "early" ? [0, 1, 2, 3, 4] : span === "recent" ? [5, 6, 7, 8, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const years = idx.map((i) => YEARS[i]);
  const nominal = idx.map((i) => GDP_NOMINAL.values[i]);
  const growth = idx.map((i) => GDP_GROWTH.values[i]);
  const perHead = gdpPerHead();
  const switchBtn = (id, label, pressed) => `<button type="button" data-economy-span="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${pageHead("Economy", "The United States produced <strong>$29.2 trillion</strong> of goods and services in 2024 — the world's largest economy. Real output grew <strong>2.8%</strong>, and GDP per person was about <strong>$85,800</strong>.")}
<div class="kpi-grid">
  ${kpiCard("GDP · 2024", "$29.2T", "Current dollars; <b>$23.5T</b> in 2017 dollars", "gold")}
  ${kpiCard("Real growth · 2024", "+2.8%", "After <b>+2.9%</b> in 2023", "green")}
  ${kpiCard("GDP per person · 2024", "$85,800", "About <b>$69,200</b> in 2017 dollars", "")}
</div>
<section class="card">
  <h2>GDP, 2015–2024</h2>
  <p class="hint-text">Nominal GDP in $ trillion. Pick a span — the chart, the growth bars and the table follow it.</p>
  <div class="controls" role="group" aria-label="Choose a span of years">
    <span class="controls-label">Years</span>
    <span class="seg">${switchBtn("all", "2015–2024", span === "all")}${switchBtn("early", "2015–2019", span === "early")}${switchBtn("recent", "2020–2024", span === "recent")}</span>
  </div>
  <div class="chart-wrap">${lineChart({ xValues: years, yValues: nominal, title: "Nominal GDP", label: (v) => "$" + v.toFixed(1) + "T", color: "#14304d", axisLabel: "$ trillion" })}</div>
  <p class="chart-note">${esc(GDP_NOMINAL.note)}</p>
  <div class="chart-wrap">${barChart({ xValues: years, yValues: growth, title: "Real GDP growth", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", color: "#1f7a6b", axisLabel: "% change" })}</div>
  <p class="chart-note">${esc(GDP_GROWTH.note)}</p>
  <div class="table-wrap">
  <table class="data-table">
    <caption>GDP by year (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="num">Nominal GDP</th><th class="num">Real growth</th><th class="num">GDP per person</th></tr></thead>
    <tbody>${idx.map((i) => `<tr><td>${YEARS[i]}</td><td class="num">$${GDP_NOMINAL.values[i].toFixed(1)}T</td><td class="num">${GDP_GROWTH.values[i] > 0 ? "+" : ""}${GDP_GROWTH.values[i].toFixed(1)}%</td><td class="num">${fmtUsd(perHead[i])}</td></tr>`).join("")}</tbody>
  </table>
  </div>
  ${sourceNote("Bureau of Economic Analysis, National Income and Product Accounts, annual release.")}
</section>
<section class="card">
  <h2>What the economy is made of</h2>
  <p class="hint-text">GDP by expenditure, 2024, as a share of GDP. Households do most of the spending.</p>
  <div class="chart-wrap">${rowChart({ entries: GDP_MIX.map((e) => ({ label: e.component, value: e.share, color: e.share < 0 ? "#b3402e" : undefined })), title: "GDP by expenditure, 2024", label: (v) => v + "% of GDP" })}</div>
  <ul class="bullets">
    ${GDP_MIX.map((e) => `<li><strong>${esc(e.component)} — ${e.share}%:</strong> ${esc(e.desc)}.</li>`).join("")}
  </ul>
  ${sourceNote("Bureau of Economic Analysis, 2024. Shares are rounded and add to 100% (68 + 18 + 17 − 3).")}
</section>`;
}

// ---------- Population ----------

export function stateRows(state) {
  const q = (state.stateQuery || "").trim().toLowerCase();
  const scope = state.stateScope || "top10";
  let rows = STATE_POP.filter((s) => !q || s.name.toLowerCase().includes(q));
  const key = state.stateSortKey || "residents";
  const sortDir = state.stateSortDir || -1;
  rows = rows.slice().sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return cmp * sortDir;
  });
  const shown = scope === "top10" && !q ? rows.slice(0, 10) : rows;
  if (shown.length === 0) return `<tr><td colspan="4">No state matches “${esc(state.stateQuery || "")}”. Try another spelling.</td></tr>`;
  return shown.map((s, i) => {
    const rank = scope === "top10" && !q ? i + 1 : STATE_POP.findIndex((x) => x.name === s.name) + 1;
    return `<tr><td>${rank}</td><td>${esc(s.name)}</td><td class="num">${fmtInt(s.residents)}</td><td class="num">${s.share.toFixed(1)}%</td></tr>`;
  }).join("");
}

export function renderPopulation(state) {
  const scope = state.stateScope || "top10";
  const age = donutChart({
    slices: POP.ageGroups.map((b) => ({ label: b.band, share: b.share, shareText: b.share.toFixed(1) + "% of the population", center: "340.1m", centerSub: "people, 2024" })),
    title: "Population by age group, 2024",
  });
  const sortButton = (key, label) => {
    const active = (state.stateSortKey || "residents") === key;
    const arrow = active ? ((state.stateSortDir || -1) === -1 ? " ▼" : " ▲") : "";
    return `<button type="button" class="sort-button" data-state-sort="${key}">${label}<span class="sort-dir">${arrow}</span></button>`;
  };
  return `
${pageHead("Population", "The United States had <strong>340.1 million residents</strong> on July 1, 2024 — gain <strong>0.98%</strong> in a year, the fastest growth since 2001. Net international migration added 2.8 million people, 84% of the increase.")}
<div class="kpi-grid">
  ${kpiCard("Population · 2024", "340.1m", "Up <b>3.3m</b> on 2023", "gold")}
  ${kpiCard("Growth · 2023–24", "+0.98%", "Fastest since 2001; low was <b>+0.2%</b> in 2021", "")}
  ${kpiCard("Median age · 2024", "39.1", "Years; <b>17.9%</b> of people are 65 or over", "green")}
</div>
<section class="card">
  <h2>Population, 2015–2024</h2>
  <p class="hint-text">Resident population on July 1 of each year, in millions.</p>
  <div class="chart-wrap">${lineChart({ xValues: YEARS, yValues: POP.values, title: "United States population 2015 to 2024", label: (v) => v.toFixed(1) + "m", color: "#14304d", axisLabel: "Million people" })}</div>
  <p class="chart-note">${esc(POP.note)}</p>
  ${sourceNote("U.S. Census Bureau, Vintage 2024 National Population Estimates.")}
</section>
<div class="two-col">
  <section class="card">
    <h2>How old is the country?</h2>
    <p class="hint-text">Share of the population by age group, 2024.</p>
    <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
      <div style="flex:0 0 220px;max-width:100%">${age.svg}</div>
      <div style="flex:1;min-width:220px">${age.legend}</div>
    </div>
    <p class="source-note"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 estimates. Median age 39.1 years.</p>
  </section>
  <section class="card">
    <h2>Three facts</h2>
    <ul class="bullets">
      <li><strong>California</strong> is the largest state at 39.4 million people — more than the smallest 21 states combined.</li>
      <li><strong>Texas</strong> added the most people in 2023–24, ahead of Florida and California.</li>
      <li><strong>Wyoming</strong> is the smallest state at about 588,000 people — fewer than many single cities.</li>
    </ul>
    <p class="source-note"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 State Population Estimates.</p>
  </section>
</div>
<section class="card">
  <h2>Every state</h2>
  <p class="hint-text">Population on July 1, 2024, rounded to the nearest thousand. Search a name, or sort any column.</p>
  <div class="controls">
    <label class="controls-label" for="state-search">Search</label>
    <input type="text" id="state-search" class="search-box" placeholder="Type a state name…" value="${esc(state.stateQuery || "")}" autocomplete="off">
    <span class="seg" role="group" aria-label="How many states to show">
      <button type="button" data-state-scope="top10" aria-pressed="${scope === "top10"}">Top 10</button>
      <button type="button" data-state-scope="all" aria-pressed="${scope === "all"}">All 50 states + DC</button>
    </span>
  </div>
  <div class="table-wrap">
  <table class="data-table">
    <caption>State populations, July 1, 2024 (Census Bureau, Vintage 2024)</caption>
    <thead><tr><th>Rank</th><th>${sortButton("name", "State")}</th><th class="num">${sortButton("residents", "Population")}</th><th class="num">${sortButton("share", "Share of US")}</th></tr></thead>
    <tbody id="state-rows">${stateRows(state)}</tbody>
  </table>
  </div>
  <p class="source-note"><strong>Source:</strong> U.S. Census Bureau, Vintage 2024 State Population Estimates. Shares are of the 340.1 million national total.</p>
</section>`;
}

// ---------- Overview ----------

export function renderOverview(state) {
  const measure = state.overviewMeasure || "nominal";
  const perHead = gdpPerHead();
  let figureHtml = "";
  let bodyRows = "";
  let figureTitle = "";
  let figureNote = "";
  if (measure === "nominal") {
    figureTitle = "Nominal GDP, $ trillion";
    figureHtml = lineChart({ xValues: YEARS, yValues: GDP_NOMINAL.values, title: "Nominal GDP 2015 to 2024", label: (v) => "$" + v.toFixed(1) + "T", color: "#14304d", axisLabel: "$ trillion" });
    bodyRows = YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">$${GDP_NOMINAL.values[i].toFixed(1)}T</td><td class="num">${GDP_GROWTH.values[i] > 0 ? "+" : ""}${GDP_GROWTH.values[i].toFixed(1)}%</td><td class="num">${fmtUsd(perHead[i])}</td></tr>`).join("");
    figureNote = "Nominal GDP reached $29.2 trillion in 2024. Real growth — output after inflation — was 2.8%.";
  } else if (measure === "growth") {
    figureTitle = "Real GDP growth, % per year";
    figureHtml = barChart({ xValues: YEARS, yValues: GDP_GROWTH.values, title: "Real GDP growth 2015 to 2024", label: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%", color: "#1f7a6b", axisLabel: "% change" });
    bodyRows = YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">$${GDP_NOMINAL.values[i].toFixed(1)}T</td><td class="num">${GDP_GROWTH.values[i] > 0 ? "+" : ""}${GDP_GROWTH.values[i].toFixed(1)}%</td><td class="num">${fmtUsd(perHead[i])}</td></tr>`).join("");
    figureNote = "The 2020 fall of 2.2% was the pandemic recession; growth rebounded 6.1% in 2021 and has run at 2.5% to 2.9% since.";
  } else {
    figureTitle = "GDP per person, current dollars";
    figureHtml = lineChart({ xValues: YEARS, yValues: perHead, title: "GDP per person 2015 to 2024", label: (v) => "$" + fmtInt(v), color: "#b7791f", axisLabel: "$ per person" });
    bodyRows = YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">$${GDP_NOMINAL.values[i].toFixed(1)}T</td><td class="num">${GDP_GROWTH.values[i] > 0 ? "+" : ""}${GDP_GROWTH.values[i].toFixed(1)}%</td><td class="num">${fmtUsd(perHead[i])}</td></tr>`).join("");
    figureNote = "GDP per person was about $85,800 in 2024 — nominal GDP divided by the 340.1 million population.";
  }
  const switchBtn = (id, label, pressed) => `<button type="button" data-overview-measure="${id}" aria-pressed="${pressed}">${label}</button>`;
  return `
${pageHead("America by the Numbers", "The United States in figures — <strong>340.1 million people</strong>, a <strong>$29.2 trillion economy</strong>, and the official statistics behind them, each with its source and year.")}
<div class="kpi-grid">
  ${kpiCard("Population · 2024", "340.1m", "Up <b>+0.98%</b> on 2023 — fastest growth since 2001", "gold", "#/population")}
  ${kpiCard("GDP · 2024", "$29.2T", "Real growth <b>+2.8%</b> in 2024", "", "#/economy")}
  ${kpiCard("GDP per person · 2024", "$85,800", "Current dollars, 340.1m people", "", "#/economy")}
  ${kpiCard("Unemployment · 2024", "4.0%", "Annual average; <b>4.1%</b> in December 2024", "green", "#/jobs")}
  ${kpiCard("Inflation (CPI) · 2024", "2.9%", "Annual average; <b>2.9%</b> in December 2024", "green", "#/prices")}
  ${kpiCard("Median household income · 2024", "$81,850", "Poverty rate <b>11.1%</b>", "red", "#/methods")}
</div>
<section class="card">
  <h2>${esc(figureTitle)}</h2>
  <p class="hint-text">Switch the measure — the chart and the table change together.</p>
  <div class="controls" role="group" aria-label="Choose a measure">
    <span class="controls-label">Measure</span>
    <span class="seg">${switchBtn("nominal", "Nominal GDP", measure === "nominal")}${switchBtn("growth", "Real growth", measure === "growth")}${switchBtn("percapita", "GDP per person", measure === "percapita")}</span>
  </div>
  <div class="chart-wrap">${figureHtml}</div>
  <p class="chart-note">${esc(figureNote)}</p>
  <div class="table-wrap">
  <table class="data-table">
    <caption>United States GDP, 2015–2024 (Bureau of Economic Analysis)</caption>
    <thead><tr><th>Year</th><th class="num">Nominal GDP</th><th class="num">Real growth</th><th class="num">GDP per person</th></tr></thead>
    <tbody>${bodyRows}</tbody>
  </table>
  </div>
  ${sourceNote("Bureau of Economic Analysis, National Income and Product Accounts; population: Census Bureau, Vintage 2024 estimates.")}
</section>
<div class="two-col">
  <section class="card">
    <h2>At a glance</h2>
    <ul class="bullets">
      <li><strong>340.1 million people</strong> on July 1, 2024 — gain 3.3 million in a year, mostly from migration.</li>
      <li><strong>158.3 million payroll jobs</strong> in December 2024; average hourly pay <strong>$35.69</strong>.</li>
      <li><strong>$3.19 trillion exported, $4.11 trillion imported</strong> in 2024; a <strong>$918 billion</strong> deficit.</li>
      <li><strong>$36.2 trillion</strong> of federal debt at the end of 2024; the fiscal 2024 deficit was <strong>$1.83 trillion</strong>.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Explore the sections</h2>
    <div class="explore-grid" style="grid-template-columns:1fr">
      <a class="explore-tile" href="#/population"><h3>Population <span class="arrow">→</span></h3><p>How many people, how old they are, and where they live — all 50 states.</p></a>
      <a class="explore-tile" href="#/prices"><h3>Prices <span class="arrow">→</span></h3><p>What inflation did to the dollar, and a calculator for any year since 2015.</p></a>
    </div>
  </section>
</div>`;
}

