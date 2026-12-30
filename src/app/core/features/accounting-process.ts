import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/accounting-process';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-diagram-2', title: $localize`CoA Mapping`, text: $localize`Map accounts once on every master` },
  { icon: 'bi-lightning-charge', title: $localize`Automatic Journals`, text: $localize`Created from every transaction` },
  { icon: 'bi-calendar2-check', title: $localize`Month-End Posting`, text: $localize`Depreciation, recurring and forex` },
  { icon: 'bi-file-earmark-bar-graph', title: $localize`Financial Statements`, text: $localize`Ledger, trial balance and reports` },
  { icon: 'bi-lock', title: $localize`Period Control`, text: $localize`Lock closed periods` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-diagram-2',
    title: $localize`CoA Mapping & Auto Journal`,
    text: $localize`Define account mapping on every product master. The system shows which accounts you need to complete, then creates accounting journals automatically, reducing journal errors and saving time.`,
    image: `${IMG}/coa-mapping.png`,
  },
  {
    icon: 'bi-printer',
    title: $localize`Print Journal Vouchers`,
    text: $localize`Every accounting transaction has a Journal Voucher to make sure it is classified and journalized correctly. It is also the source document for posting to the general ledger and the trial balance.`,
    image: `${IMG}/journal-voucher.png`,
  },
  {
    icon: 'bi-calendar-range',
    title: $localize`Custom Accounting Periods`,
    text: $localize`The accounting period is the time span used to complete financial statements for stakeholders. Define your own accounting periods or follow the calendar.`,
    image: `${IMG}/custom-period.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'month-end-closing',
    label: $localize`Month-End Closing`,
    title: $localize`One Step to Your Financial Reports.`,
    accent: $localize`Financial Reports`,
    intro:
      $localize`Close the monthly books to post all accounting transactions. The system prepares journals, ledgers, the trial balance and all financial statements quickly and accurately. Most of the work is automatic; your job is to make sure all data has been entered correctly.`,
    image: `${IMG}/detail-01-month-end-closing.svg`,
    points: [],
    list: [
      { title: $localize`CoA Mapping`, text: $localize`& auto journal` },
      { title: $localize`Auto Journal depreciation`, text: '' },
      { title: $localize`Auto Journal recurring`, text: '' },
      { title: $localize`Post Forex realized`, text: '' },
      { title: $localize`Post Forex unrealized`, text: '' },
      { title: $localize`Post Monthly`, text: $localize`profit and loss` },
      { title: $localize`End of Period closing`, text: '' },
    ],
  },
  {
    id: 'period-control',
    label: $localize`Period Control`,
    title: $localize`Protect Closed Accounting Periods.`,
    accent: $localize`Closed Accounting Periods`,
    image: `${IMG}/detail-02-period-control.svg`,
    points: [
      {
        title: $localize`Closing the Books`,
        text: $localize`Closing the books carries the period's balances forward to the next period, calculates profit or loss and moves it to current earnings on the balance sheet, along with the other steps needed to prepare financial statements.`,
      },
      {
        title: $localize`Lock Closed Periods to Protect Your Data`,
        text: $localize`Closing produces the Balance Sheet, Profit and Loss, Cost of Goods Sold, Cash Flow Statement and Statement of Changes in Equity. Once these reports are shared with stakeholders, lock the period so the data stays consistent and your reports stay credible.`,
      },
    ],
  },
  {
    id: 'journal-type',
    label: $localize`Journal Types`,
    title: $localize`Classify Transactions With Journal Types.`,
    accent: $localize`Journal Types`,
    image: `${IMG}/detail-03-journal-type.svg`,
    points: [
      {
        title: $localize`5 Main Journal Types`,
        text: $localize`SOFICloud includes the 5 standard journals: Sales, Cash Receipts, Purchases, Cash Disbursements and General Journal. Add more journal types as your company needs.`,
      },
      {
        title: $localize`Reporting by Journal Type`,
        text: $localize`Each journal type has its own report and automatic sequential numbering. The Journal Listing is sorted by journal type and can be filtered as needed.`,
      },
    ],
  },
  {
    id: 'period-13',
    label: $localize`13th Period`,
    title: $localize`A 13th Accounting Period for Adjustments.`,
    accent: $localize`13th Accounting Period`,
    image: `${IMG}/detail-04-period-13.svg`,
    points: [
      {
        title: $localize`What Is the 13th Period?`,
        text: $localize`The 13th period is a separate, special period for transactions that do not belong in the regular periods 1 to 12.`,
      },
      {
        title: $localize`A Special Period for Adjustments`,
        text: $localize`Use it for auditor adjustments, so you can compare reports before and after the audit, or for tax fiscal corrections, so you can view both commercial and fiscal financial statements. Enable it in GL Month Definition.`,
      },
    ],
  },
];

export const ACCOUNTING_PROCESS_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`INTEGRATED ACCOUNTING PROCESS`,
    title: $localize`Accurate, Automatic Journals.`,
    titleAccent: $localize`Fewer Reporting Errors.`,
    description:
      $localize`SOFICloud journals every transaction automatically, so your ledgers, trial balance and financial statements are always accurate and ready. Close the month in one step and lock the period when you are done.`,
  },
  flow: { title: $localize`Automated accounting in SOFICloud`, steps: FLOW_STEPS },
  highlights: { title: $localize`Fully Integrated and Automated Accounting.`, items: HIGHLIGHTS },
  details: DETAILS,
};
