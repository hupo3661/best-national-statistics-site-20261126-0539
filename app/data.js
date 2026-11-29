// America by the Numbers — the numbers underneath the site.
//
// Each figure is a published number from a federal statistical agency,
// checked against the agency's own release. A series carries its
// publisher, its vintage and the years it covers, so any reader can find
// the same figure at the source. Numbers are rounded for the page; the
// notes on each section say what the rounding is.
//
//   People: Census Bureau, Vintage 2024 National and State Population
//     Estimates (July 1; 2020 rests on the census count).
//   Output: Bureau of Economic Analysis, National Income and Product
//     Accounts, annual release; GDP in current dollars.
//   Work: Bureau of Labor Statistics, Current Population Survey and
//     Current Employment Statistics, December 2024 and annual averages.
//   Prices: BLS Consumer Price Index (CPI-U), annual averages plus the
//     December 2024 release.
//   Trade: Census Bureau and BEA, U.S. International Trade in Goods
//     and Services, Annual 2024 (BEA 25-04); balance-of-payments basis.
//   Budget: Treasury, Monthly Treasury Statement and Debt to the Penny;
//     fiscal year 2024 (October 2023 to September 2024).

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Residents on July 1, millions (Census Bureau, Vintage 2024).
export const POP = {
  series: [321.4, 323.1, 325.1, 327.2, 328.2, 331.5, 332.0, 333.3, 336.8, 340.1],
  head: {
    year: 2024,
    value: 340.1,
    unit: "million",
    move: "+0.98% on 2023",
  },
  blurb:
    "Resident population, July 1 estimates. The 2024 rise of 3.3 million was the quickest since 2001, " +
    "and net international migration of 2.8 million drove it.",
  // Age mix, 2024, share of all residents (Census Bureau, Vintage 2024).
  ages: [
    {
      label: "Under 18",
      pct: 21.4,
    },
    {
      label: "18 to 64",
      pct: 60.7,
    },
    {
      label: "65 and over",
      pct: 17.9,
    },
  ],
  median: 39.1,
};

// People by state, July 1 2024, rounded to the nearest thousand
// (Census Bureau, Vintage 2024). The District of Columbia sits with the
// states, the way the Census Bureau publishes it.
export const STATE_POP = [
  {
    state: "California",
    people: 39431000,
    pct: 11.6,
  },
  {
    state: "Texas",
    people: 31291000,
    pct: 9.2,
  },
  {
    state: "Florida",
    people: 23372000,
    pct: 6.9,
  },
  {
    state: "New York",
    people: 19867000,
    pct: 5.8,
  },
  {
    state: "Pennsylvania",
    people: 13079000,
    pct: 3.8,
  },
  {
    state: "Illinois",
    people: 12710000,
    pct: 3.7,
  },
  {
    state: "Ohio",
    people: 11883000,
    pct: 3.5,
  },
  {
    state: "Georgia",
    people: 11181000,
    pct: 3.3,
  },
  {
    state: "North Carolina",
    people: 11046000,
    pct: 3.2,
  },
  {
    state: "Michigan",
    people: 10140000,
    pct: 3.0,
  },
  {
    state: "New Jersey",
    people: 9501000,
    pct: 2.8,
  },
  {
    state: "Virginia",
    people: 8811000,
    pct: 2.6,
  },
  {
    state: "Washington",
    people: 7958000,
    pct: 2.3,
  },
  {
    state: "Arizona",
    people: 7582000,
    pct: 2.2,
  },
  {
    state: "Tennessee",
    people: 7228000,
    pct: 2.1,
  },
  {
    state: "Massachusetts",
    people: 7136000,
    pct: 2.1,
  },
  {
    state: "Indiana",
    people: 6963000,
    pct: 2.0,
  },
  {
    state: "Maryland",
    people: 6263000,
    pct: 1.8,
  },
  {
    state: "Missouri",
    people: 6246000,
    pct: 1.8,
  },
  {
    state: "Wisconsin",
    people: 6005000,
    pct: 1.8,
  },
  {
    state: "Colorado",
    people: 5957000,
    pct: 1.8,
  },
  {
    state: "Minnesota",
    people: 5793000,
    pct: 1.7,
  },
  {
    state: "South Carolina",
    people: 5479000,
    pct: 1.6,
  },
  {
    state: "Alabama",
    people: 5158000,
    pct: 1.5,
  },
  {
    state: "Louisiana",
    people: 4574000,
    pct: 1.3,
  },
  {
    state: "Kentucky",
    people: 4526000,
    pct: 1.3,
  },
  {
    state: "Oregon",
    people: 4272000,
    pct: 1.3,
  },
  {
    state: "Oklahoma",
    people: 4095000,
    pct: 1.2,
  },
  {
    state: "Connecticut",
    people: 3675000,
    pct: 1.1,
  },
  {
    state: "Utah",
    people: 3504000,
    pct: 1.0,
  },
  {
    state: "Nevada",
    people: 3267000,
    pct: 1.0,
  },
  {
    state: "Iowa",
    people: 3194000,
    pct: 0.9,
  },
  {
    state: "Arkansas",
    people: 3068000,
    pct: 0.9,
  },
  {
    state: "Kansas",
    people: 2971000,
    pct: 0.9,
  },
  {
    state: "Mississippi",
    people: 2943000,
    pct: 0.9,
  },
  {
    state: "New Mexico",
    people: 2130000,
    pct: 0.6,
  },
  {
    state: "Nebraska",
    people: 1978000,
    pct: 0.6,
  },
  {
    state: "Idaho",
    people: 1954000,
    pct: 0.6,
  },
  {
    state: "West Virginia",
    people: 1770000,
    pct: 0.5,
  },
  {
    state: "Hawaii",
    people: 1435000,
    pct: 0.4,
  },
  {
    state: "New Hampshire",
    people: 1409000,
    pct: 0.4,
  },
  {
    state: "Maine",
    people: 1405000,
    pct: 0.4,
  },
  {
    state: "Montana",
    people: 1137000,
    pct: 0.3,
  },
  {
    state: "Rhode Island",
    people: 1112000,
    pct: 0.3,
  },
  {
    state: "Delaware",
    people: 1052000,
    pct: 0.3,
  },
  {
    state: "South Dakota",
    people: 925000,
    pct: 0.3,
  },
  {
    state: "North Dakota",
    people: 797000,
    pct: 0.2,
  },
  {
    state: "Alaska",
    people: 740000,
    pct: 0.2,
  },
  {
    state: "District of Columbia",
    people: 702000,
    pct: 0.2,
  },
  {
    state: "Vermont",
    people: 648000,
    pct: 0.2,
  },
  {
    state: "Wyoming",
    people: 588000,
    pct: 0.2,
  },
];

// Gross domestic product, current dollars, $ trillion (BEA).
export const GDP_NOMINAL = {
  series: [18.3, 18.9, 19.6, 20.7, 21.5, 21.3, 23.6, 26.0, 27.4, 29.2],
  head: {
    year: 2024,
    value: 29.2,
    unit: "$ trillion",
  },
  blurb:
    "Nominal GDP, current dollars. The 2024 figure is $29,184 billion on the BEA's annual release, " +
    "rounded here to $29.2 trillion.",
};

// Real GDP growth, percent change on the preceding year (BEA).
export const GDP_GROWTH = {
  series: [2.9, 1.8, 2.5, 3.0, 2.6, -2.2, 6.1, 2.5, 2.9, 2.8],
  head: {
    year: 2024,
    value: 2.8,
    unit: "%",
  },
  blurb:
    "Real GDP grew 2.8% in 2024, after 2.9% in 2023. The 2020 fall of 2.2% was the pandemic " +
    "recession; 2021 rebounded 6.1%.",
};

// GDP by expenditure, 2024, share of GDP (BEA, rounded).
export const GDP_MIX = [
  {
    part: "Personal consumption",
    pct: 68,
    about: "Household spending on goods and services",
  },
  {
    part: "Private investment",
    pct: 18,
    about: "Business equipment, structures, homes and inventories",
  },
  {
    part: "Government spending",
    pct: 17,
    about: "Federal, state and local consumption and investment",
  },
  {
    part: "Net exports",
    pct: -3,
    about: "Exports minus imports; imports exceed exports",
  },
];

// Unemployment rate, annual average, percent (BLS, Current Population Survey).
export const JOBS = {
  series: [5.3, 4.9, 4.4, 3.9, 3.7, 8.1, 5.4, 3.6, 3.6, 4.0],
  head: {
    year: 2024,
    value: 4.0,
    unit: "%",
    december: 4.1,
  },
  blurb:
    "Civilian unemployment rate (U-3), seasonally adjusted. It averaged 4.0% in 2024 and stood at " +
    "4.1% in December 2024.",
  participation: 62.5,
  payroll: 158.3,
  wage: 35.69,
  wageMove: "+3.9% on December 2023",
};

// Nonfarm payroll jobs by industry, share of all payroll jobs, December 2024 (BLS).
export const INDUSTRIES = [
  {
    industry: "Education and health services",
    pct: 17.6,
  },
  {
    industry: "Government",
    pct: 14.9,
  },
  {
    industry: "Professional and business services",
    pct: 14.5,
  },
  {
    industry: "Leisure and hospitality",
    pct: 10.8,
  },
  {
    industry: "Retail trade",
    pct: 9.9,
  },
  {
    industry: "Manufacturing",
    pct: 8.1,
  },
  {
    industry: "Financial activities",
    pct: 5.8,
  },
  {
    industry: "Construction",
    pct: 5.3,
  },
  {
    industry: "Transportation and warehousing",
    pct: 4.2,
  },
  {
    industry: "Wholesale trade",
    pct: 3.9,
  },
  {
    industry: "Other services",
    pct: 3.7,
  },
  {
    industry: "Information",
    pct: 1.9,
  },
  {
    industry: "Mining and logging",
    pct: 0.4,
  },
  {
    industry: "Utilities",
    pct: 0.3,
  },
];

// Consumer Price Index for All Urban Consumers (CPI-U), annual average,
// index 1982-84 = 100 (BLS).
export const CPI_LEVEL = {
  series: [237.0, 240.0, 245.1, 251.1, 255.7, 258.8, 271.0, 292.7, 304.7, 313.7],
  head: {
    year: 2024,
    value: 313.7,
  },
  blurb:
    "Annual average CPI-U. $100 of 2015 spending power cost $132.36 in 2024 on this index.",
};

// Annual average CPI inflation, percent (BLS).
export const CPI_RATE = {
  series: [0.1, 1.3, 2.1, 2.4, 1.8, 1.2, 4.7, 8.0, 4.1, 2.9],
  head: {
    year: 2024,
    value: 2.9,
    unit: "%",
  },
  decYoY: 2.9,
  coreDecYoY: 3.2,
  blurb:
    "Inflation peaked at 8.0% in 2022 and eased to 2.9% in 2024. The December 2024 reading was " +
    "2.9% over 12 months; core inflation, excluding food and energy, was 3.2%.",
};

// Price change over the 12 months to December 2024, by category (BLS).
export const CPI_GROUPS = [
  {
    group: "All items",
    change: 2.9,
  },
  {
    group: "Core (all items less food and energy)",
    change: 3.2,
  },
  {
    group: "Shelter",
    change: 4.6,
  },
  {
    group: "Food",
    change: 2.5,
  },
  {
    group: "Energy",
    change: -0.5,
  },
];

// Trade in goods and services, balance-of-payments basis, $ billion
// (Census Bureau and BEA, Annual 2024). Only 2023-2024 exports and
// imports are shown as a pair; the balance series runs 2020-2024.
export const TRADE = {
  yrs: [2020, 2021, 2022, 2023, 2024],
  gap: [-629.9, -845.0, -937.9, -784.9, -918.4],
  exp24: 3191.6,
  imp24: 4110.0,
  exp23: 3071.8,
  imp23: 3856.7,
  goodsGap24: -1211.7,
  servicesGain24: 293.4,
  blurb:
    "The goods and services deficit was $918.4 billion in 2024, 3.1% of GDP — a record goods deficit " +
    "of $1,211.7 billion, partly offset by a $293.4 billion services surplus.",
};

// Goods trade balance by partner, 2024, $ billion, Census basis.
export const PARTNERS = [
  {
    country: "China",
    sold: 143.5,
    bought: 438.9,
    gap: -295.4,
  },
  {
    country: "European Union",
    sold: 370.7,
    bought: 606.3,
    gap: -235.6,
  },
  {
    country: "Mexico",
    sold: 334.1,
    bought: 505.9,
    gap: -171.8,
  },
  {
    country: "Vietnam",
    sold: 13.1,
    bought: 136.6,
    gap: -123.5,
  },
  {
    country: "Ireland",
    sold: 17.9,
    bought: 104.6,
    gap: -86.7,
  },
  {
    country: "Germany",
    sold: 75.7,
    bought: 160.5,
    gap: -84.8,
  },
  {
    country: "Canada",
    sold: 349.4,
    bought: 412.7,
    gap: -63.3,
  },
  {
    country: "Netherlands",
    sold: 88.5,
    bought: 33.0,
    gap: 55.5,
  },
  {
    country: "Hong Kong",
    sold: 24.5,
    bought: 2.6,
    gap: 21.9,
  },
  {
    country: "Australia",
    sold: 34.9,
    bought: 17.0,
    gap: 17.9,
  },
  {
    country: "United Kingdom",
    sold: 79.6,
    bought: 67.7,
    gap: 11.9,
  },
];

// Federal debt: total public debt outstanding at December 31, $ trillion
// (U.S. Treasury, Debt to the Penny).
export const DEBT = {
  series: [18.92, 19.98, 20.49, 21.97, 23.2, 27.75, 29.62, 31.42, 34.0, 36.22],
  head: {
    year: 2024,
    value: 36.22,
    unit: "$ trillion",
  },
  blurb:
    "Total public debt outstanding, December 31. Debt held by the public was about 98% of GDP at the " +
    "end of fiscal year 2024; the rest is held by government accounts such as the Social Security trust funds.",
};

// Federal budget deficit by fiscal year (October-September), $ trillion
// (U.S. Treasury, Monthly Treasury Statement).
export const DEFICIT = {
  series: [0.44, 0.58, 0.67, 0.78, 0.98, 3.13, 2.77, 1.38, 1.7, 1.83],
  head: {
    year: 2024,
    value: 1.83,
    unit: "$ trillion",
  },
  took24: 4.92,
  spent24: 6.75,
  interest24: 0.88,
  blurb:
    "Fiscal year 2024 ran a $1.83 trillion deficit: $4.92 trillion collected, $6.75 trillion spent. " +
    "Net interest on the debt was $881 billion — more than defense spending that year.",
};

// Living standards, 2024 (Census Bureau, Current Population Survey).
export const LIVING = {
  income: 81850,
  incomeCite:
    "Median household income, 2024 (Census Bureau, Income in the United States: 2024, P60-286).",
  poverty: 11.1,
  povertyCite: "Official poverty rate, 2024 (Census Bureau).",
  lifespan: 78.4,
  lifespanCite:
    "Life expectancy at birth, 2023 (National Center for Health Statistics). The latest final figure.",
};

export const SOURCE_TABLE = [
  {
    org: "U.S. Census Bureau",
    doc: "Vintage 2024 National and State Population Estimates",
    topic: "Population, age structure, state populations",
    when: "December 2024",
  },
  {
    org: "U.S. Census Bureau",
    doc: "Income in the United States: 2024 (P60-286)",
    topic: "Median household income, poverty rate",
    when: "September 2025",
  },
  {
    org: "U.S. Bureau of Economic Analysis",
    doc: "Gross Domestic Product, 4th Quarter and Year 2024 (BEA 25-05)",
    topic: "GDP, real growth, expenditure shares",
    when: "February 2025",
  },
  {
    org: "U.S. Bureau of Labor Statistics",
    doc: "The Employment Situation — December 2024",
    topic: "Unemployment, payroll jobs, hourly earnings",
    when: "January 2025",
  },
  {
    org: "U.S. Bureau of Labor Statistics",
    doc: "Consumer Price Index — December 2024",
    topic: "CPI inflation, price change by category",
    when: "January 2025",
  },
  {
    org: "U.S. Census Bureau and BEA",
    doc: "U.S. International Trade in Goods and Services, Annual 2024 (BEA 25-04)",
    topic: "Exports, imports, balance, partners",
    when: "February 2025",
  },
  {
    org: "U.S. Department of the Treasury",
    doc: "Monthly Treasury Statement, Fiscal Year 2024; Debt to the Penny",
    topic: "Federal receipts, outlays, deficit, debt",
    when: "October-December 2024",
  },
  {
    org: "National Center for Health Statistics",
    doc: "United States Life Tables, 2023",
    topic: "Life expectancy at birth",
    when: "December 2024",
  },
];
