import { FeatureDetail, FeaturePageContent } from './feature-page';

/*
 * Sources: soficloud.com home ("Security, Authorization & Audit Trail" card; the
 * soficloud.com/security page itself repeats the Transaction Analysis page), and
 * SOFICloud website v75 (#transaction-controls, the access settings of
 * #workflow-approval and the "Reliable, Secure" reason), Indonesian copy translated
 * to English. The 12 transaction controls are grouped into three sections.
 * Example figures are illustrative; how each control applies depends on the
 * module, configuration and company policy.
 */

const DETAILS: FeatureDetail[] = [
  {
    id: 'authorization',
    label: $localize`01 / Authorization`,
    title: $localize`Decide Who Can Access What.`,
    accent: $localize`Who Can Access What`,
    intro:
      $localize`Set authorization rights to open or restrict modules according to each user’s role, so everyone works within their authority.`,
    icon: 'bi-shield-lock',
    points: [
      {
        title: $localize`Access Groups per Role`,
        text: $localize`Group users by role and set rights per transaction or report: read, add, edit, delete, print and export.`,
      },
      {
        title: $localize`Status Changes and Amount Limits`,
        text: $localize`Control which status changes a role may make, such as confirm or revise, and the amount range it may process.`,
      },
      {
        title: $localize`Approval Sequence`,
        text: $localize`Documents pass through a defined sequence of approvers before they move on. See Workflow & Approval for the full approval flow.`,
      },
    ],
    example: {
      title: $localize`Example access setting`,
      subject: $localize`Accounting Manager · Purchase Order`,
      metrics: [
        { label: $localize`Rights`, value: $localize`Read, Add, Edit, Print, Export` },
        { label: $localize`Not allowed`, value: $localize`Delete` },
        { label: $localize`Status changes`, value: $localize`Entry–Confirm, Run–Revise` },
        { label: $localize`Amount range`, value: $localize`Rp 0 – Rp 10,000,000` },
      ],
      note: $localize`Illustrative setting, not a policy for every company.`,
    },
  },
  {
    id: 'audit-trail',
    label: $localize`02 / Audit Trail`,
    title: $localize`Every Change Leaves a Trace.`,
    accent: $localize`Leaves a Trace`,
    intro:
      $localize`SOFICloud keeps the history behind every balance, so Finance and auditors can see what changed, who changed it, when and why.`,
    icon: 'bi-clock-history',
    points: [
      {
        title: $localize`Transaction and Change History`,
        text: $localize`Actions that affect a document are recorded, so the team can review what happened behind a balance.`,
      },
      {
        title: $localize`Traceable Corrections`,
        text: $localize`Each correction keeps the original document number, the reason, the authorized user, the time and its effect on the balance.`,
      },
      {
        title: $localize`Approval History`,
        text: $localize`The approver, time, status and notes are kept for every approval decision.`,
      },
    ],
    list: [
      { title: $localize`Role-based access control`, text: '' },
      { title: $localize`Transaction history`, text: $localize`for every document` },
      { title: $localize`Scheduled backups`, text: $localize`to protect operational data` },
      { title: $localize`Locked periods`, text: $localize`reviewable during audits` },
    ],
  },
  {
    id: 'posting-period-controls',
    label: $localize`03 / Posting & Period Controls`,
    title: $localize`Protect Posted Data. Lock Closed Periods.`,
    accent: $localize`Lock Closed Periods`,
    intro:
      $localize`Keep transactions intact from input to closing, with correction paths that follow each user’s authority and your accounting policy.`,
    icon: 'bi-lock',
    points: [
      {
        title: $localize`Posted Transaction Protection`,
        text: $localize`Posted transactions cannot be edited or deleted directly through normal transaction access, even while the period is still open.`,
      },
      {
        title: $localize`Accounting Period Lock`,
        text: $localize`After closing, the period is locked against new postings and against changes that would affect it, so reconciled reports stay as they are.`,
      },
      {
        title: $localize`Controlled Corrections`,
        text: $localize`Errors are fixed with an adjustment, reversal or correction document that references the original. Reopening a closed period needs authorization and a recorded reason.`,
      },
      {
        title: $localize`Backdating Limits`,
        text: $localize`Backdated entries are allowed only within a set number of days and only into an open period, keeping transaction cut-off intact.`,
      },
      {
        title: $localize`Balancing Checks Before Posting`,
        text: $localize`Total debits and credits are checked before a journal is posted to the general ledger, catching missing lines or wrong amounts.`,
      },
    ],
    example: {
      title: $localize`Example · Correcting a posted invoice`,
      metrics: [
        { label: $localize`Posted invoice`, value: $localize`Rp 125 million` },
        { label: $localize`Correct value`, value: $localize`Rp 120 million` },
        { label: $localize`Correction`, value: $localize`Rp 5 million` },
      ],
      steps: [$localize`Find the error`, $localize`Correction references the invoice`, $localize`Reason recorded`, $localize`Balances reconciled`],
      note: $localize`The original value, the reason for the correction and its net effect can all be traced later.`,
    },
  },
  {
    id: 'inventory-document-controls',
    label: $localize`04 / Inventory & Document Controls`,
    title: $localize`Keep Stock and Documents Consistent.`,
    accent: $localize`Stock and Documents`,
    icon: 'bi-box-seam',
    points: [
      {
        title: $localize`Negative Stock Prevention`,
        text: $localize`Goods issues that would push a stock balance below zero are blocked at the source warehouse or location, and per lot or serial number where tracked.`,
      },
      {
        title: $localize`Over-Receipt Control`,
        text: $localize`Goods receipts are checked against the remaining Purchase Order quantity after earlier partial receipts. Any excess is reviewed with Purchasing.`,
      },
      {
        title: $localize`Over-Delivery Control`,
        text: $localize`Delivery quantities are checked against the remaining Sales Order quantity, so each shipment matches what the customer ordered.`,
      },
      {
        title: $localize`Document Revision Protection`,
        text: $localize`Receipts, deliveries and goods issues already used by later documents can only be revised within their status and the user’s authority.`,
      },
    ],
    example: {
      title: $localize`Example · Over-receipt`,
      metrics: [
        { label: $localize`PO quantity`, value: $localize`100 units` },
        { label: $localize`Already received`, value: $localize`80 units` },
        { label: $localize`Arriving now`, value: $localize`25 units` },
        { label: $localize`Excess to review`, value: $localize`5 units` },
      ],
      note: $localize`Only 20 units remain on the PO, so the extra 5 units are handled as an over-receipt.`,
    },
  },
  {
    id: 'payable-receivable-controls',
    label: $localize`05 / Payable & Receivable Controls`,
    title: $localize`Pay and Collect the Right Amount, Once.`,
    accent: $localize`the Right Amount, Once`,
    icon: 'bi-receipt-cutoff',
    points: [
      {
        title: $localize`Purchase Invoice Matching`,
        text: $localize`Invoice quantities are matched to goods received, and prices to the Purchase Order, before the payable is posted.`,
      },
      {
        title: $localize`Duplicate Supplier Invoice Check`,
        text: $localize`The supplier and invoice number are checked against invoices already recorded, preventing double payables and double payments.`,
      },
      {
        title: $localize`Payment Allocation Control`,
        text: $localize`Payment allocations are checked against each invoice’s open balance. Any excess follows your policy, for example as an advance.`,
      },
    ],
    example: {
      title: $localize`Example · Invoice matching`,
      metrics: [
        { label: $localize`Purchase Order`, value: $localize`100 units × Rp 50,000` },
        { label: $localize`Goods received`, value: $localize`80 units` },
        { label: $localize`Supplier invoice`, value: $localize`100 units × Rp 52,000` },
        { label: $localize`To review`, value: $localize`20 units, +Rp 2,000/unit` },
      ],
      note: $localize`Accounts Payable reviews the differences with Purchasing before the invoice is posted.`,
    },
  },
];

export const SECURITY_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`SECURITY, AUTHORIZATION & AUDIT TRAIL`,
    title: $localize`Protect Data After Posting.`,
    titleAccent: $localize`Lock Periods After Closing.`,
    description:
      $localize`Control who can access what, keep every transaction intact from input to closing, and trace every change with a complete audit trail.`,
    exploreLabel: $localize`Explore Controls`,
  },
  flow: {
    title: $localize`If a transaction needs correcting`,
    steps: [
      { icon: 'bi-arrow-counterclockwise', title: $localize`Adjust or Reverse`, text: $localize`In an open period, with a reference to the original transaction.` },
      { icon: 'bi-key', title: $localize`Authorized Reopening`, text: $localize`A closed period opens only with special authorization.` },
      { icon: 'bi-journal-text', title: $localize`Record the Reason`, text: $localize`Log the reason and the changes made.` },
      { icon: 'bi-lock', title: $localize`Lock Again`, text: $localize`Re-lock the period once the correction is done.` },
    ],
  },
  related: {
    title: $localize`Controls Across Connected Modules`,
    routes: ['/features/workflow-approval', '/features/accounting-process', '/features/inventory', '/features/procurement', '/features/ar-ap-module'],
    position: 'bottom',
  },
  details: DETAILS,
};
