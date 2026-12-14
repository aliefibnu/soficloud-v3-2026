import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/cash-bank';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-cash-coin', title: $localize`Petty Cash`, text: $localize`Record daily cash and bank expenses` },
  { icon: 'bi-receipt-cutoff', title: $localize`Billing Payment & Receipt`, text: $localize`Settle payables and receivables` },
  { icon: 'bi-journal-check', title: $localize`Cheques & Giro`, text: $localize`Issue and track post-dated payments` },
  { icon: 'bi-arrow-left-right', title: $localize`Bank Reconciliation`, text: $localize`Match system balances to bank statements` },
  { icon: 'bi-graph-up', title: $localize`Cash Flow Statement`, text: $localize`See where cash comes from and goes` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-wallet2',
    title: $localize`Complete Cash & Bank Features`,
    text: $localize`Manage petty cash, pay and receive payables and receivables through billing payments and receipts, issue cheques and post-dated giro, and reconcile system bank balances with your bank statements.`,
    image: `${IMG}/cash-bank-feature.png`,
  },
  {
    icon: 'bi-calendar-check',
    title: $localize`Giro Status Monitoring`,
    text: $localize`Post-dated giro are non-cash payments with a maturity date after the issue date. A dedicated module helps you control their due dates and disbursement.`,
    image: `${IMG}/monitoring-giro.png`,
  },
  {
    icon: 'bi-arrow-left-right',
    title: $localize`Bank Reconciliation`,
    text: $localize`Match the balances in your accounting records with your bank statement. Reconciling at the end of every accounting period helps prevent misuse of funds and recording errors on either side.`,
    image: `${IMG}/recon-bank.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'cash-expense',
    label: $localize`Cash & Bank Expenses`,
    title: $localize`Record Cash Expenses More Easily.`,
    accent: $localize`More Easily`,
    image: `${IMG}/pencatatan-kas-pengeluaran.png`,
    points: [
      {
        title: $localize`Simple Data Entry`,
        text: $localize`One-sided entry makes recording daily cash and bank outflows easy. The form header holds the cash or bank account being used (credit), and the details hold the expense accounts (debit), so even users without an accounting background can record them.`,
      },
      {
        title: $localize`Receipts and Journal Vouchers`,
        text: $localize`The system automatically prepares a Cash/Bank Payment Receipt and a Journal Voucher for every transaction. Foreign currency transactions can use the daily exchange rate or a special rate for that transaction only.`,
      },
    ],
  },
  {
    id: 'billing-payment',
    label: $localize`Billing Payment`,
    title: $localize`Pay Supplier Invoices With Billing Payment.`,
    accent: $localize`Billing Payment`,
    icon: 'bi-receipt-cutoff',
    points: [
      {
        title: $localize`Full, Partial or Multiple Invoice Payments`,
        text: $localize`Unpaid (outstanding) invoices appear automatically in the Billing Payment form by supplier. Pay an invoice in part, or several invoices at once, including PPh 23 withholding or extra discounts and fees when needed.`,
      },
      {
        title: $localize`Print Receipts and Journal Vouchers`,
        text: $localize`Print payment receipts and journal vouchers for complete records. Pay by cash, bank, cheque, giro, or a combination of several accounts at once.`,
      },
    ],
  },
  {
    id: 'cash-flow',
    label: $localize`Cash Flow Statement`,
    title: $localize`Understand Your Cash Flow.`,
    accent: $localize`Cash Flow`,
    image: `${IMG}/cash-flow-stt.png`,
    points: [
      {
        title: $localize`A View of Real Cash Activity`,
        text: $localize`The Cash Flow Statement shows how the company receives and uses cash across operating, investing and financing activities.`,
      },
      {
        title: $localize`Positive and Negative Cash Flow`,
        text: $localize`Positive operating cash flow lets the company pay debts and dividends or fund growth and investment. Negative operating cash flow means operations are not generating enough cash and other sources are needed. Use the Cash Flow report to analyze your business in depth.`,
      },
    ],
  },
];

export const CASH_BANK_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`CASH, CHEQUE & BANK`,
    title: $localize`Effective Internal Control`,
    titleAccent: $localize`Over Cash and Bank.`,
    description:
      $localize`Cash and bank are your company's most liquid assets, used for daily operations and to pay obligations. SOFICloud keeps every cash and bank transaction organized and under control.`,
  },
  flow: { title: $localize`Cash & bank in SOFICloud`, steps: FLOW_STEPS },
  highlights: { title: $localize`Every Cash and Bank Process in One Place.`, items: HIGHLIGHTS },
  details: DETAILS,
};
