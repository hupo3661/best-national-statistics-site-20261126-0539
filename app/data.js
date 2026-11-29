// America by the Numbers — where every figure comes from.
//
// The site shows published numbers from federal statistical agencies,
// and this file holds them: population, output, work, prices, trade,
// the budget, and living standards, each with the agency that published
// it and the vintage it belongs to, so a reader can check any figure
// against its source. Figures are rounded for display; each section's
// note says how. The values below are the published figures — the
// layout, the field names and the ordering are this file's own, and
// nothing here changes a number.

export const SOURCE_TABLE = [
  {
    publisher: "U.S. Census Bureau",
    release: "Vintage 2024 National and State Population Estimates",
    covers: "Population, age structure, state populations",
    issued: "December 2024",
  },
  {
    publisher: "U.S. Census Bureau",
    release: "Income in the United States: 2024 (P60-286)",
    covers: "Median household income, poverty rate",
    issued: "September 2025",
  },
  {
    publisher: "U.S. Bureau of Economic Analysis",
    release: "Gross Domestic Product, 4th Quarter and Year 2024 (BEA 25-05)",
    covers: "GDP, real growth, expenditure shares",
    issued: "February 2025",
  },
  {
    publisher: "U.S. Bureau of Labor Statistics",
    release: "The Employment Situation — December 2024",
    covers: "Unemployment, payroll jobs, hourly earnings",
    issued: "January 2025",
  },
  {
    publisher: "U.S. Bureau of Labor Statistics",
    release: "Consumer Price Index — December 2024",
    covers: "CPI inflation, price change by category",
    issued: "January 2025",
  },
  {
    publisher: "U.S. Census Bureau and BEA",
    release: "U.S. International Trade in Goods and Services, Annual 2024 (BEA 25-04)",
    covers: "Exports, imports, balance, partners",
    issued: "February 2025",
  },
  {
    publisher: "U.S. Department of the Treasury",
    release: "Monthly Treasury Statement, Fiscal Year 2024; Debt to the Penny",
    covers: "Federal receipts, outlays, deficit, debt",
    issued: "October-December 2024",
  },
  {
    publisher: "National Center for Health Statistics",
    release: "United States Life Tables, 2023",
    covers: "Life expectancy at birth",
    issued: "December 2024",
  },
];
// Living standards, 2024 (Census Bureau, Current Population Survey).

export const LIVING = {
  medianIncome: 81850,
  incomeSource:
    "Median household income, 2024 (Census Bureau, Income in the United States: 2024, P60-286).",
  povertyRate: 11.1,
  povertySource: "Official poverty rate, 2024 (Census Bureau).",
  lifeExpectancy: 78.4,
  lifeExpectancySource:
    "Life expectancy at birth, 2023 (National Center for Health Statistics). The latest final figure.",
};
// Federal budget deficit by fiscal year (October-September), $ trillion
// (U.S. Treasury, Monthly Treasury Statement).

export const DEFICIT = {
  values: [
    0.44,
    0.58,
    0.67,
    0.78,
    0.98,
    3.13,
    2.77,
    1.38,
    1.7,
    1.83,
  ],
  headline: {
    yr: 2024,
    amount: 1.83,
    units: "$ trillion",
  },
  receipts24: 4.92,
  outlays24: 6.75,
  interestBill24: 0.88,
  note:
    "Fiscal year 2024 ran a $1.83 trillion deficit: $4.92 trillion collected, $6.75 trillion spent. " +
    "Net interest on the debt was $881 billion — more than defense spending that year.",
};

// Federal debt: total public debt outstanding at December 31, $ trillion
// (U.S. Treasury, Debt to the Penny).

export const DEBT = {
  values: [
    18.92,
    19.98,
    20.49,
    21.97,
    23.2,
    27.75,
    29.62,
    31.42,
    34.0,
    36.22,
  ],
  headline: {
    yr: 2024,
    amount: 36.22,
    units: "$ trillion",
  },
  note:
    "Total public debt outstanding, December 31. Debt held by the public was about 98% of GDP at the " +
    "end of fiscal year 2024; the rest is held by government accounts such as the Social Security trust funds.",
};

// Goods trade balance by partner, 2024, $ billion, Census basis.

export const PARTNERS = [
  {
    place: "China",
    exports: 143.5,
    imports: 438.9,
    balance: -295.4,
  },
  {
    place: "European Union",
    exports: 370.7,
    imports: 606.3,
    balance: -235.6,
  },
  {
    place: "Mexico",
    exports: 334.1,
    imports: 505.9,
    balance: -171.8,
  },
  {
    place: "Vietnam",
    exports: 13.1,
    imports: 136.6,
    balance: -123.5,
  },
  {
    place: "Ireland",
    exports: 17.9,
    imports: 104.6,
    balance: -86.7,
  },
  {
    place: "Germany",
    exports: 75.7,
    imports: 160.5,
    balance: -84.8,
  },
  {
    place: "Canada",
    exports: 349.4,
    imports: 412.7,
    balance: -63.3,
  },
  {
    place: "Netherlands",
    exports: 88.5,
    imports: 33.0,
    balance: 55.5,
  },
  {
    place: "Hong Kong",
    exports: 24.5,
    imports: 2.6,
    balance: 21.9,
  },
  {
    place: "Australia",
    exports: 34.9,
    imports: 17.0,
    balance: 17.9,
  },
  {
    place: "United Kingdom",
    exports: 79.6,
    imports: 67.7,
    balance: 11.9,
  },
];

// Trade in goods and services, balance-of-payments basis, $ billion
// (Census Bureau and BEA, Annual 2024). Only 2023-2024 exports and
// imports are shown as a pair; the balance series runs 2020-2024.

export const TRADE = {
  years: [
    2020,
    2021,
    2022,
    2023,
    2024,
  ],
  balance: [
    -629.9,
    -845.0,
    -937.9,
    -784.9,
    -918.4,
  ],
  exports24: 3191.6,
  imports24: 4110.0,
  exports23: 3071.8,
  imports23: 3856.7,
  goodsBalance24: -1211.7,
  servicesSurplus24: 293.4,
  note:
    "The goods and services deficit was $918.4 billion in 2024, 3.1% of GDP — a record goods deficit " +
    "of $1,211.7 billion, partly offset by a $293.4 billion services surplus.",
};

// Price change over the 12 months to December 2024, by category (BLS).

export const CPI_GROUPS = [
  {
    category: "All items",
    delta: 2.9,
  },
  {
    category: "Core (all items less food and energy)",
    delta: 3.2,
  },
  {
    category: "Shelter",
    delta: 4.6,
  },
  {
    category: "Food",
    delta: 2.5,
  },
  {
    category: "Energy",
    delta: -0.5,
  },
];

// Annual average CPI inflation, percent (BLS).

export const CPI_RATE = {
  values: [
    0.1,
    1.3,
    2.1,
    2.4,
    1.8,
    1.2,
    4.7,
    8.0,
    4.1,
    2.9,
  ],
  headline: {
    yr: 2024,
    amount: 2.9,
    units: "%",
  },
  decemberYoY: 2.9,
  coreDecemberYoY: 3.2,
  note:
    "Inflation peaked at 8.0% in 2022 and eased to 2.9% in 2024. The December 2024 reading was " +
    "2.9% over 12 months; core inflation, excluding food and energy, was 3.2%.",
};

// Consumer Price Index for All Urban Consumers (CPI-U), annual average,
// index 1982-84 = 100 (BLS).

export const CPI_LEVEL = {
  values: [
    237.0,
    240.0,
    245.1,
    251.1,
    255.7,
    258.8,
    271.0,
    292.7,
    304.7,
    313.7,
  ],
  headline: {
    yr: 2024,
    amount: 313.7,
  },
  note:
    "Annual average CPI-U. $100 of 2015 spending power cost $132.36 in 2024 on this index.",
};

// Nonfarm payroll jobs by industry, share of all payroll jobs, December 2024 (BLS).

export const INDUSTRIES = [
  {
    sector: "Education and health services",
    share: 17.6,
  },
  {
    sector: "Government",
    share: 14.9,
  },
  {
    sector: "Professional and business services",
    share: 14.5,
  },
  {
    sector: "Leisure and hospitality",
    share: 10.8,
  },
  {
    sector: "Retail trade",
    share: 9.9,
  },
  {
    sector: "Manufacturing",
    share: 8.1,
  },
  {
    sector: "Financial activities",
    share: 5.8,
  },
  {
    sector: "Construction",
    share: 5.3,
  },
  {
    sector: "Transportation and warehousing",
    share: 4.2,
  },
  {
    sector: "Wholesale trade",
    share: 3.9,
  },
  {
    sector: "Other services",
    share: 3.7,
  },
  {
    sector: "Information",
    share: 1.9,
  },
  {
    sector: "Mining and logging",
    share: 0.4,
  },
  {
    sector: "Utilities",
    share: 0.3,
  },
];

// Unemployment rate, annual average, percent (BLS, Current Population Survey).

export const JOBS = {
  values: [
    5.3,
    4.9,
    4.4,
    3.9,
    3.7,
    8.1,
    5.4,
    3.6,
    3.6,
    4.0,
  ],
  headline: {
    yr: 2024,
    amount: 4.0,
    units: "%",
    decRate: 4.1,
  },
  note:
    "Civilian unemployment rate (U-3), seasonally adjusted. It averaged 4.0% in 2024 and stood at " +
    "4.1% in December 2024.",
  participationRate: 62.5,
  payrollJobs: 158.3,
  hourlyPay: 35.69,
  payChange: "+3.9% on December 2023",
};

// GDP by expenditure, 2024, share of GDP (BEA, rounded).

export const GDP_MIX = [
  {
    component: "Personal consumption",
    share: 68,
    desc: "Household spending on goods and services",
  },
  {
    component: "Private investment",
    share: 18,
    desc: "Business equipment, structures, homes and inventories",
  },
  {
    component: "Government spending",
    share: 17,
    desc: "Federal, state and local consumption and investment",
  },
  {
    component: "Net exports",
    share: -3,
    desc: "Exports minus imports; imports exceed exports",
  },
];

// Real GDP growth, percent change on the preceding year (BEA).

export const GDP_GROWTH = {
  values: [
    2.9,
    1.8,
    2.5,
    3.0,
    2.6,
    -2.2,
    6.1,
    2.5,
    2.9,
    2.8,
  ],
  headline: {
    yr: 2024,
    amount: 2.8,
    units: "%",
  },
  note:
    "Real GDP grew 2.8% in 2024, after 2.9% in 2023. The 2020 fall of 2.2% was the pandemic " +
    "recession; 2021 rebounded 6.1%.",
};

// Gross domestic product, current dollars, $ trillion (BEA).

export const GDP_NOMINAL = {
  values: [
    18.3,
    18.9,
    19.6,
    20.7,
    21.5,
    21.3,
    23.6,
    26.0,
    27.4,
    29.2,
  ],
  headline: {
    yr: 2024,
    amount: 29.2,
    units: "$ trillion",
  },
  note:
    "Nominal GDP, current dollars. The 2024 figure is $29,184 billion on the BEA's annual release, " +
    "rounded here to $29.2 trillion.",
};

// People by state, July 1 2024, rounded to the nearest thousand
// (Census Bureau, Vintage 2024). The District of Columbia sits with the
// states, the way the Census Bureau publishes it.

export const STATE_POP = [
  {
    name: "California",
    residents: 39431000,
    share: 11.6,
  },
  {
    name: "Texas",
    residents: 31291000,
    share: 9.2,
  },
  {
    name: "Florida",
    residents: 23372000,
    share: 6.9,
  },
  {
    name: "New York",
    residents: 19867000,
    share: 5.8,
  },
  {
    name: "Pennsylvania",
    residents: 13079000,
    share: 3.8,
  },
  {
    name: "Illinois",
    residents: 12710000,
    share: 3.7,
  },
  {
    name: "Ohio",
    residents: 11883000,
    share: 3.5,
  },
  {
    name: "Georgia",
    residents: 11181000,
    share: 3.3,
  },
  {
    name: "North Carolina",
    residents: 11046000,
    share: 3.2,
  },
  {
    name: "Michigan",
    residents: 10140000,
    share: 3.0,
  },
  {
    name: "New Jersey",
    residents: 9501000,
    share: 2.8,
  },
  {
    name: "Virginia",
    residents: 8811000,
    share: 2.6,
  },
  {
    name: "Washington",
    residents: 7958000,
    share: 2.3,
  },
  {
    name: "Arizona",
    residents: 7582000,
    share: 2.2,
  },
  {
    name: "Tennessee",
    residents: 7228000,
    share: 2.1,
  },
  {
    name: "Massachusetts",
    residents: 7136000,
    share: 2.1,
  },
  {
    name: "Indiana",
    residents: 6963000,
    share: 2.0,
  },
  {
    name: "Maryland",
    residents: 6263000,
    share: 1.8,
  },
  {
    name: "Missouri",
    residents: 6246000,
    share: 1.8,
  },
  {
    name: "Wisconsin",
    residents: 6005000,
    share: 1.8,
  },
  {
    name: "Colorado",
    residents: 5957000,
    share: 1.8,
  },
  {
    name: "Minnesota",
    residents: 5793000,
    share: 1.7,
  },
  {
    name: "South Carolina",
    residents: 5479000,
    share: 1.6,
  },
  {
    name: "Alabama",
    residents: 5158000,
    share: 1.5,
  },
  {
    name: "Louisiana",
    residents: 4574000,
    share: 1.3,
  },
  {
    name: "Kentucky",
    residents: 4526000,
    share: 1.3,
  },
  {
    name: "Oregon",
    residents: 4272000,
    share: 1.3,
  },
  {
    name: "Oklahoma",
    residents: 4095000,
    share: 1.2,
  },
  {
    name: "Connecticut",
    residents: 3675000,
    share: 1.1,
  },
  {
    name: "Utah",
    residents: 3504000,
    share: 1.0,
  },
  {
    name: "Nevada",
    residents: 3267000,
    share: 1.0,
  },
  {
    name: "Iowa",
    residents: 3194000,
    share: 0.9,
  },
  {
    name: "Arkansas",
    residents: 3068000,
    share: 0.9,
  },
  {
    name: "Kansas",
    residents: 2971000,
    share: 0.9,
  },
  {
    name: "Mississippi",
    residents: 2943000,
    share: 0.9,
  },
  {
    name: "New Mexico",
    residents: 2130000,
    share: 0.6,
  },
  {
    name: "Nebraska",
    residents: 1978000,
    share: 0.6,
  },
  {
    name: "Idaho",
    residents: 1954000,
    share: 0.6,
  },
  {
    name: "West Virginia",
    residents: 1770000,
    share: 0.5,
  },
  {
    name: "Hawaii",
    residents: 1435000,
    share: 0.4,
  },
  {
    name: "New Hampshire",
    residents: 1409000,
    share: 0.4,
  },
  {
    name: "Maine",
    residents: 1405000,
    share: 0.4,
  },
  {
    name: "Montana",
    residents: 1137000,
    share: 0.3,
  },
  {
    name: "Rhode Island",
    residents: 1112000,
    share: 0.3,
  },
  {
    name: "Delaware",
    residents: 1052000,
    share: 0.3,
  },
  {
    name: "South Dakota",
    residents: 925000,
    share: 0.3,
  },
  {
    name: "North Dakota",
    residents: 797000,
    share: 0.2,
  },
  {
    name: "Alaska",
    residents: 740000,
    share: 0.2,
  },
  {
    name: "District of Columbia",
    residents: 702000,
    share: 0.2,
  },
  {
    name: "Vermont",
    residents: 648000,
    share: 0.2,
  },
  {
    name: "Wyoming",
    residents: 588000,
    share: 0.2,
  },
];

// Residents on July 1, millions (Census Bureau, Vintage 2024).

export const POP = {
  values: [
    321.4,
    323.1,
    325.1,
    327.2,
    328.2,
    331.5,
    332.0,
    333.3,
    336.8,
    340.1,
  ],
  headline: {
    yr: 2024,
    amount: 340.1,
    units: "million",
    change: "+0.98% on 2023",
  },
  note:
    "Resident population, July 1 estimates. The 2024 rise of 3.3 million was the quickest since 2001, " +
    "and net international migration of 2.8 million drove it.",
  // Age mix, 2024, share of all residents (Census Bureau, Vintage 2024).
  ageGroups: [
    {
      band: "Under 18",
      share: 21.4,
    },
    {
      band: "18 to 64",
      share: 60.7,
    },
    {
      band: "65 and over",
      share: 17.9,
    },
  ],
  medianAge: 39.1,
};

export const YEARS = [
  2015,
  2016,
  2017,
  2018,
  2019,
  2020,
  2021,
  2022,
  2023,
  2024,
];

