// America by the Numbers — router and controls.
//
// Hash routes, one page per section. Every control on a page does what
// it says: the measure, span and unit switches re-render their page,
// the state search filters its table in place, the column headers sort,
// the inflation calculator computes from the CPI series, and the CSV
// button downloads the figures. Nothing here makes a network request.
//
//   #/                overview
//   #/population      population and states
//   #/economy         GDP and what it is made of
//   #/jobs            unemployment and industries
//   #/prices          inflation and the dollar calculator
//   #/trade           exports, imports and partners
//   #/budget          federal debt and deficit
//   #/methods         sources, methods and the CSV download
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import {
  pageOverview, pagePopulation, pageEconomy, pageJobs, pagePrices,
  pageTrade, pageBudget, pageMethods, pageMissing, stateTableRows, csvText,
} from "./views.js";

const mount = document.getElementById("app");
const nav = document.getElementById("nav");

// Page state, kept while the visitor browses.
const ui = {
  ovMeasure: "nominal",
  ecSpan: "all",
  stScope: "top10",
  stFind: "",
  stKey: "people",
  stDir: -1,
  indKey: "pct",
  indDir: -1,
  trMode: "deficits",
  dbUnit: "total",
  calcSum: 100,
  calcFrom: 2015,
};

const PAGES = {
  "": { paint: () => pageOverview(ui), title: "America by the Numbers — United States Statistics" },
  population: { paint: () => pagePopulation(ui), title: "Population | America by the Numbers" },
  economy: { paint: () => pageEconomy(ui), title: "Economy | America by the Numbers" },
  jobs: { paint: () => pageJobs(ui), title: "Jobs | America by the Numbers" },
  prices: { paint: () => pagePrices(ui), title: "Prices | America by the Numbers" },
  trade: { paint: () => pageTrade(ui), title: "Trade | America by the Numbers" },
  budget: { paint: () => pageBudget(ui), title: "Budget | America by the Numbers" },
  methods: { paint: () => pageMethods(ui), title: "Sources & methods | America by the Numbers" },
};

function currentRoute() {
  const match = location.hash.match(/^#\/([^/?#]*)/);
  return match ? decodeURIComponent(match[1]) : "";
}

function paint() {
  window.__shotReady = false;
  const r = currentRoute();
  const page = PAGES[r];
  if (page) {
    document.title = page.title;
    mount.innerHTML = page.paint();
  } else {
    document.title = "Not found | America by the Numbers";
    mount.innerHTML = pageMissing();
  }
  for (const link of nav.querySelectorAll("a")) {
    const on = link.dataset.route === r;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// One delegated listener for every button on the page.
mount.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.ovMeasure) {
    ui.ovMeasure = button.dataset.ovMeasure;
    paint();
  } else if (button.dataset.ecSpan) {
    ui.ecSpan = button.dataset.ecSpan;
    paint();
  } else if (button.dataset.stScope) {
    ui.stScope = button.dataset.stScope;
    paint();
  } else if (button.dataset.trMode) {
    ui.trMode = button.dataset.trMode;
    paint();
  } else if (button.dataset.dbUnit) {
    ui.dbUnit = button.dataset.dbUnit;
    paint();
  } else if (button.dataset.stSort) {
    const key = button.dataset.stSort;
    if (ui.stKey === key) ui.stDir *= -1;
    else {
      ui.stKey = key;
      ui.stDir = key === "state" ? 1 : -1;
    }
    paint();
  } else if (button.dataset.indSort) {
    const key = button.dataset.indSort;
    if (ui.indKey === key) ui.indDir *= -1;
    else {
      ui.indKey = key;
      ui.indDir = key === "industry" ? 1 : -1;
    }
    paint();
  } else if (button.id === "calc-run") {
    runCalculator();
  } else if (button.id === "get-csv") {
    fetchCsv();
  }
});

// The state search filters the table without rebuilding the page, so
// the cursor stays in the box while typing.
mount.addEventListener("input", (event) => {
  if (event.target.id === "state-find") {
    ui.stFind = event.target.value;
    const rows = document.getElementById("state-body");
    if (rows) rows.innerHTML = stateTableRows(ui);
  }
});

// The inflation calculator also runs when Enter is pressed in its fields.
mount.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.target.id === "calc-sum" || event.target.id === "calc-from")) {
    event.preventDefault();
    runCalculator();
  }
});

function runCalculator() {
  const sumInput = document.getElementById("calc-sum");
  const fromSelect = document.getElementById("calc-from");
  if (!sumInput || !fromSelect) return;
  const sum = Math.max(1, Math.min(100000000, Math.round(Number(sumInput.value) || 100)));
  const from = Number(fromSelect.value) || 2015;
  ui.calcSum = sum;
  ui.calcFrom = from;
  paint();
  const again = document.getElementById("calc-sum");
  if (again) again.focus();
}

function fetchCsv() {
  const note = document.getElementById("csv-note");
  try {
    const blob = new Blob([csvText()], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "america-by-the-numbers-figures-2015-2024.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (note) note.textContent = "Downloaded: america-by-the-numbers-figures-2015-2024.csv";
  } catch {
    if (note) note.textContent = "The download did not start. Your browser may block it.";
  }
}

window.addEventListener("hashchange", paint);
paint();
