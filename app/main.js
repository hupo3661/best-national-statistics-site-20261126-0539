// America by the Numbers — routing and page controls.
//
// Hash routing, one section per hash. The page state lives in one
// object while the visitor browses; every control updates that object
// and re-renders, except the state search, which filters its table in
// place so the cursor stays put. The inflation calculator works from
// the CPI figures, and the CSV button builds the download in the
// browser. No network requests anywhere.
//
//   #/            overview
//   #/population  people and states
//   #/economy     output and its makeup
//   #/jobs        unemployment and industries
//   #/prices      inflation and the dollar calculator
//   #/trade       exports, imports and partners
//   #/budget      federal debt and the deficit
//   #/methods     sources, methods and the CSV download
//
// window.__shotReady stays false while a page is rendering and turns
// true once it is on screen, so screenshots know when to capture.

import {
  renderBudget, renderEconomy, renderJobs, renderMethods, renderMissing,
  renderOverview, renderPopulation, renderPrices, renderTrade, csvExport,
  stateRows,
} from "./views.js";

const root = document.getElementById("app");
const navBar = document.getElementById("nav");

// Page state, kept while the visitor browses.
const pageState = {
  overviewMeasure: "nominal",
  economySpan: "all",
  stateScope: "top10",
  stateQuery: "",
  stateSortKey: "people",
  stateSortDir: -1,
  industrySortKey: "pct",
  industrySortDir: -1,
  tradeMode: "deficits",
  debtUnit: "total",
  calcAmount: 100,
  calcYear: 2015,
};

const ROUTES = {
  "": { render: () => renderOverview(pageState), title: "America by the Numbers — United States Statistics" },
  population: { render: () => renderPopulation(pageState), title: "Population | America by the Numbers" },
  economy: { render: () => renderEconomy(pageState), title: "Economy | America by the Numbers" },
  jobs: { render: () => renderJobs(pageState), title: "Jobs | America by the Numbers" },
  prices: { render: () => renderPrices(pageState), title: "Prices | America by the Numbers" },
  trade: { render: () => renderTrade(pageState), title: "Trade | America by the Numbers" },
  budget: { render: () => renderBudget(pageState), title: "Budget | America by the Numbers" },
  methods: { render: () => renderMethods(pageState), title: "Sources & methods | America by the Numbers" },
};

function routeNow() {
  const match = location.hash.match(/^#\/([^/?#]*)/);
  return match ? decodeURIComponent(match[1]) : "";
}

function render() {
  window.__shotReady = false;
  const route = routeNow();
  const page = ROUTES[route];
  if (page) {
    document.title = page.title;
    root.innerHTML = page.render();
  } else {
    document.title = "Not found | America by the Numbers";
    root.innerHTML = renderMissing();
  }
  for (const link of navBar.querySelectorAll("a")) {
    const on = link.dataset.route === route;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// One delegated listener for every button on the page.
root.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.overviewMeasure) {
    pageState.overviewMeasure = button.dataset.overviewMeasure;
    render();
  } else if (button.dataset.economySpan) {
    pageState.economySpan = button.dataset.economySpan;
    render();
  } else if (button.dataset.stateScope) {
    pageState.stateScope = button.dataset.stateScope;
    render();
  } else if (button.dataset.tradeMode) {
    pageState.tradeMode = button.dataset.tradeMode;
    render();
  } else if (button.dataset.debtUnit) {
    pageState.debtUnit = button.dataset.debtUnit;
    render();
  } else if (button.dataset.stateSort) {
    const key = button.dataset.stateSort;
    if (pageState.stateSortKey === key) pageState.stateSortDir *= -1;
    else {
      pageState.stateSortKey = key;
      pageState.stateSortDir = key === "name" ? 1 : -1;
    }
    render();
  } else if (button.dataset.industrySort) {
    const key = button.dataset.industrySort;
    if (pageState.industrySortKey === key) pageState.industrySortDir *= -1;
    else {
      pageState.industrySortKey = key;
      pageState.industrySortDir = key === "sector" ? 1 : -1;
    }
    render();
  } else if (button.id === "calc-go") {
    solveCalculator();
  } else if (button.id === "download-csv") {
    downloadCsv();
  }
});

// The state search filters the table without rebuilding the page, so
// the cursor stays in the box while typing.
root.addEventListener("input", (event) => {
  if (event.target.id === "state-search") {
    pageState.stateQuery = event.target.value;
    const rows = document.getElementById("state-rows");
    if (rows) rows.innerHTML = stateRows(pageState);
  }
});

// The inflation calculator also runs when Enter is pressed in its fields.
root.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.target.id === "calc-amount" || event.target.id === "calc-year")) {
    event.preventDefault();
    solveCalculator();
  }
});

function solveCalculator() {
  const sumInput = document.getElementById("calc-amount");
  const fromSelect = document.getElementById("calc-year");
  if (!sumInput || !fromSelect) return;
  const sum = Math.max(1, Math.min(100000000, Math.round(Number(sumInput.value) || 100)));
  const from = Number(fromSelect.value) || 2015;
  pageState.calcAmount = sum;
  pageState.calcYear = from;
  render();
  const again = document.getElementById("calc-amount");
  if (again) again.focus();
}

function downloadCsv() {
  const note = document.getElementById("csv-status");
  try {
    const blob = new Blob([csvExport()], { type: "text/csv;charset=utf-8" });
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
render();
