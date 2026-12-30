import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/recurring-journal';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-journal-plus', title: $localize`Prepare Recurring Journals`, text: $localize`Set up adjustments once` },
  { icon: 'bi-table', title: $localize`Amortization Schedule`, text: $localize`Track status every period` },
  { icon: 'bi-lightning-charge', title: $localize`Run Auto Journal`, text: $localize`Post them all at month end` },
  { icon: 'bi-list-check', title: $localize`Review in Journal Listing`, text: $localize`Check every adjustment` },
  { icon: 'bi-lock', title: $localize`Close the Period`, text: $localize`Nothing forgotten` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-arrow-repeat',
    title: $localize`Up-to-Date Balances`,
    text: $localize`At the end of each period, adjusting entries bring accounts such as accrued expenses, prepaid expenses and unearned revenue to their actual balances.`,
    image: `${IMG}/carousel-recjour-1.png`,
  },
  {
    icon: 'bi-layout-split',
    title: $localize`Separate Real and Nominal Accounts`,
    text: $localize`Adjusting journals split mixed accounts into real and nominal accounts. Recurring Journals reduce the risk of misstatements that cause problems when financial statements are validated.`,
    image: `${IMG}/carousel-recjour-2.png`,
  },
  {
    icon: 'bi-files',
    title: $localize`Template Journals`,
    text: $localize`Save frequently used transactions as templates and reuse them. Call up the template and change the amounts or descriptions instead of re-entering the same transaction.`,
    image: `${IMG}/carousel-recjour-3.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'amortization',
    label: $localize`Amortization`,
    title: $localize`Amortization Schedules and Transaction Rates.`,
    accent: $localize`Amortization Schedules`,
    image: `${IMG}/recjour-amortisasi.png`,
    points: [
      {
        title: $localize`Monitor Status Every Period`,
        text: $localize`An amortization schedule with its status makes it easy to follow adjusting journals in every accounting period.`,
      },
      {
        title: $localize`Change Rates When Needed`,
        text: $localize`If an adjusting journal uses a different exchange rate each month, update the rate on the recurring journal.`,
      },
    ],
  },
  {
    id: 'template-journal',
    label: $localize`Template Journal`,
    title: $localize`Save Journals as Templates.`,
    accent: $localize`Templates`,
    image: `${IMG}/recjour-template.png`,
    points: [
      {
        title: $localize`Create Journal Templates`,
        text: $localize`Mark any General Journal transaction as a template, ready to reuse in later periods.`,
      },
      {
        title: $localize`Reuse for Similar Transactions`,
        text: $localize`When creating a new transaction, call up a template and change what you need. It saves time and keeps entries consistent.`,
      },
    ],
  },
  {
    id: 'auto-recurring',
    label: $localize`Auto Journal Recurring`,
    title: $localize`Recurring Journals Posted Every Month.`,
    accent: $localize`Every Month`,
    image: `${IMG}/detail-03-auto-recurring.svg`,
    points: [
      {
        title: $localize`Automatic Monthly Journals`,
        text: $localize`When closing the month, run Auto Journal Recurring to post every recurring transaction you have prepared.`,
      },
      {
        title: $localize`Review Adjustments in the Journal Listing`,
        text: $localize`Recurring journals appear in the Transaction Listing by Journal report, so you can review every adjustment the company needs to record.`,
      },
    ],
  },
];

export const RECURRING_JOURNAL_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`RECURRING & TEMPLATE JOURNAL`,
    title: $localize`Close the Monthly Books`,
    titleAccent: $localize`With Automatic Adjustments.`,
    description:
      $localize`Recurring Journals remove the risk of forgetting an adjusting entry before you close the period. Prepare every recurring adjustment once, then just check that it posted when the period closes.`,
  },
  flow: { title: $localize`Recurring journals at month end`, steps: FLOW_STEPS },
  highlights: { title: $localize`Adjusting Entries Without the Repetition.`, items: HIGHLIGHTS },
  details: DETAILS,
};
