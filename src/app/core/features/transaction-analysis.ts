import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/transaction-analysis';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-pencil-square', title: $localize`Record Transactions`, text: $localize`Sales, purchasing, inventory and finance` },
  { icon: 'bi-arrow-repeat', title: $localize`Automatic Posting`, text: $localize`Posted to the General Ledger as you work` },
  { icon: 'bi-diagram-3', title: $localize`Chart of Accounts & Cost Centers`, text: $localize`Grouped by account, division and department` },
  { icon: 'bi-file-earmark-bar-graph', title: $localize`Reports & Dashboards`, text: $localize`Financial statements and analysis` },
  { icon: 'bi-lightbulb', title: $localize`Better Decisions`, text: $localize`Accurate information when you need it` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-speedometer2',
    title: $localize`Sales Information Dashboard`,
    text: $localize`Follow sales progress: how many quotations were issued this period and their value, how many became deals, and how many customer POs were received, all on an easy-to-read dashboard.`,
    image: `${IMG}/info-sales.png`,
  },
  {
    icon: 'bi-calendar3',
    title: $localize`Calendar Monitoring`,
    text: $localize`Quickly spot overdue Purchase Requests and Purchase Orders with receipts due, all laid out visually on a calendar.`,
    image: `${IMG}/calendar-monitoring.png`,
  },
  {
    icon: 'bi-file-earmark-spreadsheet',
    title: $localize`Complete Financial Reports`,
    text: $localize`Get the Balance Sheet, Profit and Loss, Cost of Goods Sold and Cash Flow automatically. Report Setup lets you build your own report formats, and Budgeting is built in.`,
    image: `${IMG}/financial-report.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'financial-statements',
    label: $localize`Financial Statements`,
    title: $localize`Complete Financial Statement Reports.`,
    accent: $localize`Financial Statement`,
    intro:
      $localize`Financial reports describe your company's condition, support performance evaluation and decisions, and show its credibility. SOFICloud provides complete financial reports with the analysis you need.`,
    image: `${IMG}/detail-01-financial-statements.svg`,
    points: [],
    list: [
      { title: $localize`Income Statement`, text: '' },
      { title: $localize`Balance Sheet`, text: '' },
      { title: $localize`Cost of Goods Sold`, text: '' },
      { title: $localize`Cash Flow Statement`, text: '' },
      { title: $localize`Monthly / Yearly analysis`, text: '' },
      { title: $localize`Ratio Analysis`, text: '' },
      { title: $localize`Budget Comparison`, text: '' },
      { title: $localize`Export`, text: $localize`to Excel / PDF` },
      { title: $localize`Report Setup`, text: $localize`for custom formats` },
    ],
  },
  {
    id: 'general-ledger',
    label: $localize`General Ledger`,
    title: $localize`Accurate General Ledger Reports.`,
    accent: $localize`General Ledger`,
    intro:
      $localize`Accounting transactions are presented completely and accurately in General Ledger reports, the basis for your financial statements. As transactions are recorded, the system posts them automatically and prepares the accounting reports you need.`,
    image: `${IMG}/detail-02-general-ledger.svg`,
    points: [],
    list: [
      { title: $localize`General Ledger`, text: $localize`(listing by CoA)` },
      { title: $localize`Accounts Receivable Subsidiary Ledger`, text: '' },
      { title: $localize`Accounts Payable Subsidiary Ledger`, text: '' },
      { title: $localize`Journal Listing`, text: '' },
      { title: $localize`Trial Balance`, text: '' },
      { title: $localize`Export`, text: $localize`to Excel / PDF` },
      { title: $localize`Access Rights`, text: $localize`set as needed` },
      { title: $localize`Report Setup`, text: $localize`for custom formats` },
    ],
  },
  {
    id: 'chart-of-accounts',
    label: $localize`Chart of Accounts`,
    title: $localize`Multi-Level Chart of Accounts.`,
    accent: $localize`Chart of Accounts`,
    image: `${IMG}/detail-03-chart-of-accounts.svg`,
    points: [
      {
        title: $localize`Flexible Account Structure`,
        text: $localize`The Chart of Accounts lists every account your company uses, so each transaction is identified and recorded quickly and grouped for easy analysis. It can be tailored to each company's needs.`,
      },
      {
        title: $localize`Up to 9 Levels`,
        text: $localize`Group data and analyze transactions in more detail with up to 9 account levels. Each account also has a header account to make the hierarchy clear.`,
      },
    ],
  },
  {
    id: 'cost-center',
    label: $localize`Cost Center`,
    title: $localize`Cost Centers by Division and Department.`,
    accent: $localize`Cost Centers`,
    image: `${IMG}/detail-04-cost-center.svg`,
    points: [
      {
        title: $localize`Deeper Cost Analysis`,
        text: $localize`A chart of accounts alone is often not enough. Break cost accounts down by division or department to see exactly where in the business each cost occurs, in more detail than general expenses.`,
      },
      {
        title: $localize`Subsidiary Ledger by Cost Center`,
        text: $localize`Register all your cost centers in the Division and Department module and link them directly to chart of account codes. Choose which accounts use divisions or departments to get more detailed Subsidiary Ledger and transaction reports.`,
      },
    ],
  },
];

export const TRANSACTION_ANALYSIS_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`TRANSACTION & FINANCIAL ANALYSIS`,
    title: $localize`Accurate Reports`,
    titleAccent: $localize`for Important Decisions.`,
    description:
      $localize`Every recorded transaction appears in fast, accurate analysis reports that help you make the right business decisions, with dashboards that make the data easy to understand.`,
  },
  flow: { title: $localize`From transaction to insight`, steps: FLOW_STEPS },
  highlights: { title: $localize`Information You Can Act On.`, items: HIGHLIGHTS },
  details: DETAILS,
};
