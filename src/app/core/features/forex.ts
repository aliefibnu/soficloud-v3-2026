import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/forex';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-currency-exchange', title: $localize`Exchange Rates`, text: $localize`Enter daily and closing rates` },
  { icon: 'bi-check2-square', title: $localize`Post Realized`, text: $localize`Gains and losses on paid invoices` },
  { icon: 'bi-arrow-repeat', title: $localize`Post Unrealized`, text: $localize`Revalue open balances at period end` },
  { icon: 'bi-arrow-counterclockwise', title: $localize`Post Forex Reversal`, text: $localize`Reverse revaluation next period` },
  { icon: 'bi-file-earmark-bar-graph', title: $localize`Forex Report`, text: $localize`Detailed gain and loss report` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-lightning-charge',
    title: $localize`Automatic Calculations & Journals`,
    text: $localize`Enter daily exchange rates and the closing rate, and the system calculates realized and unrealized (revaluation) differences, then journalizes each account or paid invoice automatically.`,
    image: `${IMG}/carousel-forgainloss-1.png`,
  },
  {
    icon: 'bi-file-earmark-bar-graph',
    title: $localize`Complete Forex Gain (Loss) Report`,
    text: $localize`See forex gains and losses by account category and calculation type. Paid receivables and payables appear as realized, detailed per invoice; other accounts appear as revaluation (unrealized).`,
    image: `${IMG}/carousel-forgainloss-2.png`,
  },
  {
    icon: 'bi-globe2',
    title: $localize`Multi Currency & Home Currency`,
    text: $localize`Record transactions in any currency. For financial reporting, Multi Home Currency lets you report in more than one base currency.`,
    image: `${IMG}/carousel-forgainloss-3.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'forex-setup',
    label: $localize`Chart of Accounts Setup`,
    title: $localize`Set Up Forex Gain (Loss) Accounts.`,
    accent: $localize`Forex Gain (Loss)`,
    image: `${IMG}/forgainloss-forexgain.png`,
    points: [
      {
        title: $localize`Choose Which Accounts Are Revalued`,
        text: $localize`Enable automatic forex gain (loss) calculation on exactly the accounts your company needs, directly in the Chart of Accounts.`,
      },
      {
        title: $localize`Separate Accounts for Realized and Unrealized Results`,
        text: $localize`Split the results across up to 4 holding accounts: Revaluation Gain, Revaluation Loss, Realized Gain and Realized Loss.`,
      },
    ],
  },
  {
    id: 'forex-reversal',
    label: $localize`Post Forex Reversal`,
    title: $localize`Reverse Unrealized Revaluation Automatically.`,
    accent: $localize`Unrealized Revaluation`,
    image: `${IMG}/forgainloss-revaluation.png`,
    points: [
      {
        title: $localize`Calculate This Period, Reverse Next Period`,
        text: $localize`For revaluation (unrealized) calculations, the system records the gain or loss in the current period and can reverse it in the next one.`,
      },
      {
        title: $localize`Reverse at Period End`,
        text: $localize`Run Post Forex Reversal when you close the books, and the system creates reversing journals in the next period for every revaluation it has posted.`,
      },
    ],
  },
  {
    id: 'forex-method',
    label: $localize`Flexible Methods`,
    title: $localize`Choose Your Forex Gain (Loss) Method.`,
    accent: $localize`Forex Gain (Loss) Method`,
    image: `${IMG}/forgainloss-flexibelitas.png`,
    points: [
      {
        title: $localize`Realized Only`,
        text: $localize`If you only need realized gains and losses for AR and AP, just run Post Realized.`,
      },
      {
        title: $localize`Realized and Unrealized`,
        text: $localize`For a complete calculation, post both realized and unrealized (revaluation) at the end of each accounting period.`,
      },
      {
        title: $localize`Realized, Unrealized and Reversal`,
        text: $localize`If unrealized results need to be reversed, add Post Reversal Unrealized at the end of the period.`,
      },
    ],
  },
];

export const FOREX_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`FOREX GAIN OR LOSS`,
    title: $localize`Calculate and Journal Exchange Differences`,
    titleAccent: $localize`Automatically.`,
    description:
      $localize`SOFICloud compares the exchange rate on each transaction with the rate at payment, then calculates and journals realized and revaluation gains and losses for every invoice and account that needs it.`,
  },
  flow: { title: $localize`Forex in SOFICloud`, steps: FLOW_STEPS },
  highlights: { title: $localize`Accurate Results for Every Currency.`, items: HIGHLIGHTS },
  details: DETAILS,
};
