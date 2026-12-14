/*
 * Source: SOFICloud website v75 (#solusi, "Mengapa Perusahaan Memilih SOFICloud?"),
 * Indonesian copy, translated to English. Summaries are condensed from the detail text.
 */

export interface WhyReason {
  icon: string;
  /** Colour tone, matching the v75 reason-card palette. */
  tone: 'blue' | 'mint' | 'cyan' | 'violet' | 'peach' | 'gold' | 'rose' | 'slate' | 'green';
  title: string;
  summary: string;
  detail: string[];
}

export const WHY_REASONS: WhyReason[] = [
  {
    icon: 'bi-calendar-check',
    tone: 'blue',
    title: $localize`Developed and Refined Since 1998`,
    summary: $localize`Decades of real-world use shape how transactions, reports and document history work.`,
    detail: [
      $localize`SOFICloud has been developed since 1998. Experience from many implementations helps the team understand needs that only appear once an ERP is used every day, from transactions with exceptions to the period-closing process. That feedback is used to refine the system over time.`,
      $localize`For example, when a team traces an inventory difference, they need to see the receipts, issues and adjustments that make up the balance. Needs like this shape how transactions, reports and document history are organised in SOFICloud.`,
    ],
  },
  {
    icon: 'bi-buildings',
    tone: 'mint',
    title: $localize`Proven Across Many Implementations`,
    summary: $localize`Implementation experience across industries shows what to map from day one.`,
    detail: [
      $localize`Every company has a different way of working. Implementation experience across industries gives the SOFICloud team a clear picture of what needs to be mapped from the start, such as transaction types, who approves which documents, and when other departments need the data.`,
      $localize`In a manufacturing project, testing can start from material requirements through to finished goods. In a distribution company, the focus may shift to stock availability, deliveries and invoicing. UAT uses everyday work scenarios so users can check each flow before go-live.`,
    ],
  },
  {
    icon: 'bi-display',
    tone: 'cyan',
    title: $localize`Modern, Responsive and Comfortable to Use`,
    summary: $localize`Status summaries lead users straight to what needs action, then into the detail.`,
    detail: [
      $localize`The SOFICloud interface helps users find the information they need while they work. Status summaries make it easy to start from what needs follow-up, then open the related document or report to see the detail.`,
      $localize`For example, the Sales team can check orders awaiting confirmation from the dashboard before opening the related Sales Order. A consistent structure between summary and detail helps teams stay focused as they move from one module to another.`,
    ],
  },
  {
    icon: 'bi-sliders',
    tone: 'violet',
    title: $localize`Flexible to Your Business Processes`,
    summary: $localize`Configure roles, authority limits and approval stages to match company policy.`,
    detail: [
      $localize`Business rules can differ even when the transaction type is the same. SOFICloud can be configured to follow the roles, authority limits and approval stages that apply in your company. The implementation team maps those rules with users before the configuration is tested.`,
      $localize`For example, routine Purchase Orders are processed by the authorised officer. If a PO exceeds the limit set by the company, it must be reviewed by the next approver. Purchasing can see its status and knows who needs to act next.`,
    ],
  },
  {
    icon: 'bi-mortarboard',
    tone: 'peach',
    title: $localize`Easier for Users to Understand`,
    summary: $localize`Role-based menus and end-to-end training scenarios shorten the learning curve.`,
    detail: [
      $localize`Learning an ERP is easier when users practise with documents and flows they already know. The SOFICloud menu structure helps each department find the work that matches its role, from creating transactions to checking their status.`,
      $localize`During training, warehouse staff can start from an incoming Purchase Order, create a Goods Receipt Note, then check the stock movement. With one complete scenario, users understand when their work is done and which data is passed on to the next department.`,
    ],
  },
  {
    icon: 'bi-grid',
    tone: 'gold',
    title: $localize`Complete Modules in One System`,
    summary: $localize`Sales, Procurement, Inventory, Manufacturing, Project and Finance, all connected.`,
    detail: [
      $localize`SOFICloud connects Sales, Procurement, Inventory, Manufacturing, Project and Finance. A document created at one stage can be referenced at the next. Each team can follow the status of a process from its own module and trace the related documents.`,
      $localize`For example, a Purchase Order becomes the reference when the warehouse records goods received. Finance can then refer to the purchase and receipt documents when reviewing the Supplier Invoice. These links make it easy to trace a transaction when quantities or values need checking.`,
    ],
  },
  {
    icon: 'bi-headset',
    tone: 'rose',
    title: $localize`Ongoing After-Sales Support`,
    summary: $localize`Support after go-live routes each question or issue to the right people.`,
    detail: [
      $localize`After go-live, users begin to meet transactions and exceptions that did not always appear during UAT. After-sales support helps them separate usage questions, data issues and adjustment requests so each one is handled by the right people.`,
      $localize`For example, when a team finds a difference in a report, the discussion can start from the report period and the documents behind the figure. The findings help decide whether the user needs to fix an input, make a correction following procedure, or request a configuration review.`,
    ],
  },
  {
    icon: 'bi-shield-check',
    tone: 'slate',
    title: $localize`Reliable, Secure and Dependable`,
    summary: $localize`Role-based access, transaction history and scheduled backups protect your data.`,
    detail: [
      $localize`SOFICloud provides role-based access control, transaction history and scheduled backups to help companies protect operational data. Access rights keep users working within their authority, while change history helps teams review actions that affected a document.`,
      $localize`During closing, for example, the Finance team can restrict changes to periods that have been locked. If a correction is needed, authorised users can trace the documents and follow the correction procedure set by the company. The history remains available for review during audits.`,
    ],
  },
  {
    icon: 'bi-bar-chart-line',
    tone: 'green',
    title: $localize`Supports Data-Driven Decisions`,
    summary: $localize`Dashboards built on daily transactions separate real signals from normal variation.`,
    detail: [
      $localize`SOFICloud dashboards help management read indicators that come from daily transactions. By looking at the figures and their detail together, teams can tell changes that need action apart from the normal variation of daily operations.`,
      $localize`For example, management sees overdue receivables rising while sales are also growing. Finance can review the list of invoices, while Sales checks open orders and deliveries. Together they can decide which customers need follow-up first.`,
    ],
  },
];
