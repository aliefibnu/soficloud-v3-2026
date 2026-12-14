import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/ar-ap';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-receipt', title: $localize`Invoice`, text: $localize`Issue receivables and record payables` },
  { icon: 'bi-patch-check', title: $localize`Authorization & Verification`, text: $localize`Approve and verify every invoice` },
  { icon: 'bi-hourglass-split', title: $localize`Aging & Due Dates`, text: $localize`Track due and overdue invoices` },
  { icon: 'bi-cash-stack', title: $localize`Payment`, text: $localize`Full or partial settlement` },
  { icon: 'bi-file-earmark-text', title: $localize`Reporting`, text: $localize`Statements of account and analysis` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-graph-up',
    title: $localize`Receivable & Payable Analysis`,
    text: $localize`Receivables and payables drive your cash flow. Managing due dates and billing projections well has a significant impact on the cash available for operations.`,
    image: `${IMG}/carousel-ar-ap-1.png`,
  },
  {
    icon: 'bi-shield-check',
    title: $localize`Fewer Errors and Less Fraud`,
    text: $localize`With many invoices, some get forgotten, are not paid in full, or are never issued. SOFICloud makes receivable and payable management professional and accurate.`,
    image: `${IMG}/carousel-ar-ap-2.png`,
  },
  {
    icon: 'bi-speedometer2',
    title: $localize`Online Dashboard Monitoring`,
    text: $localize`Monitor receivables and payables on the dashboard, as a summary or in detail per customer or supplier.`,
    image: `${IMG}/carousel-ar-ap-3.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'aging-analysis',
    label: $localize`AR & AP Aging Analysis`,
    title: $localize`See Every Invoice by Age.`,
    accent: $localize`by Age`,
    image: `${IMG}/ar-ap-aging-analysis.png`,
    points: [
      {
        title: $localize`Set Payment Terms as Needed`,
        text: $localize`Payment terms on a sales invoice are the agreement between seller and buyer. Define receivable aging brackets to analyze and monitor them.`,
      },
      {
        title: $localize`Reports by Invoice Age`,
        text: $localize`The Aging Analysis report groups invoices by age since issue or age since due date, whichever you choose, and also groups invoices that are not yet due.`,
      },
    ],
  },
  {
    id: 'paid-invoice',
    label: $localize`Paid Invoice Report`,
    title: $localize`Know Which Invoices Have Been Paid.`,
    accent: $localize`Have Been Paid`,
    image: `${IMG}/ar-paid-ivo.png`,
    points: [
      {
        title: $localize`Paid Invoice Summary`,
        text: $localize`The Paid Invoice report shows which invoices were paid in a given period, with complete information per customer or supplier.`,
      },
      {
        title: $localize`Full and Partial Payments`,
        text: $localize`Invoices can be paid in full or in any number of partial payments. Filter the report to see which invoices are fully paid and which are partially paid.`,
      },
    ],
  },
  {
    id: 'due-overdue',
    label: $localize`Due & Overdue Invoices`,
    title: $localize`Collect Receivables on Time.`,
    accent: $localize`on Time`,
    image: `${IMG}/due-over-ivo.png`,
    points: [
      {
        title: $localize`Receivables Due Today`,
        text: $localize`Help your accounting team collect from customers with reports of invoices due in any period you choose.`,
      },
      {
        title: $localize`Overdue Receivables Analysis`,
        text: $localize`See which invoices are past due and by how long, so your team can prioritize follow-up with the customers that need it most.`,
      },
    ],
  },
  {
    id: 'statement-of-account',
    label: $localize`Statement of Account`,
    title: $localize`A Clear Statement for Every Customer.`,
    accent: $localize`Every Customer`,
    image: `${IMG}/stt-of-acc.png`,
    points: [
      {
        title: $localize`Customer Account Book`,
        text: $localize`The Statement of Account is the customer's receivable ledger, showing every new charge and settlement in detail along with other key information.`,
      },
      {
        title: $localize`A Tool for Verification`,
        text: $localize`Customers use the Statement of Account to check billed and paid invoices against their own records.`,
      },
    ],
  },
  {
    id: 'ar-credit-note',
    label: $localize`AR Credit Note`,
    title: $localize`Handle Returns and Price Credits.`,
    accent: $localize`Returns and Price Credits`,
    image: `${IMG}/arcn.png`,
    points: [
      {
        title: $localize`Accounts Receivable Deductions`,
        text: $localize`An AR Credit Note (ARCN) processes returned goods or gives a price credit after an invoice has been issued.`,
      },
      {
        title: $localize`Record Product or Service Issues`,
        text: $localize`Customer complaints about wrong specifications or damaged products are processed as returns, followed by an AR Credit Note.`,
      },
    ],
  },
];

export const AR_AP_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`ACCOUNTS RECEIVABLE & PAYABLE`,
    title: $localize`Manage Receivables and Payables`,
    titleAccent: $localize`With Clear Cash Flow Visibility.`,
    description:
      $localize`The SOFICloud receivables and payables module makes managing invoices simpler and more accurate, from issuing and authorizing to verification, payment and complete reporting.`,
  },
  flow: { title: $localize`The AR & AP cycle`, steps: FLOW_STEPS },
  highlights: { title: $localize`Stay on Top of What You Owe and Are Owed.`, items: HIGHLIGHTS },
  details: DETAILS,
};
