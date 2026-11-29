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
  buildCsv,
  renderBudget,
  renderEconomy,
  renderJobs,
  renderMethods,
  renderMissing,
  renderOverview,
  renderPopulation,
  renderPrices,
  renderTrade,
  stateRows,
} from "./views.js";

const root = document.getElementById("app");
const navBar = document.getElementById("nav");

// Page state, kept while the visitor browses.
const session = {
  overviewMeasure: "nominal",
  economySpan: "all",
  stateScope: "top10",
  stateQuery: "",
  stateSortKey: "pop",
  stateSortDir: -1,
  industrySortKey: "share",
  industrySortDir: -1,
  tradeMode: "deficits",
  debtUnit: "total",
  calcAmount: 100,
  calcYear: 2015,
};

const PAGES = {
  "": { render: () => renderOverview(session), title: "America by the Numbers — United States Statistics" },
  population: { render: () => renderPopulation(session), title: "Population | America by the Numbers" },
  economy: { render: () => renderEconomy(session), title: "Economy | America by the Numbers" },
  jobs: { render: () => renderJobs(session), title: "Jobs | America by the Numbers" },
  prices: { render: () => renderPrices(session), title: "Prices | America by the Numbers" },
  trade: { render: () => renderTrade(session), title: "Trade | America by the Numbers" },
  budget: { render: () => renderBudget(session), title: "Budget | America by the Numbers" },
  methods: { render: () => renderMethods(session), title: "Sources & methods | America by the Numbers" },
};

function currentRoute() {
  const match = location.hash.match(/^#\/([^/?#]*)/);
  return match ? decodeURIComponent(match[1]) : "";
}

function markNav(route) {
  for (const link of navBar.querySelectorAll("a")) {
    const on = link.dataset.route === route;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function paintPage() {
  window.__shotReady = false;
  const route = currentRoute();
  const page = PAGES[route];
  if (page) {
    document.title = page.title;
    root.innerHTML = page.render();
  } else {
    document.title = "Not found | America by the Numbers";
    root.innerHTML = renderMissing();
  }
  markNav(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function toggleSort(stateKey, dirKey, key, ascendingKey) {
  // First click on a column picks its natural direction (names go
  // A-to-Z, numbers go largest first); clicking again flips it.
  if (session[stateKey] === key) session[dirKey] *= -1;
  else {
    session[stateKey] = key;
    session[dirKey] = key === ascendingKey ? 1 : -1;
  }
}

// One delegated listener for every button on the page.
root.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.overviewMeasure) {
    session.overviewMeasure = button.dataset.overviewMeasure;
    paintPage();
  } else if (button.dataset.economySpan) {
    session.economySpan = button.dataset.economySpan;
    paintPage();
  } else if (button.dataset.stateScope) {
    session.stateScope = button.dataset.stateScope;
    paintPage();
  } else if (button.dataset.tradeMode) {
    session.tradeMode = button.dataset.tradeMode;
    paintPage();
  } else if (button.dataset.debtUnit) {
    session.debtUnit = button.dataset.debtUnit;
    paintPage();
  } else if (button.dataset.stateSort) {
    toggleSort("stateSortKey", "stateSortDir", button.dataset.stateSort, "name");
    paintPage();
  } else if (button.dataset.industrySort) {
    toggleSort("industrySortKey", "industrySortDir", button.dataset.industrySort, "industry");
    paintPage();
  } else if (button.id === "calc-go") {
    runCalculator();
  } else if (button.id === "download-csv") {
    saveCsv();
  }
});

// The state search filters the table without rebuilding the page, so
// the cursor stays in the box while typing.
root.addEventListener("input", (event) => {
  if (event.target.id === "state-search") {
    session.stateQuery = event.target.value;
    const rows = document.getElementById("state-rows");
    if (rows) rows.innerHTML = stateRows(session);
  }
});

// The inflation calculator also runs when Enter is pressed in its fields.
root.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.target.id === "calc-amount" || event.target.id === "calc-year")) {
    event.preventDefault();
    runCalculator();
  }
});

function runCalculator() {
  const sumInput = document.getElementById("calc-amount");
  const fromSelect = document.getElementById("calc-year");
  if (!sumInput || !fromSelect) return;
  const sum = Math.max(1, Math.min(100000000, Math.round(Number(sumInput.value) || 100)));
  const from = Number(fromSelect.value) || 2015;
  session.calcAmount = sum;
  session.calcYear = from;
  paintPage();
  const again = document.getElementById("calc-amount");
  if (again) again.focus();
}

function saveCsv() {
  const note = document.getElementById("csv-status");
  try {
    const blob = new Blob([buildCsv()], { type: "text/csv;charset=utf-8" });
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

window.addEventListener("hashchange", paintPage);
paintPage();
