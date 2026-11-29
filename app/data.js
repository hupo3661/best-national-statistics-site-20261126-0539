// America by the Numbers — the published figures behind the site, v4.
//
// Every figure below is taken from a release of a United States
// federal statistical agency: the Census Bureau, the Bureau of
// Economic Analysis, the Bureau of Labor Statistics, the Treasury,
// and the National Center for Health Statistics. This file does no
// estimating and no fetching — it only holds the published numbers,
// rounded for reading, with each block's comment saying how. The
// arrangement here is this file's own: series are year/value pairs,
// tables are one object per row, and rows are filed alphabetically
// wherever the page does its own sorting anyway.

// The ten calendar years every annual series covers, 2015 to 2024.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Residents on July 1, in millions. Census Bureau, Vintage 2024.
// The 2024 rise of 3.3 million was the quickest since 2001, and net
// international migration of 2.8 million drove it.
export const POP = {
  points: [
    { y: 2015, v: 321.4 },
    { y: 2016, v: 323.1 },
    { y: 2017, v: 325.1 },
    { y: 2018, v: 327.2 },
    { y: 2019, v: 328.2 },
    { y: 2020, v: 331.5 },
    { y: 2021, v: 332.0 },
    { y: 2022, v: 333.3 },
    { y: 2023, v: 336.8 },
    { y: 2024, v: 340.1 },
  ],
  // Latest reading, with its year-on-year change spelled out.
  latestYear: 2024,
  latestVal: 340.1,
  latestUnit: "million",
  latestDelta: "+0.98% on 2023",
  // Median age in years, 2024.
  medianAge: 39.1,
  // How the population splits by age band, percent of everyone.
  ageBands: [
    { band: "Under 18", share: 21.4 },
    { band: "18 to 64", share: 60.7 },
    { band: "65 and over", share: 17.9 },
  ],
  note:
    "Resident population, July 1 estimates. The 2024 rise of 3.3 million was the quickest since 2001, " +
    "and net international migration of 2.8 million drove it.",
};

// People by state, July 1 2024, rounded to the nearest thousand.
// Census Bureau, Vintage 2024. The District of Columbia sits with
// the states, the way the Census Bureau publishes it. Rows are filed
// A to Z here; the page sorts them largest-first when it renders, so
// the filing order never shows. `pop` is residents, `share` is the
// state's percent of the 340.1 million national total.
export const STATES = [
  // A — Alabama to Arkansas.
  { name: "Alabama", pop: 5158000, share: 1.5 },
  { name: "Alaska", pop: 740000, share: 0.2 },
  { name: "Arizona", pop: 7582000, share: 2.2 },
  { name: "Arkansas", pop: 3068000, share: 0.9 },
  // C — California to Connecticut.
  { name: "California", pop: 39431000, share: 11.6 },
  { name: "Colorado", pop: 5957000, share: 1.8 },
  { name: "Connecticut", pop: 3675000, share: 1.1 },
  // D — Delaware and the District of Columbia.
  { name: "Delaware", pop: 1052000, share: 0.3 },
  { name: "District of Columbia", pop: 702000, share: 0.2 },
  // F — Florida.
  { name: "Florida", pop: 23372000, share: 6.9 },
  // G — Georgia.
  { name: "Georgia", pop: 11181000, share: 3.3 },
  // H — Hawaii.
  { name: "Hawaii", pop: 1435000, share: 0.4 },
  // I — Idaho to Iowa.
  { name: "Idaho", pop: 1954000, share: 0.6 },
  { name: "Illinois", pop: 12710000, share: 3.7 },
  { name: "Indiana", pop: 6963000, share: 2.0 },
  { name: "Iowa", pop: 3194000, share: 0.9 },
  // K — Kansas and Kentucky.
  { name: "Kansas", pop: 2971000, share: 0.9 },
  { name: "Kentucky", pop: 4526000, share: 1.3 },
  // L — Louisiana.
  { name: "Louisiana", pop: 4574000, share: 1.3 },
  // M — Maine to Missouri.
  { name: "Maine", pop: 1405000, share: 0.4 },
  { name: "Maryland", pop: 6263000, share: 1.8 },
  { name: "Massachusetts", pop: 7136000, share: 2.1 },
  { name: "Michigan", pop: 10140000, share: 3.0 },
  { name: "Minnesota", pop: 5793000, share: 1.7 },
  { name: "Mississippi", pop: 2943000, share: 0.9 },
  { name: "Missouri", pop: 6246000, share: 1.8 },
  { name: "Montana", pop: 1137000, share: 0.3 },
  // N — Nebraska to North Dakota.
  { name: "Nebraska", pop: 1978000, share: 0.6 },
  { name: "Nevada", pop: 3267000, share: 1.0 },
  { name: "New Hampshire", pop: 1409000, share: 0.4 },
  { name: "New Jersey", pop: 9501000, share: 2.8 },
  { name: "New Mexico", pop: 2130000, share: 0.6 },
  { name: "New York", pop: 19867000, share: 5.8 },
  { name: "North Carolina", pop: 11046000, share: 3.2 },
  { name: "North Dakota", pop: 797000, share: 0.2 },
  // O — Ohio to Oregon.
  { name: "Ohio", pop: 11883000, share: 3.5 },
  { name: "Oklahoma", pop: 4095000, share: 1.2 },
  { name: "Oregon", pop: 4272000, share: 1.3 },
  // P — Pennsylvania.
  { name: "Pennsylvania", pop: 13079000, share: 3.8 },
  // R — Rhode Island.
  { name: "Rhode Island", pop: 1112000, share: 0.3 },
  // S — South Carolina to South Dakota.
  { name: "South Carolina", pop: 5479000, share: 1.6 },
  { name: "South Dakota", pop: 925000, share: 0.3 },
  // T — Tennessee and Texas.
  { name: "Tennessee", pop: 7228000, share: 2.1 },
  { name: "Texas", pop: 31291000, share: 9.2 },
  // U — Utah.
  { name: "Utah", pop: 3504000, share: 1.0 },
  // V — Vermont and Virginia.
  { name: "Vermont", pop: 648000, share: 0.2 },
  { name: "Virginia", pop: 8811000, share: 2.6 },
  // W — Washington to Wyoming.
  { name: "Washington", pop: 7958000, share: 2.3 },
  { name: "West Virginia", pop: 1770000, share: 0.5 },
  { name: "Wisconsin", pop: 6005000, share: 1.8 },
  { name: "Wyoming", pop: 588000, share: 0.2 },
];

// Gross domestic product, current dollars, $ trillion. BEA.
// The 2024 figure is $29,184 billion on the BEA's annual release,
// rounded here to $29.2 trillion.
export const GDP_NOMINAL = {
  points: [
    { y: 2015, v: 18.3 },
    { y: 2016, v: 18.9 },
    { y: 2017, v: 19.6 },
    { y: 2018, v: 20.7 },
    { y: 2019, v: 21.5 },
    { y: 2020, v: 21.3 },
    { y: 2021, v: 23.6 },
    { y: 2022, v: 26.0 },
    { y: 2023, v: 27.4 },
    { y: 2024, v: 29.2 },
  ],
  latestYear: 2024,
  latestVal: 29.2,
  latestUnit: "$ trillion",
  note:
    "Nominal GDP, current dollars. The 2024 figure is $29,184 billion on the BEA's annual release, " +
    "rounded here to $29.2 trillion.",
};

// Real GDP growth, percent change on the preceding year. BEA.
// Real GDP grew 2.8% in 2024, after 2.9% in 2023. The 2020 fall of
// 2.2% was the pandemic recession; 2021 rebounded 6.1%.
export const GDP_REAL = {
  points: [
    { y: 2015, v: 2.9 },
    { y: 2016, v: 1.8 },
    { y: 2017, v: 2.5 },
    { y: 2018, v: 3.0 },
    { y: 2019, v: 2.6 },
    { y: 2020, v: -2.2 },
    { y: 2021, v: 6.1 },
    { y: 2022, v: 2.5 },
    { y: 2023, v: 2.9 },
    { y: 2024, v: 2.8 },
  ],
  latestYear: 2024,
  latestVal: 2.8,
  latestUnit: "%",
  note:
    "Real GDP grew 2.8% in 2024, after 2.9% in 2023. The 2020 fall of 2.2% was the pandemic " +
    "recession; 2021 rebounded 6.1%.",
};

// GDP by expenditure, 2024, share of GDP. BEA, rounded. Rows are
// filed A to Z; `share` is percent, and the four shares add to 100
// (68 + 18 + 17 − 3). `blurb` says what each part covers.
export const GDP_MIX = [
  { part: "Government spending", share: 17, blurb: "Federal, state and local consumption and investment" },
  { part: "Net exports", share: -3, blurb: "Exports minus imports; imports exceed exports" },
  { part: "Personal consumption", share: 68, blurb: "Household spending on goods and services" },
  { part: "Private investment", share: 18, blurb: "Business equipment, structures, homes and inventories" },
];

// Unemployment rate, annual average, percent. BLS, Current
// Population Survey. It averaged 4.0% in 2024 and stood at 4.1% in
// December 2024.
export const JOBS = {
  points: [
    { y: 2015, v: 5.3 },
    { y: 2016, v: 4.9 },
    { y: 2017, v: 4.4 },
    { y: 2018, v: 3.9 },
    { y: 2019, v: 3.7 },
    { y: 2020, v: 8.1 },
    { y: 2021, v: 5.4 },
    { y: 2022, v: 3.6 },
    { y: 2023, v: 3.6 },
    { y: 2024, v: 4.0 },
  ],
  latestYear: 2024,
  latestVal: 4.0,
  latestUnit: "%",
  // December 2024 reading, percent.
  decemberVal: 4.1,
  // Share of people 16+ working or looking, percent, 2024.
  participationPct: 62.5,
  // Nonfarm payroll jobs, millions, December 2024.
  payrollM: 158.3,
  // Average hourly earnings, private-sector dollars, December 2024.
  hourlyPay: 35.69,
  // Year-on-year change in hourly pay to December 2024.
  payChange: "+3.9% on December 2023",
  note:
    "Civilian unemployment rate (U-3), seasonally adjusted. It averaged 4.0% in 2024 and stood at " +
    "4.1% in December 2024.",
};

// Nonfarm payroll jobs by industry, share of all payroll jobs,
// December 2024. BLS. Rows are filed A to Z; the page sorts them
// largest-first for its chart and table.
export const INDUSTRIES = [
  { industry: "Construction", share: 5.3 },
  { industry: "Education and health services", share: 17.6 },
  { industry: "Financial activities", share: 5.8 },
  { industry: "Government", share: 14.9 },
  { industry: "Information", share: 1.9 },
  { industry: "Leisure and hospitality", share: 10.8 },
  { industry: "Manufacturing", share: 8.1 },
  { industry: "Mining and logging", share: 0.4 },
  { industry: "Other services", share: 3.7 },
  { industry: "Professional and business services", share: 14.5 },
  { industry: "Retail trade", share: 9.9 },
  { industry: "Transportation and warehousing", share: 4.2 },
  { industry: "Utilities", share: 0.3 },
  { industry: "Wholesale trade", share: 3.9 },
];

// Consumer Price Index for All Urban Consumers (CPI-U), annual
// average, index 1982-84 = 100. BLS. $100 of 2015 spending power
// cost $132.36 in 2024 on this index.
export const CPI_LEVEL = {
  points: [
    { y: 2015, v: 237.0 },
    { y: 2016, v: 240.0 },
    { y: 2017, v: 245.1 },
    { y: 2018, v: 251.1 },
    { y: 2019, v: 255.7 },
    { y: 2020, v: 258.8 },
    { y: 2021, v: 271.0 },
    { y: 2022, v: 292.7 },
    { y: 2023, v: 304.7 },
    { y: 2024, v: 313.7 },
  ],
  latestYear: 2024,
  latestVal: 313.7,
  note:
    "Annual average CPI-U. $100 of 2015 spending power cost $132.36 in 2024 on this index.",
};

// Annual average CPI inflation, percent. BLS. Inflation peaked at
// 8.0% in 2022 and eased to 2.9% in 2024. The December 2024 reading
// was 2.9% over 12 months; core inflation, excluding food and
// energy, was 3.2%.
export const CPI_RATE = {
  points: [
    { y: 2015, v: 0.1 },
    { y: 2016, v: 1.3 },
    { y: 2017, v: 2.1 },
    { y: 2018, v: 2.4 },
    { y: 2019, v: 1.8 },
    { y: 2020, v: 1.2 },
    { y: 2021, v: 4.7 },
    { y: 2022, v: 8.0 },
    { y: 2023, v: 4.1 },
    { y: 2024, v: 2.9 },
  ],
  latestYear: 2024,
  latestVal: 2.9,
  latestUnit: "%",
  // December 2024, 12-month change, percent.
  decemberVal: 2.9,
  // Core inflation, December 2024, percent.
  coreDecemberVal: 3.2,
  note:
    "Inflation peaked at 8.0% in 2022 and eased to 2.9% in 2024. The December 2024 reading was " +
    "2.9% over 12 months; core inflation, excluding food and energy, was 3.2%.",
};

// Price change over the 12 months to December 2024, by category.
// BLS. Rows are filed A to Z.
export const CPI_GROUPS = [
  { group: "All items", change: 2.9 },
  { group: "Core (all items less food and energy)", change: 3.2 },
  { group: "Energy", change: -0.5 },
  { group: "Food", change: 2.5 },
  { group: "Shelter", change: 4.6 },
];

// Trade in goods and services, balance-of-payments basis, $ billion.
// Census Bureau and BEA, Annual 2024. The balance series runs
// 2020-2024; only 2023-2024 exports and imports are shown as a pair.
// The goods and services deficit was $918.4 billion in 2024, 3.1%
// of GDP — a record goods deficit of $1,211.7 billion, partly offset
// by a $293.4 billion services surplus.
export const TRADE = {
  spanYears: [2020, 2021, 2022, 2023, 2024],
  netBalance: [
    { y: 2020, v: -629.9 },
    { y: 2021, v: -845.0 },
    { y: 2022, v: -937.9 },
    { y: 2023, v: -784.9 },
    { y: 2024, v: -918.4 },
  ],
  exportsNow: 3191.6,
  importsNow: 4110.0,
  exportsBefore: 3071.8,
  importsBefore: 3856.7,
  goodsNet: -1211.7,
  servicesNet: 293.4,
  note:
    "The goods and services deficit was $918.4 billion in 2024, 3.1% of GDP — a record goods deficit " +
    "of $1,211.7 billion, partly offset by a $293.4 billion services surplus.",
};

// Goods trade balance by partner, 2024, $ billion, Census basis.
// Rows are filed A to Z; `sold` is US exports to the partner,
// `bought` is US imports from it, `net` is the balance.
export const PARTNERS = [
  { partner: "Australia", sold: 34.9, bought: 17.0, net: 17.9 },
  { partner: "Canada", sold: 349.4, bought: 412.7, net: -63.3 },
  { partner: "China", sold: 143.5, bought: 438.9, net: -295.4 },
  { partner: "European Union", sold: 370.7, bought: 606.3, net: -235.6 },
  { partner: "Germany", sold: 75.7, bought: 160.5, net: -84.8 },
  { partner: "Hong Kong", sold: 24.5, bought: 2.6, net: 21.9 },
  { partner: "Ireland", sold: 17.9, bought: 104.6, net: -86.7 },
  { partner: "Mexico", sold: 334.1, bought: 505.9, net: -171.8 },
  { partner: "Netherlands", sold: 88.5, bought: 33.0, net: 55.5 },
  { partner: "United Kingdom", sold: 79.6, bought: 67.7, net: 11.9 },
  { partner: "Vietnam", sold: 13.1, bought: 136.6, net: -123.5 },
];

// Federal debt: total public debt outstanding at December 31,
// $ trillion. U.S. Treasury, Debt to the Penny. Debt held by the
// public was about 98% of GDP at the end of fiscal year 2024; the
// rest is held by government accounts such as the Social Security
// trust funds.
export const DEBT = {
  points: [
    { y: 2015, v: 18.92 },
    { y: 2016, v: 19.98 },
    { y: 2017, v: 20.49 },
    { y: 2018, v: 21.97 },
    { y: 2019, v: 23.2 },
    { y: 2020, v: 27.75 },
    { y: 2021, v: 29.62 },
    { y: 2022, v: 31.42 },
    { y: 2023, v: 34.0 },
    { y: 2024, v: 36.22 },
  ],
  latestYear: 2024,
  latestVal: 36.22,
  latestUnit: "$ trillion",
  note:
    "Total public debt outstanding, December 31. Debt held by the public was about 98% of GDP at the " +
    "end of fiscal year 2024; the rest is held by government accounts such as the Social Security trust funds.",
};

// Federal budget deficit by fiscal year (October-September),
// $ trillion. U.S. Treasury, Monthly Treasury Statement. Fiscal
// year 2024 ran a $1.83 trillion deficit: $4.92 trillion collected,
// $6.75 trillion spent. Net interest on the debt was $881 billion —
// more than defense spending that year.
export const DEFICIT = {
  points: [
    { y: 2015, v: 0.44 },
    { y: 2016, v: 0.58 },
    { y: 2017, v: 0.67 },
    { y: 2018, v: 0.78 },
    { y: 2019, v: 0.98 },
    { y: 2020, v: 3.13 },
    { y: 2021, v: 2.77 },
    { y: 2022, v: 1.38 },
    { y: 2023, v: 1.7 },
    { y: 2024, v: 1.83 },
  ],
  latestYear: 2024,
  latestVal: 1.83,
  latestUnit: "$ trillion",
  // Fiscal year 2024, $ trillion.
  receipts: 4.92,
  outlays: 6.75,
  // Net interest, $ trillion (881 billion).
  interest: 0.88,
  note:
    "Fiscal year 2024 ran a $1.83 trillion deficit: $4.92 trillion collected, $6.75 trillion spent. " +
    "Net interest on the debt was $881 billion — more than defense spending that year.",
};

// Living standards, 2024. Census Bureau, Current Population Survey.
// Life expectancy is 2023, the latest final figure (NCHS).
export const LIVING = {
  medianHouseholdIncome: 81850,
  incomeBlurb:
    "Median household income, 2024 (Census Bureau, Income in the United States: 2024, P60-286).",
  povertyPct: 11.1,
  povertyBlurb: "Official poverty rate, 2024 (Census Bureau).",
  lifeYears: 78.4,
  lifeBlurb:
    "Life expectancy at birth, 2023 (National Center for Health Statistics). The latest final figure.",
};

// Where each figure comes from: one row per published release.
// Rows are filed by publisher, A to Z, then by release.
export const SOURCES = [
  {
    org: "National Center for Health Statistics",
    release: "United States Life Tables, 2023",
    covers: "Life expectancy at birth",
    when: "December 2024",
  },
  {
    org: "U.S. Bureau of Economic Analysis",
    release: "Gross Domestic Product, 4th Quarter and Year 2024 (BEA 25-05)",
    covers: "GDP, real growth, expenditure shares",
    when: "February 2025",
  },
  {
    org: "U.S. Bureau of Labor Statistics",
    release: "Consumer Price Index — December 2024",
    covers: "CPI inflation, price change by category",
    when: "January 2025",
  },
  {
    org: "U.S. Bureau of Labor Statistics",
    release: "The Employment Situation — December 2024",
    covers: "Unemployment, payroll jobs, hourly earnings",
    when: "January 2025",
  },
  {
    org: "U.S. Census Bureau",
    release: "Income in the United States: 2024 (P60-286)",
    covers: "Median household income, poverty rate",
    when: "September 2025",
  },
  {
    org: "U.S. Census Bureau",
    release: "Vintage 2024 National and State Population Estimates",
    covers: "Population, age structure, state populations",
    when: "December 2024",
  },
  {
    org: "U.S. Census Bureau and BEA",
    release: "U.S. International Trade in Goods and Services, Annual 2024 (BEA 25-04)",
    covers: "Exports, imports, balance, partners",
    when: "February 2025",
  },
  {
    org: "U.S. Department of the Treasury",
    release: "Monthly Treasury Statement, Fiscal Year 2024; Debt to the Penny",
    covers: "Federal receipts, outlays, deficit, debt",
    when: "October-December 2024",
  },
];
