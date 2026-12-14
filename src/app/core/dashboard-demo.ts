/*
 * Source: SOFICloud website v75 (#erp-overview, dashboard-demo.js), Indonesian copy,
 * translated to English. Every figure, company, vendor and project name is fictional
 * demo data. Amounts in the source data are integers in millions of rupiah.
 */

export type ChartMode = 'line' | 'bar' | 'area';
export type ChartUnit = 'bn' | 'million' | 'docs' | '%';

export interface ChartSeries {
  name: string;
  color: string;
  values: number[];
  role?: 'target';
}

export interface ChartConfig {
  title: string;
  subtitle: string;
  unit: ChartUnit;
  max: number;
  /** [tick label, full label] per period */
  dates: [string, string][];
  initialMode?: ChartMode;
  allowArea?: boolean;
  series: ChartSeries[];
  previous?: ChartSeries[];
  previousLabel?: string;
}

export interface DemoTable {
  title: string;
  description?: string;
  searchable?: boolean;
  columns: string[];
  rows: string[][];
  /** Optional expandable note per row (shown under the first cell). */
  notes?: string[];
}

export interface DrillEntry {
  label: string;
  columns: string[];
  rows: string[][];
  /** Value shown on the card */
  value: string;
  /** Value shown in the drill-down total bar */
  total: string;
  footer: (string | null)[];
}

export interface DemoMetric {
  label: string;
  detail: string;
}

export interface DemoStage {
  label: string;
  description: string;
}

export interface DemoView {
  key: string;
  label: string;
  glyph: string;
  title: string;
  description: string;
  metrics?: DemoMetric[];
  chart?: ChartConfig;
  charts?: ChartConfig[];
  stages?: DemoStage[];
  finance?: boolean;
  tables: DemoTable[];
}

export interface PositionGroup {
  label: string;
  amount: string;
  /** Drill-down key; matches the "Total …" metric label. */
  totalLabel: string;
  accounts: [string, string][];
}

/* ---------- Formatting ---------- */

const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const billions = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const formatNumber = (value: number) => number.format(value);

/**
 * Korean, Japanese and Chinese count large numbers in units of 10⁸ (억 / 億 / 亿), so
 * "Rp 8.45 bn" reads "Rp 84.5億" there. Set by the localized build; undefined in English.
 */
const MYRIAD: Record<string, string> = { ko: '억', ja: '億', zh: '亿' };
const myriad = MYRIAD[$localize.locale ?? ''];
const inBillions = (bn: number) =>
  myriad ? `Rp ${number.format(bn * 10)}${myriad}` : $localize`Rp ${billions.format(bn)}:amount: bn`;

export function formatAmount(value: number, unit: ChartUnit): string {
  const amount = number.format(value);
  if (unit === '%') return `${amount}%`;
  if (unit === 'docs') return $localize`${amount}:count: documents`;
  return unit === 'bn' ? inBillions(value) : $localize`Rp ${amount}:amount: million`;
}

/** value in millions of rupiah → "Rp 420,000,000" */
const asRupiah = (value: number) => $localize`Rp ${number.format(value * 1_000_000)}:amount:`;
const totalOf = (values: number[]) => values.reduce((total, value) => total + value, 0);

/* ---------- Charts ---------- */

const MONTHS = [$localize`Oct`, $localize`Nov`, $localize`Dec`, $localize`Jan`, $localize`Feb`, $localize`Mar`, $localize`Apr`, $localize`May`, $localize`Jun`, $localize`Jul`, $localize`Aug`, $localize`Sep`];
const executiveDates: [string, string][] = MONTHS.map((label, i) => [label, $localize`${label}:month: ${i < 3 ? 2025 : 2026}:year:`]);

const SALES_CHART: ChartConfig = {
  title: $localize`12-Month Sales Trend`,
  subtitle: $localize`October 2025 – September 2026 · Rp billion`,
  unit: 'bn',
  max: 10,
  dates: executiveDates,
  series: [
    { name: $localize`Revenue`, color: '#1762cf', values: [2.3, 2.8, 3.9, 3.4, 4.7, 5.2, 4.3, 5.8, 5.1, 6.3, 7.6, 6.5] },
    { name: $localize`Sales Orders`, color: '#087d76', values: [1.7, 2.3, 3.2, 2.8, 3.9, 4.4, 3.6, 4.9, 4.5, 5.4, 6.7, 5.8] },
  ],
  previous: [
    { name: $localize`Revenue, prior period`, color: '#a35409', values: [1.9, 2.2, 3.1, 2.8, 3.6, 4.4, 3.5, 4.8, 4.3, 5.3, 6, 5.5] },
    { name: $localize`Sales Orders, prior period`, color: '#805ab0', values: [1.3, 1.9, 2.6, 2.2, 3.1, 3.5, 2.9, 4.2, 3.7, 4.6, 5.4, 4.9] },
  ],
  previousLabel: $localize`vs Oct 2024 – Sep 2025`,
};

export const INCOME_CHART: ChartConfig = {
  title: $localize`Income & Expense`,
  subtitle: $localize`October 2025 – September 2026 · Rp million`,
  unit: 'million',
  max: 600,
  dates: executiveDates,
  series: [
    { name: $localize`Income`, color: '#1762cf', values: [498, 375, 384, 326, 349, 351, 266, 475, 354, 514, 571, 357] },
    { name: $localize`Expense`, color: '#c14466', values: [312, 303, 398, 365, 372, 556, 346, 354, 374, 373, 381, 389] },
  ],
};

const procurementMonths: [string, string][] = [$localize`Jul`, $localize`Aug`, $localize`Sep`, $localize`Oct`, $localize`Nov`, $localize`Dec`].map((l) => [l, $localize`${l}:month: ${2026}:year:`]);
function documentChart(title: string, name: string, color: string, values: number[]): ChartConfig {
  return {
    title,
    subtitle: $localize`July – December 2026 · Number of documents`,
    unit: 'docs',
    max: 80,
    dates: procurementMonths,
    initialMode: 'bar',
    series: [{ name, color, values }],
  };
}

const PRODUCT = $localize`HDPE Film Roll Natural 50 Micron [Semi FG] · FG-H002`;
const productionPlan = [2700, 2700, 2550, 2600, 2800, 2450, 2700, 2650, 2500, 2800, 2900, 2750, 2600, 2700, 2650];
const productionActual = [2554, 2632, 2642, 2587, 2968, 2227, 2727, 2968, 2465, 2696, 3161, 2607, 2428, 2784, 2875];
const productionRates = productionActual.map((actual, i) => (actual / productionPlan[i]) * 100);
const productionDates: [string, string][] = productionPlan.map((_, i) => [String(i + 8), $localize`${i + 8}:day: Dec 2026`]);

const PRODUCTION_CHART: ChartConfig = {
  title: $localize`Daily Production by Finished Goods`,
  subtitle: $localize`${PRODUCT}:product: · 8–22 December 2026 · Target achievement (%)`,
  unit: '%',
  max: 120,
  dates: productionDates,
  initialMode: 'bar',
  allowArea: true,
  series: [
    { name: $localize`Achievement`, color: '#7052b9', values: productionRates },
    { name: $localize`Target`, color: '#b45324', values: productionPlan.map(() => 100), role: 'target' },
  ],
};

/* ---------- Tables ---------- */

const BALANCE: DemoTable = {
  title: $localize`Cash & Bank Balance`,
  columns: [$localize`Account`, $localize`Balance`, $localize`Status`],
  rows: [
    [$localize`Operating Bank`, $localize`Rp 5,000 million`, $localize`Active`],
    [$localize`Payroll Bank`, $localize`Rp 1,450 million`, $localize`Active`],
    [$localize`Petty Cash`, $localize`Rp 270 million`, $localize`Active`],
  ],
  notes: [
    $localize`Account for operating receipts and payments.`,
    $localize`Funds allocated for salary payments.`,
    $localize`Used for small daily expenses.`,
  ],
};

const BILLING: DemoTable = {
  title: $localize`Customer Billing Receipts`,
  columns: [$localize`Invoice`, $localize`Amount`, $localize`Status`],
  rows: [
    ['INV-0926-014', $localize`Rp 125 million`, $localize`Paid`],
    ['INV-0926-021', $localize`Rp 190 million`, $localize`Partially paid`],
    ['INV-0926-028', $localize`Rp 85 million`, $localize`Awaiting payment`],
  ],
  notes: [
    $localize`Full payment received on 22 September.`,
    $localize`A first payment of Rp 90 million has been received.`,
    $localize`Due on 30 September.`,
  ],
};

const PROJECT_COA: DemoTable = {
  title: $localize`Project COA`,
  description: $localize`Summary of project portfolio accounts.`,
  searchable: true,
  columns: [$localize`Chart of Account`, $localize`Currency`, $localize`Amount`],
  rows: [
    [$localize`4101 · Project Contract Revenue`, 'IDR', '12,480,000,000'],
    [$localize`5101 · Project Materials`, 'IDR', '4,685,000,000'],
    [$localize`5102 · Direct Labour`, 'IDR', '2,160,000,000'],
    [$localize`5103 · Subcontractors`, 'IDR', '1,875,000,000'],
    [$localize`5104 · Equipment Rental & Mobilisation`, 'IDR', '745,000,000'],
    [$localize`1205 · Retention Receivable`, 'IDR', '624,000,000'],
  ],
  notes: [
    $localize`Revenue recognised based on work progress.`,
    $localize`Materials already used at project sites.`,
    $localize`Wages and overtime for field labour.`,
    $localize`Verified subcontractor work costs.`,
    $localize`Equipment rental and mobilisation to project sites.`,
    $localize`Customer retention due after the maintenance period.`,
  ],
};

const PRODUCTION_DETAIL: DemoTable = {
  title: $localize`Daily Production Detail by Manufacturing Order`,
  description: PRODUCT,
  columns: [$localize`Manufacturing Order`, $localize`Date`, $localize`Plan (pcs)`, $localize`Actual (pcs)`, $localize`Target`, $localize`Achievement`],
  rows: productionPlan.map((plan, i) => [
    `MO-1226-${108 + i}`,
    productionDates[i][1],
    number.format(plan),
    number.format(productionActual[i]),
    '100%',
    `${number.format(productionRates[i])}%`,
  ]),
};

export const FINANCE_POSITION: PositionGroup[] = [
  { label: $localize`Assets`, totalLabel: $localize`Total Assets`, amount: '22,800', accounts: [[$localize`Cash & Bank`, '6,720'], [$localize`Accounts Receivable`, '8,450'], [$localize`Inventory`, '4,800'], [$localize`Fixed Assets`, '2,830']] },
  { label: $localize`Liabilities`, totalLabel: $localize`Total Liabilities`, amount: '7,200', accounts: [[$localize`Accounts Payable`, '2,850'], [$localize`Tax Payable`, '450'], [$localize`Long-term Payable`, '3,900']] },
  { label: $localize`Equity`, totalLabel: $localize`Total Equity`, amount: '15,600', accounts: [[$localize`Capital`, '7,450'], [$localize`Retained Earnings`, '4,510'], [$localize`Current Earnings`, '3,640']] },
];

const PROJECT_STAGES: DemoStage[] = [
  { label: $localize`Total Project`, description: $localize`Total projects in the demo portfolio.` },
  { label: $localize`Project In Progress`, description: $localize`Work is still running, with cost and progress monitored per project.` },
  { label: $localize`Project Completed`, description: $localize`Work is complete and ready for billing.` },
  { label: $localize`Complete Project with Progress Billing`, description: $localize`Work is complete with progress invoices issued.` },
  { label: $localize`Completed Project with Full Billing`, description: $localize`Full billing issued; the project is awaiting closure.` },
  { label: $localize`Project Finished`, description: $localize`Administration, billing and project closure are complete.` },
];

/* ---------- Views ---------- */

export const DEMO_VIEWS: DemoView[] = [
  {
    key: 'dashboard',
    label: $localize`Executive`,
    glyph: '▦',
    title: $localize`Executive Dashboard`,
    description: $localize`Monitor sales, receivables, cash and operational performance.`,
    metrics: [
      { label: $localize`Accounts Receivable`, detail: $localize`Rp 1.10 bn past due` },
      { label: $localize`Invoices Due`, detail: $localize`Due in September` },
      { label: $localize`Sales Orders`, detail: $localize`September orders` },
      { label: $localize`Cash & Bank`, detail: $localize`Month-end projection Rp 5.15 bn` },
    ],
    chart: SALES_CHART,
    finance: true,
    tables: [BALANCE, BILLING],
  },
  {
    key: 'sales',
    label: $localize`Sales`,
    glyph: '↗',
    title: $localize`Sales Dashboard`,
    description: $localize`Monitor Sales Quotations (SQ), Sales Orders (SO), Delivery Orders (DO) and Invoices (INV).`,
    metrics: [
      { label: $localize`SQ Need to Running`, detail: $localize`Quotations awaiting activation` },
      { label: $localize`Outstanding SQ Against SO`, detail: $localize`Quotations not yet converted to orders` },
      { label: $localize`Outstanding SQ Against DO`, detail: $localize`Quotations not yet fulfilled by DO` },
      { label: $localize`Outstanding SO Against INV`, detail: $localize`Orders not yet fully invoiced` },
      { label: $localize`Outstanding DO Against INV`, detail: $localize`Deliveries not yet fully invoiced` },
      { label: $localize`SO Need to Confirm`, detail: $localize`Orders awaiting confirmation` },
      { label: $localize`SO Need to Running`, detail: $localize`Orders ready to process` },
      { label: $localize`Outstanding SO Against DO`, detail: $localize`Orders not yet fully delivered` },
    ],
    charts: [
      documentChart($localize`Number of SQ`, $localize`Sales Quotations`, '#1966bc', [38, 46, 42, 55, 59, 67]),
      documentChart($localize`Number of SO`, $localize`Sales Orders`, '#bd561f', [27, 35, 32, 44, 49, 54]),
    ],
    tables: [
      {
        title: $localize`Sales Order Pipeline`,
        columns: [$localize`Sales Order`, $localize`Amount`, $localize`Status`],
        rows: [
          ['SO-1226-034', $localize`Rp 420 million`, $localize`Ready to ship`],
          ['SO-1226-045', $localize`Rp 185 million`, $localize`Awaiting stock`],
          ['SO-1226-052', $localize`Rp 135 million`, $localize`Awaiting confirmation`],
        ],
        notes: [
          $localize`Goods allocated. Delivery scheduled for 21 December.`,
          $localize`One item is awaiting production output.`,
          $localize`The sales supervisor is reviewing the price.`,
        ],
      },
    ],
  },
  {
    key: 'procurement',
    label: $localize`Purchasing`,
    glyph: '▤',
    title: $localize`Purchasing Dashboard`,
    description: $localize`Monitor Material Purchase Requests (MPR), Purchase Orders (PO), Goods Receipts (GRN) and Supplier Invoices (SI).`,
    metrics: [
      { label: $localize`MPR Need to Running (GM)`, detail: $localize`Requests awaiting GM processing` },
      { label: $localize`Outstanding MPR Against PO`, detail: $localize`Requests not yet converted to PO` },
      { label: $localize`Outstanding MPR Against GRN`, detail: $localize`Requested goods not fully received` },
      { label: $localize`PO Need Running`, detail: $localize`POs awaiting activation` },
      { label: $localize`Outstanding PO Against GRN`, detail: $localize`POs not fully received` },
      { label: $localize`Outstanding PO Against SI`, detail: $localize`POs not fully invoiced by suppliers` },
      { label: $localize`SI Need to Confirm`, detail: $localize`Supplier invoices awaiting confirmation` },
      { label: $localize`SI Need to Running`, detail: $localize`Supplier invoices ready to process` },
    ],
    charts: [
      documentChart($localize`Number of MPR`, $localize`Material Purchase Requests`, '#1966bc', [37, 45, 41, 58, 53, 65]),
      documentChart($localize`Number of PO`, $localize`Purchase Orders`, '#bd561f', [26, 33, 35, 42, 46, 53]),
    ],
    tables: [
      {
        title: $localize`Purchase Order Monitor`,
        columns: [$localize`Purchase Order`, $localize`Supplier`, $localize`Status`],
        rows: [
          ['PO-1226-041', $localize`Vendor A`, $localize`Partially received`],
          ['PO-1226-048', $localize`Vendor B`, $localize`In transit`],
          ['PO-1226-053', $localize`Vendor C`, $localize`Awaiting approval`],
        ],
        notes: [
          $localize`600 of 1,000 units have been received.`,
          $localize`Estimated arrival 22 December.`,
          $localize`Prepared for production material procurement.`,
        ],
      },
    ],
  },
  {
    key: 'project',
    label: $localize`Project`,
    glyph: '▣',
    title: $localize`Project Dashboard`,
    description: $localize`Follow work status, progress billing and project closure.`,
    stages: PROJECT_STAGES,
    tables: [PROJECT_COA],
  },
  {
    key: 'inventory',
    label: $localize`Inventory`,
    glyph: '◇',
    title: $localize`Inventory & Warehouse`,
    description: $localize`Monitor stock value, minimum levels and transfers between warehouses.`,
    metrics: [
      { label: $localize`Inventory Value`, detail: $localize`All warehouses` },
      { label: $localize`Below Minimum`, detail: $localize`Needs replenishment` },
      { label: $localize`In-Transit Transfers`, detail: $localize`Between warehouses` },
    ],
    tables: [
      {
        title: $localize`Stock Availability`,
        columns: [$localize`Item`, $localize`Available stock`, $localize`Status`],
        rows: [
          [$localize`RM-010 · Resin`, $localize`180 kg`, $localize`Below minimum`],
          [$localize`FG-021 · Film`, $localize`1,280 rolls`, $localize`Available`],
          [$localize`PK-008 · Carton`, $localize`640 pcs`, $localize`Transfer in progress`],
        ],
        notes: [
          $localize`Minimum level is 250 kg in the raw material warehouse.`,
          $localize`800 rolls in Warehouse A and 480 rolls in Warehouse B.`,
          $localize`200 units are being moved to Warehouse B.`,
        ],
      },
    ],
  },
  {
    key: 'manufacturing',
    label: $localize`Manufacturing`,
    glyph: '▥',
    title: $localize`Manufacturing Dashboard`,
    description: $localize`Monitor daily target achievement and open the detail per Manufacturing Order.`,
    chart: PRODUCTION_CHART,
    tables: [
      PRODUCTION_DETAIL,
      {
        title: $localize`Production Order Monitor`,
        columns: [$localize`Manufacturing Order`, $localize`Progress`, $localize`Status`],
        rows: [
          ['MO-1226-108', $localize`2,554 / 2,700 pcs`, $localize`Completed`],
          ['MO-1226-116', $localize`2,465 / 2,500 pcs`, $localize`Completed`],
          ['MO-1226-122', $localize`2,875 / 2,650 pcs`, $localize`Completed`],
        ],
        notes: [
          $localize`Output has been handed over to Quality Control.`,
          $localize`Film Line 02 closed the order at 98.6% achievement.`,
          $localize`Production exceeded the plan by 225 pcs.`,
        ],
      },
    ],
  },
  {
    key: 'finance',
    label: $localize`Finance`,
    glyph: '◫',
    title: $localize`Finance`,
    description: $localize`View the financial position, cash balances and customer receipts.`,
    metrics: [
      { label: $localize`Total Assets`, detail: $localize`Sample financial position` },
      { label: $localize`Total Liabilities`, detail: $localize`Sample financial position` },
      { label: $localize`Total Equity`, detail: $localize`Sample financial position` },
    ],
    finance: true,
    tables: [BALANCE, BILLING],
  },
];

/* ---------- Drill-down registers ---------- */

function buildDrills(): Map<string, DrillEntry> {
  const drills = new Map<string, DrillEntry>();

  function register(
    label: string,
    columns: string[],
    rows: string[][],
    opts: { total?: number; money?: boolean; unit?: string; footer?: (string | null)[] } = {},
  ) {
    const { total = rows.length, money = false, unit = '', footer = [] } = opts;
    const value = money
      ? inBillions(total / 1000)
      : number.format(total) + (unit ? ` ${unit}` : '');
    drills.set(label, { label, columns, rows, value, footer, total: money ? asRupiah(total) : value });
  }

  // [customer, past due, due in September, after September]
  const receivables: [string, number, number, number][] = [
    [$localize`PT Laut Biru`, 420, 590, 1340],
    [$localize`PT Bintang Fabrikasi`, 280, 470, 1270],
    [$localize`PT Garda Distribusi`, 180, 360, 990],
    [$localize`PT Reka Persada`, 140, 300, 810],
    [$localize`PT Nusa Logistik`, 80, 220, 560],
    [$localize`PT Karya Sentosa`, 0, 160, 280],
  ];
  const arTotals = [1, 2, 3].map((i) => totalOf(receivables.map((row) => row[i] as number)));
  const arTotal = totalOf(arTotals);
  register(
    $localize`Accounts Receivable`,
    [$localize`Customer`, $localize`Past due`, $localize`Due in September`, $localize`After September`, $localize`Receivable balance`],
    receivables.map(([customer, ...amounts]) => [customer, ...amounts.map(asRupiah), asRupiah(totalOf(amounts))]),
    { total: arTotal, money: true, footer: [...arTotals, arTotal].map(asRupiah) },
  );
  register(
    $localize`Invoices Due`,
    [$localize`Invoice`, $localize`Customer`, $localize`Due date`, $localize`Receivable balance`],
    receivables.map(([customer, , due], i) => [`INV-0926-${101 + i}`, customer, $localize`${5 + i * 4}:day: Sep 2026`, asRupiah(due)]),
    { total: arTotals[1], money: true, footer: [null, null, asRupiah(arTotals[1])] },
  );

  const septemberOrders: [string, number][] = [
    [$localize`PT Laut Biru`, 1280], [$localize`PT Bintang Fabrikasi`, 1050], [$localize`PT Garda Distribusi`, 975],
    [$localize`PT Reka Persada`, 860], [$localize`PT Nusa Logistik`, 695], [$localize`PT Karya Sentosa`, 540], [$localize`PT Lintas Niaga`, 400],
  ];
  const orderTotal = totalOf(septemberOrders.map(([, v]) => v));
  register(
    $localize`Sales Orders`,
    [$localize`Sales Order`, $localize`Customer`, $localize`Date`, $localize`Order value`],
    septemberOrders.map(([customer, amount], i) => [`SO-0926-${34 + i}`, customer, $localize`${3 + i * 4}:day: Sep 2026`, asRupiah(amount)]),
    { total: orderTotal, money: true, footer: [null, null, asRupiah(orderTotal)] },
  );

  const cashAccounts: [string, number, number][] = [
    [$localize`1101 · Operating Bank`, 5000, 3880],
    [$localize`1102 · Payroll Bank`, 1450, 1050],
    [$localize`1001 · Petty Cash`, 270, 220],
  ];
  const cashTotals = [1, 2].map((i) => totalOf(cashAccounts.map((row) => row[i] as number)));
  register(
    $localize`Cash & Bank`,
    [$localize`Account`, $localize`Current balance`, $localize`Month-end projection`],
    cashAccounts.map(([account, current, forecast]) => [account, asRupiah(current), asRupiah(forecast)]),
    { total: cashTotals[0], money: true, footer: cashTotals.map(asRupiah) },
  );

  const vendorNames = [$localize`PT Teknik Prima`, $localize`PT Sentra Bahan`, $localize`PT Pilar Industri`, $localize`PT Mitra Kemasan`, $localize`PT Logam Makmur`];
  const queueCounts: Record<string, number> = {
    [$localize`SQ Need to Running`]: 12, [$localize`Outstanding SQ Against SO`]: 18, [$localize`Outstanding SQ Against DO`]: 11,
    [$localize`Outstanding SO Against INV`]: 14, [$localize`Outstanding DO Against INV`]: 9, [$localize`SO Need to Confirm`]: 7,
    [$localize`SO Need to Running`]: 8, [$localize`Outstanding SO Against DO`]: 16,
    [$localize`MPR Need to Running (GM)`]: 8, [$localize`Outstanding MPR Against PO`]: 14, [$localize`Outstanding MPR Against GRN`]: 19,
    [$localize`PO Need Running`]: 7, [$localize`Outstanding PO Against GRN`]: 16, [$localize`Outstanding PO Against SI`]: 11,
    [$localize`SI Need to Confirm`]: 6, [$localize`SI Need to Running`]: 9,
  };
  function registerQueues(metrics: DemoMetric[], queues: [string, number][], party: string, names: string[]) {
    metrics.forEach(({ label, detail }, index) => {
      const [prefix, first] = queues[index];
      const rows = Array.from({ length: queueCounts[label] }, (_, row) => [
        `${prefix}-1226-${String(first + row).padStart(3, '0')}`,
        names[(row + index) % names.length],
        $localize`${2 + row}:day: Dec 2026`,
        detail,
      ]);
      register(label, [$localize`Document`, party, $localize`Date`, $localize`Status`], rows);
    });
  }
  const view = (key: string) => DEMO_VIEWS.find((v) => v.key === key)!;
  registerQueues(
    view('sales').metrics!,
    [['SQ', 10], ['SQ', 30], ['SQ', 50], ['SO', 60], ['DO', 20], ['SO', 80], ['SO', 90], ['SO', 100]],
    $localize`Customer`,
    septemberOrders.map(([customer]) => customer),
  );
  registerQueues(
    view('procurement').metrics!,
    [['MPR', 10], ['MPR', 25], ['MPR', 40], ['PO', 20], ['PO', 35], ['PO', 55], ['SI', 15], ['SI', 25]],
    $localize`Supplier`,
    vendorNames,
  );

  const warehouseStock: [string, number][] = [[$localize`Warehouse A`, 2110], [$localize`Warehouse B`, 1430], [$localize`Raw Material Warehouse`, 960], [$localize`Transit Warehouse`, 300]];
  const stockTotal = totalOf(warehouseStock.map(([, v]) => v));
  register($localize`Inventory Value`, [$localize`Warehouse`, $localize`Stock value`], warehouseStock.map(([name, value]) => [name, asRupiah(value)]),
    { total: stockTotal, money: true, footer: [asRupiah(stockTotal)] });

  const stockAlerts: [string, number, number, string][] = [
    [$localize`RM-010 · Resin`, 180, 250, 'kg'], [$localize`RM-016 · Black Pigment`, 30, 50, 'kg'],
    [$localize`RM-031 · HDPE Resin`, 230, 325, 'kg'], [$localize`RM-045 · Blue Ink`, 60, 100, 'kg'],
    [$localize`PK-011 · Label Roll`, 90, 140, $localize`rolls`], [$localize`PK-013 · Roll Core`, 120, 200, $localize`pcs`],
    [$localize`PK-014 · Premium Carton`, 180, 250, $localize`pcs`], [$localize`PK-019 · Stretch Wrap`, 45, 80, $localize`rolls`],
    [$localize`FG-026 · Natural Film`, 84, 110, $localize`rolls`], [$localize`FG-040 · Blue Film`, 35, 75, $localize`rolls`],
    [$localize`FG-055 · PE Film 35`, 60, 100, $localize`rolls`], [$localize`FG-061 · PE Film 50`, 77, 90, $localize`rolls`],
  ];
  register($localize`Below Minimum`, [$localize`Item`, $localize`Available stock`, $localize`Minimum level`],
    stockAlerts.map(([item, available, minimum, unit]) => [item, `${available} ${unit}`, `${minimum} ${unit}`]), { unit: 'SKU' });
  register($localize`In-Transit Transfers`, [$localize`Document`, $localize`Item`, $localize`From warehouse`, $localize`To warehouse`, $localize`Quantity`], [
    ['TR-1226-012', $localize`PK-008 · Carton`, $localize`Warehouse A`, $localize`Warehouse B`, $localize`200 pcs`],
    ['TR-1226-018', $localize`FG-021 · Film`, $localize`Warehouse B`, $localize`Transit Warehouse`, $localize`80 rolls`],
    ['TR-1226-024', $localize`RM-010 · Resin`, $localize`Raw Material Warehouse`, $localize`Warehouse A`, $localize`95 kg`],
  ]);

  for (const { totalLabel, accounts } of FINANCE_POSITION) {
    const rows = accounts.map(([account, amount]) => [account, Number(amount.replaceAll(',', ''))] as const);
    const total = totalOf(rows.map(([, v]) => v));
    register(totalLabel, [$localize`Chart of Account`, $localize`Balance`], rows.map(([account, v]) => [account, asRupiah(v)]),
      { total, money: true, footer: [asRupiah(total)] });
  }

  const projectNames = [$localize`East Shipyard`, $localize`Main Warehouse`, $localize`Utility Installation`, $localize`Pier 03`, $localize`Packaging Line`,
    $localize`Production Panel`, $localize`Cold Storage Facility`, $localize`Pipeline Route`, $localize`Operations Office`, $localize`Water Tank`, $localize`Central Workshop`];
  const projectRows = projectNames
    .concat(projectNames.map((n) => `${n} II`), projectNames.slice(0, 10).map((n) => `${n} III`))
    .map((name, i) => [
      `PRJ-26-${String(i + 1).padStart(3, '0')}`,
      name,
      i < 16 ? $localize`Project In Progress`
        : i < 20 ? $localize`Complete Project with Progress Billing`
        : i < 23 ? $localize`Completed Project with Full Billing`
        : i < 25 ? $localize`Project Finished`
        : $localize`Planned`,
    ]);
  for (const { label } of PROJECT_STAGES) {
    const rows = label === $localize`Total Project` ? projectRows
      : label === $localize`Project Completed` ? projectRows.slice(16, 23)
      : projectRows.filter((row) => row[2] === label);
    register(label, [$localize`Project code`, $localize`Project name`, $localize`Status`], rows);
  }

  return drills;
}

export const DEMO_DRILLS = buildDrills();
