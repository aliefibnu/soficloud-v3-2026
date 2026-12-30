import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

/*
 * soficloud.com/service-companies has only a title, so this page is assembled
 * from capabilities already described on the feature pages, reusing their
 * screenshots. Review with the product team before publishing.
 */

const DETAILS: FeatureDetail[] = [
  {
    id: 'cost-center',
    label: $localize`Cost Centers`,
    title: $localize`See Costs by Division and Department.`,
    accent: $localize`by Division and Department`,
    image: 'images/transaction-analysis/cost-centre.png',
    points: [
      {
        title: $localize`Know Where Every Cost Comes From`,
        text: $localize`Break expense accounts down by division or department to see exactly which part of the business each cost belongs to.`,
      },
      {
        title: $localize`Subsidiary Ledger by Cost Center`,
        text: $localize`Link cost centers to your chart of accounts and choose which accounts use them, for detailed Subsidiary Ledger and transaction reports.`,
      },
    ],
  },
  {
    id: 'receivables',
    label: $localize`Accounts Receivable`,
    title: $localize`Bill Clients and Collect on Time.`,
    accent: $localize`Collect on Time`,
    image: 'images/ar-ap/due-over-ivo.png',
    points: [
      {
        title: $localize`Due and Overdue Invoices`,
        text: $localize`See which client invoices are due in any period and which are overdue, so your team can follow up promptly.`,
      },
      {
        title: $localize`Aging and Statements of Account`,
        text: $localize`Group invoices by age, and send clients a Statement of Account to check what has been billed and paid.`,
      },
    ],
  },
  {
    id: 'recurring-journal',
    label: $localize`Recurring Journal`,
    title: $localize`Automate Recurring Month-End Entries.`,
    accent: $localize`Recurring Month-End Entries`,
    image: 'images/recurring-journal/detail-03-auto-recurring.svg',
    points: [
      {
        title: $localize`Never Miss an Adjustment`,
        text: $localize`Prepare recurring adjustments such as prepaid expenses, accruals and unearned revenue once, then post them all with Auto Journal Recurring when you close the month.`,
      },
      {
        title: $localize`Template Journals`,
        text: $localize`Save frequent transactions as templates and reuse them instead of entering them again.`,
      },
    ],
  },
  {
    id: 'cash-bank',
    label: $localize`Cash & Bank`,
    title: $localize`Keep Cash and Bank Under Control.`,
    accent: $localize`Under Control`,
    image: 'images/cash-bank/pencatatan-kas-pengeluaran.png',
    points: [
      {
        title: $localize`Simple Expense Recording`,
        text: $localize`Record daily cash and bank expenses with one-sided entry, with receipts and journal vouchers prepared automatically.`,
      },
      {
        title: $localize`Supplier Payments and Reconciliation`,
        text: $localize`Pay one or many supplier invoices at once, in full or in part, and reconcile your bank balances every period.`,
      },
    ],
  },
  {
    id: 'multi-currency',
    label: $localize`Multi Currency`,
    title: $localize`Serve Clients in Any Currency.`,
    accent: $localize`Any Currency`,
    image: 'images/forex/carousel-forgainloss-3.png',
    points: [
      {
        title: $localize`Multi Currency Transactions`,
        text: $localize`Record transactions in multiple currencies, with Multi Home Currency for reporting in more than one base currency.`,
      },
      {
        title: $localize`Automatic Forex Gain or Loss`,
        text: $localize`Realized and unrealized exchange differences are calculated and journaled automatically.`,
      },
    ],
  },
  {
    id: 'financial-reports',
    label: $localize`Financial Reports`,
    title: $localize`Accurate Reports for Better Decisions.`,
    accent: $localize`Better Decisions`,
    image: 'images/transaction-analysis/financial-report-3.png',
    points: [],
    list: [
      { title: $localize`Income Statement`, text: '' },
      { title: $localize`Balance Sheet`, text: '' },
      { title: $localize`Cash Flow Statement`, text: '' },
      { title: $localize`Ratio Analysis`, text: '' },
      { title: $localize`Budget Comparison`, text: '' },
      { title: $localize`Export`, text: $localize`to Excel / PDF` },
    ],
  },
];

export const SERVICES_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`SOFICLOUD FOR SERVICE COMPANIES`,
    title: $localize`Run Your Service Business`,
    titleAccent: $localize`With Clear Financial Control.`,
    description:
      $localize`Track costs by division and department, bill clients and collect on time, automate month-end entries and work in multiple currencies, all with accurate financial reports.`,
  },
  flow: {
    title: $localize`Services in SOFICloud`,
    steps: [
      { icon: 'bi-diagram-3', title: $localize`Cost Centers`, text: $localize`Costs by division and department` },
      { icon: 'bi-receipt', title: $localize`Client Billing`, text: $localize`Invoices, aging and statements` },
      { icon: 'bi-cash-coin', title: $localize`Cash & Bank`, text: $localize`Expenses, payments and reconciliation` },
      { icon: 'bi-arrow-repeat', title: $localize`Month-End`, text: $localize`Recurring journals, posted automatically` },
      { icon: 'bi-bar-chart-line', title: $localize`Reporting`, text: $localize`Financial statements and analysis` },
    ],
  },
  related: {
    title: $localize`Features Service Companies Rely On.`,
    routes: [
      '/features/ar-ap-module',
      '/features/cash-bank',
      '/features/recurring-journal',
      '/features/forex-gain-loss',
      '/features/accounting-process',
      '/features/transaction-analysis-report',
    ],
  },
  details: DETAILS,
};
