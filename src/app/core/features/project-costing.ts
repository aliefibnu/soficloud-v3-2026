import { FeatureDetail, FeaturePageContent } from './feature-page';

/*
 * Source: SOFICloud website v75 (#project-cost-management), Indonesian copy,
 * translated to English. Example figures (project PRJ-026) are illustrative;
 * "bn" = billion rupiah (miliar).
 */

const IMG = 'images/project-costing';

const DETAILS: FeatureDetail[] = [
  {
    id: 'project-master',
    label: $localize`01 / Project Master & Control Structure`,
    title: $localize`One Project ID. One Control Center.`,
    accent: $localize`One Control Center`,
    intro:
      $localize`Create a shared reference for every project. Identity, contract, work value, owner and status link operational transactions to cost control.`,
    image: `${IMG}/detail-01-project-master.svg`,
    points: [
      {
        title: $localize`Identity and Contract`,
        text: $localize`Manage the project code and name, customer or owner, location, contract or customer PO reference, work value and billing information.`,
      },
      {
        title: $localize`Organization and Period`,
        text: $localize`Set start and end dates, the Project Manager or PIC, department, cost centre and project category.`,
      },
      {
        title: $localize`Transaction Reference`,
        text: $localize`Use the Project ID on related documents so procurement, inventory, expenses, AP, AR and journals trace back to the same project.`,
      },
    ],
    example: {
      title: $localize`Project master · example`,
      subject: $localize`PRJ-026 · Engineering & Installation`,
      metrics: [
        { label: $localize`Customer`, value: $localize`PT Contoh Industri` },
        { label: $localize`Contract value`, value: $localize`Rp 15.0 bn` },
        { label: $localize`Period`, value: $localize`Jan–Dec 2026` },
        { label: $localize`Status`, value: $localize`In progress` },
      ],
    },
  },
  {
    id: 'project-budget',
    label: $localize`02 / Project Budgeting & Cost Baseline`,
    title: $localize`Set Cost Limits. Keep the Baseline.`,
    accent: $localize`Keep the Baseline`,
    intro:
      $localize`The budget is the baseline for judging how much can still be spent. Budgets by category show where costs are going and which adjustments need review.`,
    image: `${IMG}/detail-02-project-budget.svg`,
    points: [
      {
        title: $localize`Cost Groups`,
        text: $localize`Budget material, labour, subcontractor, equipment, transportation, operating expense and other direct cost to suit each project.`,
      },
      {
        title: $localize`Baseline and Revisions`,
        text: $localize`Use the approved budget as the reference. Revisions follow authorization and company policy, so changes to cost limits are traceable.`,
      },
      {
        title: $localize`Budget Still Available`,
        text: $localize`Compare the baseline with actual cost and outstanding commitments, and tell the balance after actuals apart from the balance still free after commitments.`,
      },
    ],
    example: {
      title: $localize`Budget · Rp bn (budget / actual / open commitment)`,
      metrics: [
        { label: $localize`Material`, value: '5.0 / 3.3 / 0.8' },
        { label: $localize`Labour`, value: '2.2 / 1.4 / 0.1' },
        { label: $localize`Subcontract`, value: '2.5 / 1.3 / 0.5' },
        { label: $localize`Equipment & other`, value: '1.8 / 0.7 / 0.1' },
        { label: $localize`Total`, value: '11.5 / 6.7 / 1.5' },
        { label: $localize`Free budget`, value: $localize`Rp 3.3 bn` },
      ],
      note: $localize`Free budget = 11.5 − 6.7 − 1.5 = Rp 3.3 bn.`,
    },
  },
  {
    id: 'project-progress',
    label: $localize`03 / Work Planning & Progress Control`,
    title: $localize`Track Work Against Its Targets.`,
    accent: $localize`Against Its Targets`,
    intro:
      $localize`Physical progress shows how the work is going, alongside the financials. Activities, milestones, target dates and actuals show what is done and what needs attention.`,
    image: `${IMG}/detail-03-project-progress.svg`,
    points: [
      {
        title: $localize`Work Plan`,
        text: $localize`Set up work packages or activities, planned start and finish, planned quantities and the milestones the team is aiming for.`,
      },
      {
        title: $localize`Actuals and Status`,
        text: $localize`Record actual start and finish, progress percentage and activity status. Monitor what is outstanding or late against the plan.`,
      },
      {
        title: $localize`Physical Progress vs Billing`,
        text: $localize`Physical progress is read separately from billing percentage, because work weighting and billing terms can differ.`,
      },
    ],
    example: {
      title: $localize`Work progress · planned / actual`,
      metrics: [
        { label: $localize`Engineering · weight 20%`, value: '100% / 100%' },
        { label: $localize`Fabrication · weight 40%`, value: '90% / 80%' },
        { label: $localize`Installation · weight 40%`, value: '50% / 40%' },
        { label: $localize`Weighted progress`, value: '76% / 68%' },
      ],
      note: $localize`Actual is 8 percentage points behind plan. Weights add up to 100%.`,
    },
  },
  {
    id: 'project-procurement',
    label: $localize`04 / Project Procurement & Material Control`,
    title: $localize`Every Material Need Has a Project Reference.`,
    accent: $localize`Project Reference`,
    intro:
      $localize`Part and material requirements are linked from purchase request to receipt, so the team can review procurement status and its effect on work readiness and cost commitments.`,
    image: `${IMG}/detail-04-project-procurement.svg`,
    points: [
      {
        title: $localize`Material Requirements`,
        text: $localize`Plan part and material needs by project, and review requirements, purchases, receipts and material positions.`,
      },
      {
        title: $localize`Connected Procurement`,
        text: $localize`Follow PR, RFQ, supplier comparison, PO and receiving with the Project ID as the reference across documents.`,
      },
      {
        title: $localize`Outstanding Procurement`,
        text: $localize`Spot POs not yet fully received and needs not yet met. Changes to procurement schedules help the team review work targets.`,
      },
    ],
    example: {
      title: $localize`Procurement · PRJ-026`,
      steps: [$localize`Requirement`, $localize`PR & RFQ`, $localize`Purchase Order`, $localize`Receiving`],
      metrics: [
        { label: $localize`Required`, value: $localize`100 units` },
        { label: $localize`Ordered (PO)`, value: $localize`100 units` },
        { label: $localize`Received`, value: $localize`70 units` },
        { label: $localize`Outstanding PO`, value: $localize`30 units` },
      ],
      note: $localize`Receiving material does not always become project cost immediately; cost recognition follows the relevant transactions and policy.`,
    },
  },
  {
    id: 'project-cost',
    label: $localize`05 / Project Cost & Commitment Control`,
    title: $localize`See Cost Exposure Before the Budget Is Exceeded.`,
    accent: $localize`Cost Exposure`,
    intro:
      $localize`Actual cost shows what has been spent. Outstanding commitments complete the picture with costs still tied up in POs, subcontracts or other commitments.`,
    image: `${IMG}/detail-05-project-cost.svg`,
    points: [
      {
        title: $localize`Open Commitments`,
        text: $localize`Separate commitments still open from the part that is already actual. Commitments are released as they are realized, so exposure is never counted twice.`,
      },
      {
        title: $localize`Actuals From Source Documents`,
        text: $localize`Collect costs from inventory issues, supplier invoices, expenses, allocations and journals. The Project ID keeps every source traceable.`,
      },
      {
        title: $localize`Variance and Cost Performance`,
        text: $localize`Review Budget vs Actual, Project Detail Cost Analysis and the Cost Performance Summary to see variance and potential overruns by category.`,
      },
    ],
    example: {
      title: $localize`Committed cost without double counting`,
      metrics: [
        { label: $localize`Budget`, value: $localize`Rp 11.5 bn` },
        { label: $localize`Actual cost`, value: $localize`Rp 6.7 bn` },
        { label: $localize`Open commitment`, value: $localize`Rp 1.5 bn` },
        { label: $localize`Free budget`, value: $localize`Rp 3.3 bn` },
      ],
      note: $localize`Total commitment of Rp 8.2 bn = Rp 6.7 bn realized + Rp 1.5 bn still open.`,
    },
  },
  {
    id: 'project-billing',
    label: $localize`06 / Billing, Profitability & Project Analytics`,
    title: $localize`Connect Cost, Billing and Project Results.`,
    accent: $localize`Project Results`,
    intro:
      $localize`Contract value, billing, collection and cost each tell a different story. The dashboard shows where a project stands without confusing physical progress, cash received and profit.`,
    image: `${IMG}/detail-06-project-billing.svg`,
    points: [
      {
        title: $localize`Billing and Collection`,
        text: $localize`Track invoices issued, billing progress, contract value not yet billed, payments received and outstanding receivables.`,
      },
      {
        title: $localize`Estimated and Actual Margin`,
        text: $localize`Compare contract value with the budget or estimate at completion. Actual profit uses recognized revenue and related costs under company policy.`,
      },
      {
        title: $localize`Management Visibility`,
        text: $localize`Summarize status, progress, budget, commitments, actual cost, billing, collection and profitability so priorities are easy to set.`,
      },
    ],
    example: {
      title: $localize`One project. One view. · PRJ-026`,
      metrics: [
        { label: $localize`Contract value`, value: $localize`Rp 15.0 bn` },
        { label: $localize`Invoiced`, value: $localize`Rp 9.0 bn (60%)` },
        { label: $localize`Collected`, value: $localize`Rp 7.5 bn` },
        { label: $localize`Outstanding AR`, value: $localize`Rp 1.5 bn` },
        { label: $localize`Physical progress`, value: '68%' },
        { label: $localize`Est. gross profit*`, value: $localize`Rp 3.5 bn (23.3%)` },
      ],
      note: $localize`*Budget-based estimate (15.0 − 11.5), not actual profit. Unbilled contract value of Rp 6.0 bn is not necessarily due yet.`,
    },
  },
  {
    id: 'cost-sources',
    label: $localize`Actual Cost From ERP Transactions`,
    title: $localize`Every Cost Has a Source. Every Source Has a Project ID.`,
    accent: $localize`Every Source Has a Project ID`,
    intro:
      $localize`Tracing documents shows where each cost came from, how it was allocated and which adjustments affected the project. Material already charged through an inventory issue is not charged again from the purchase invoice.`,
    image: `${IMG}/detail-07-cost-sources.webp`,
    points: [],
    list: [
      { title: $localize`Inventory Issue`, text: $localize`material issued to the project` },
      { title: $localize`Supplier Invoice / AP`, text: $localize`services, subcontract or related purchases` },
      { title: $localize`Purchase / Expense`, text: $localize`project operating expenses` },
      { title: $localize`Labour Allocation`, text: $localize`when used` },
      { title: $localize`Equipment Allocation`, text: $localize`when used` },
      { title: $localize`Journal Entry`, text: $localize`other costs or adjustments with a project reference` },
    ],
  },
];

const KEY_FEATURES = [
  { image: `${IMG}/feature-01.webp`, title: $localize`Project Master Management`,
    text: $localize`Central project information, contract identity, owners and controls.` },
  { image: `${IMG}/feature-02.webp`, title: $localize`Project Budgeting`,
    text: $localize`Budget by cost category as the control baseline.` },
  { image: `${IMG}/feature-03.webp`, title: $localize`Work Planning & Progress`,
    text: $localize`Manage activities, targets, milestones and work progress.` },
  { image: `${IMG}/feature-04.webp`, title: $localize`Project Material Planning`,
    text: $localize`Plan material requirements by project.` },
  { image: `${IMG}/feature-05.webp`, title: $localize`Project Procurement Control`,
    text: $localize`Monitor PR, RFQ, supplier comparison, PO, receiving and outstanding items.` },
  { image: `${IMG}/feature-06.webp`, title: $localize`Part & Material Monitoring`,
    text: $localize`See requirements, purchases, receipts and material positions per project.` },
  { image: `${IMG}/feature-07.webp`, title: $localize`Committed Cost Control`,
    text: $localize`Know which costs are committed before they all become actual.` },
  { image: `${IMG}/feature-08.webp`, title: $localize`Actual Project Costing`,
    text: $localize`Accumulate actual cost from ERP transactions by Project ID.` },
  { image: `${IMG}/feature-09.webp`, title: $localize`Budget vs Actual Analysis`,
    text: $localize`Compare the cost baseline with actuals and variance.` },
  { image: `${IMG}/feature-10.webp`, title: $localize`Project Billing Control`,
    text: $localize`Track billing, invoices issued, unbilled value and outstanding collection.` },
  { image: `${IMG}/feature-11.webp`, title: $localize`Project Profitability Analysis`,
    text: $localize`See revenue, project cost, margin and profitability.` },
  { image: `${IMG}/feature-12.webp`, title: $localize`Project Dashboard & Status`,
    text: $localize`Summarize progress, budget, cost, billing, margin and project status.` },
];

export const PROJECT_COSTING_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`PROJECT & COST MANAGEMENT`,
    title: $localize`Control Projects, Costs`,
    titleAccent: $localize`and Profitability.`,
    description:
      $localize`Manage the project master, budget, work progress, procurement, committed and actual cost, billing and profitability with connected data in SOFICloud ERP. The Project ID links every transaction to the same job, for shipyard, marine, engineering, installation, maintenance, service projects and other contract-based businesses.`,
  },
  flow: {
    title: $localize`Six core project capabilities`,
    steps: [
      { icon: 'bi-folder2-open', title: $localize`Project Master`, text: $localize`One Project ID, one control center` },
      { icon: 'bi-calculator', title: $localize`Budget`, text: $localize`Cost limits and baseline` },
      { icon: 'bi-list-check', title: $localize`Progress`, text: $localize`Work against its targets` },
      { icon: 'bi-cart-check', title: $localize`Procurement`, text: $localize`Materials with a project reference` },
      { icon: 'bi-shield-exclamation', title: $localize`Cost Control`, text: $localize`Exposure before overruns` },
      { icon: 'bi-graph-up-arrow', title: $localize`Billing & Profitability`, text: $localize`Cost, billing and results` },
    ],
  },
  details: DETAILS,
  keyFeatures: {
    label: $localize`12 KEY FEATURES`,
    title: $localize`The Control Every Project Needs.`,
    items: KEY_FEATURES,
  },
  related: {
    title: $localize`One Project Reference Across Your ERP.`,
    position: 'bottom',
    routes: [
      '/features/procurement',
      '/features/inventory',
      '/features/sales',
      '/features/ar-ap-module',
      '/features/accounting-process',
      '/features/workflow-approval',
    ],
  },
};
