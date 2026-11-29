# America by the Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/hupo3661/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/hupo3661/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An entry for the [best-national-statistics-site-20261126-0539 bounty on make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

The United States in figures: population, economy, jobs, prices, trade
and the federal budget — every number from the official statistics,
each with its publisher and year on the page.

## What it is

A single-page reference site, plain static files in `app/`, no build
step, no network, no tracking. Eight sections:

- **Overview** — the headline numbers, with a switchable GDP chart
  (nominal GDP, real growth, GDP per person).
- **Population** — 340.1 million people in 2024, the age mix, and a
  searchable, sortable table of all 50 states plus DC.
- **Economy** — nominal GDP and real growth 2015–2024, with a year-span
  switch, and what GDP is made of.
- **Jobs** — unemployment 2015–2024 and where the 158.3 million
  payroll jobs sit, by industry.
- **Prices** — CPI inflation 2015–2024, price change by category, and a
  dollar calculator that restates any amount from any year since 2015
  in 2024 dollars.
- **Trade** — the $918.4 billion deficit, and goods trade by partner.
- **Budget** — $36.22 trillion of federal debt and the $1.83 trillion
  fiscal 2024 deficit, in totals or per resident.
- **Sources & methods** — where every figure comes from, how to read
  them, and a CSV download of the headline series.

Every chart is hand-drawn SVG with a data table beside it, so the
numbers are readable with or without the picture. Every control works:
measure, span and unit switches re-render their page, the state search
filters in place, column headers sort, the calculator computes from the
CPI series, and the CSV button downloads the figures.

## Run it

```sh
node serve.ts          # app/ on http://localhost:8080
node serve.ts --port 9000
```

## How the entry is handed in

`main.ts` copies `app/` and `screenshots/` into the output directory
and writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`, copied from the kit's starter):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The build is deterministic: the same repository always produces the
same output, byte for byte.

## Sources

Census Bureau (Vintage 2024 population estimates; Income in the
United States: 2024), Bureau of Economic Analysis (National Income and
Product Accounts), Bureau of Labor Statistics (Employment Situation and
Consumer Price Index, December 2024), Census Bureau and BEA (U.S.
International Trade in Goods and Services, Annual 2024), U.S.
Department of the Treasury (Monthly Treasury Statement; Debt to the
Penny), National Center for Health Statistics (United States Life
Tables, 2023). The full list is on the Sources & methods page.

America by the Numbers is an independent reference site, not affiliated
with any government agency.
