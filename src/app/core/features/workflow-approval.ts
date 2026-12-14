import { FeatureDetail, FeaturePageContent } from './feature-page';

/*
 * Source: SOFICloud website v75 (#workflow-approval), Indonesian copy,
 * translated to English. Example data is illustrative.
 */

const DETAILS: FeatureDetail[] = [
  {
    id: 'access-rights',
    label: $localize`01 / Permission Strategy`,
    title: $localize`Decide Who Can Do What.`,
    accent: $localize`Who Can Do What`,
    intro:
      $localize`Menu access, status-change permissions and the approver sequence each have their own settings, so authority matches your organization.`,
    icon: 'bi-person-lock',
    points: [
      {
        title: $localize`Role-Based Access Rights`,
        text: $localize`Set access by Access Group, category and item. Separate the rights to read, add, edit, delete, print and export according to each user's authority.`,
      },
      {
        title: $localize`Status Control and Amount Limits`,
        text: $localize`Decide who may change a transaction's status, and set an Amount From to Amount To range to match your control requirements.`,
      },
    ],
    example: {
      title: $localize`Example setting`,
      subject: $localize`Accounting Manager · Purchase Order`,
      metrics: [
        { label: $localize`Access category`, value: $localize`Transaction` },
        { label: $localize`Allowed status changes`, value: $localize`Entry–Confirm, Run–Revise` },
        { label: $localize`Amount from`, value: $localize`Rp 0` },
        { label: $localize`Amount to`, value: $localize`Rp 10,000,000` },
      ],
      steps: [$localize`Read`, $localize`Add`, $localize`Edit`, $localize`Print`, $localize`Export`],
      note: $localize`Delete is not granted in this example. Checkboxes and limits are illustrative, not a company-wide policy.`,
    },
  },
  {
    id: 'multi-level-approval',
    label: $localize`02 / Multi-Level Approval`,
    title: $localize`Approvals That Follow Your Hierarchy.`,
    accent: $localize`Your Hierarchy`,
    intro:
      $localize`Arrange the approval sequence by level and by assigned users in the Approval Sequence. Every document follows the approval path you have configured.`,
    icon: 'bi-diagram-3',
    points: [
      {
        title: $localize`Approval Status Tracking`,
        text: $localize`See who has approved, who is waiting to act and who approves next, so everyone knows where a document is.`,
      },
      {
        title: $localize`Configured per Transaction`,
        text: $localize`Adjust authority per Access Group and transaction item, then set the order of users in the Approval Sequence.`,
      },
    ],
    example: {
      title: $localize`Cash advance request · CA-2404-0001`,
      subject: $localize`Business trip · Jakarta · Rp 7,800,000`,
      metrics: [
        { label: $localize`01 · Marketing Manager`, value: $localize`Approved` },
        { label: $localize`02 · Accounting & Finance`, value: $localize`Waiting approval` },
        { label: $localize`03 · Director`, value: $localize`Next approver` },
      ],
      note: $localize`Hotel Rp 3,600,000 + flight Rp 4,200,000. The document waits for Accounting & Finance, then moves to the Director.`,
    },
  },
  {
    id: 'approval-history',
    label: $localize`03 / Approval History`,
    title: $localize`Trace Every Decision and Its Notes.`,
    accent: $localize`Every Decision`,
    intro:
      $localize`Who approved, when, with what status and what note: the Approval History supports reviews and follow-up on every transaction.`,
    icon: 'bi-clock-history',
    points: [
      {
        title: $localize`A Complete Decision Trail`,
        text: $localize`Review the approver, time, status and notes for each step, so audits and follow-up have the full context.`,
      },
      {
        title: $localize`Current Position and Next Step`,
        text: $localize`The history shows where the document is now and which level acts next, following the approval sequence.`,
      },
    ],
    example: {
      title: $localize`History · CA-2404-0001`,
      metrics: [
        { label: $localize`09.10 · Marketing Manager`, value: $localize`Approved` },
        { label: $localize`Current · Accounting & Finance`, value: $localize`Waiting approval` },
        { label: $localize`Next · Director`, value: $localize`Next approver` },
      ],
      note: $localize`Note from Marketing Manager: "Business trip in line with activity needs." Roles and times are examples.`,
    },
  },
  {
    id: 'notifications',
    label: $localize`04 / Email & WhatsApp`,
    title: $localize`Notify the Right People Automatically.`,
    accent: $localize`Automatically`,
    intro:
      $localize`Approval requests and status changes reach the people involved by email and WhatsApp, following your notification settings. Messages link to the transaction in SOFICloud, subject to each user's authorization.`,
    icon: 'bi-bell',
    points: [],
    list: [
      { title: $localize`Approval`, text: $localize`request templates` },
      { title: $localize`Status change notifications`, text: '' },
      { title: $localize`Rejection`, text: $localize`by email` },
      { title: $localize`Next process notifications`, text: '' },
    ],
    example: {
      title: $localize`Example WhatsApp message`,
      subject: $localize`Transaction CA-2404-0001`,
      metrics: [
        { label: $localize`Status`, value: $localize`Waiting approval` },
        { label: $localize`Total`, value: $localize`Rp 7,800,000` },
      ],
      note: $localize`Purpose: business trip to Jakarta. Details are available in SOFICloud; access follows user authorization.`,
    },
  },
  {
    id: 'status-flow',
    label: $localize`05 / Transaction Status & Approval Level`,
    title: $localize`A Flow That Follows Your Configuration.`,
    accent: $localize`Your Configuration`,
    intro:
      $localize`The transaction status shows where a document is in its process; the approval level shows the order of people who approve it. Both are set according to your company's authority.`,
    icon: 'bi-signpost-split',
    points: [
      {
        title: $localize`Additional Statuses by Permission`,
        text: $localize`Revise, Pending, Verify and Cancel are available according to permissions. A document does not have to pass through all of them.`,
      },
    ],
    example: {
      title: $localize`Example main path`,
      steps: [$localize`Entry`, $localize`Confirm`, $localize`Running`, $localize`Close`],
      metrics: [
        { label: $localize`Optional, by permission`, value: $localize`Verify · Revise · Pending · Cancel` },
      ],
      note: $localize`Example approver order: Marketing Manager → Accounting & Finance → Director.`,
    },
  },
];

export const WORKFLOW_APPROVAL_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`WORKFLOW & APPROVAL`,
    title: $localize`Clear Authority.`,
    titleAccent: $localize`Better-Controlled Approvals.`,
    description:
      $localize`SOFICloud helps you manage user access and transaction approvals. Define who is authorized, arrange the approval sequence, and trace every decision through approval status and history.`,
  },
  flow: {
    title: $localize`Six capabilities`,
    steps: [
      { icon: 'bi-person-lock', title: $localize`Role-Based Access`, text: $localize`Read, add, edit, delete, print, export` },
      { icon: 'bi-sliders', title: $localize`Status & Amount Limits`, text: $localize`Status changes and value ranges` },
      { icon: 'bi-diagram-3', title: $localize`Multi-Level Approval`, text: $localize`Approval by level and user` },
      { icon: 'bi-geo', title: $localize`Status Tracking`, text: $localize`Who approved, who is next` },
      { icon: 'bi-clock-history', title: $localize`Approval History`, text: $localize`Approver, time, status and notes` },
      { icon: 'bi-bell', title: $localize`Email & WhatsApp`, text: $localize`Automatic notifications` },
    ],
  },
  details: DETAILS,
  related: {
    title: $localize`Approvals Across Every Transaction.`,
    position: 'bottom',
    routes: [
      '/features/procurement',
      '/features/sales',
      '/features/cash-bank',
      '/features/ar-ap-module',
      '/features/accounting-process',
      '/features/inventory',
    ],
  },
};
