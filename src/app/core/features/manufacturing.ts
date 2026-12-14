import { FeatureDetail, FeaturePageContent } from './feature-page';

/*
 * Source: SOFICloud website v75 (#production-control), Indonesian copy,
 * translated to English. Figures in the examples are illustrative.
 */

const IMG = 'images/manufacturing';

const DETAILS: FeatureDetail[] = [
  {
    id: 'master-data',
    label: $localize`01 / Master Data Production`,
    title: $localize`Build a Consistent Production Foundation.`,
    accent: $localize`Production Foundation`,
    intro:
      $localize`BOM and routing are the shared reference for material requirements, work sequence, time and costing. Changes to the product structure can be traced through versions and effective dates.`,
    image: `${IMG}/feature-01.webp`,
    points: [
      {
        title: $localize`Structure and Process`,
        text: $localize`Define raw materials (RM), work in process (WIP), semi-finished goods (SFG) and finished goods (FG). Set the routing, work centres, machines and standard times.`,
      },
      {
        title: $localize`Versions and Units`,
        text: $localize`Manage versions, effective dates and unit conversions such as pcs, kg, meter, roll, pack or carton, so requirements and usage use the right basis.`,
      },
      {
        title: $localize`Alternatives and Cost`,
        text: $localize`Set substitute materials and base cost parameters to support planning and standard cost.`,
      },
    ],
    example: {
      title: $localize`Example product structure`,
      subject: $localize`Wooden table · FG`,
      metrics: [
        { label: $localize`Raw material`, value: $localize`Wooden board` },
        { label: $localize`Raw material`, value: $localize`Table legs` },
        { label: $localize`Process material`, value: $localize`Paint & packaging` },
      ],
      steps: [$localize`Assembly`, $localize`Painting`, $localize`Packaging`],
      note: $localize`BOM + routing + work centre + standard time are the basis for planning and costing.`,
    },
  },
  {
    id: 'production-planning',
    label: $localize`02 / Production Planning & Scheduling`,
    title: $localize`Turn Demand Into a Production Plan.`,
    accent: $localize`Production Plan`,
    intro:
      $localize`PPIC reviews demand that has not been scheduled yet and turns it into work per machine and shift. Capacity, calendars and due dates help the team build a plan that can actually run.`,
    image: `${IMG}/feature-05.webp`,
    points: [
      {
        title: $localize`Demand and Planning Wizard`,
        text: $localize`SO Unplanned collects demand that is not scheduled yet. Continue through Review Demand, Planning Setup and Daily Planning, then Confirm & Create MO.`,
      },
      {
        title: $localize`Capacity and Schedule`,
        text: $localize`Set calendars, shifts, working hours, machines and planned quantities. A Gantt view across several MOs shows the load and potential capacity clashes.`,
      },
      {
        title: $localize`Release Manufacturing Orders`,
        text: $localize`Check material and capacity readiness before releasing a Manufacturing Order, so draft plans are kept apart from work that is ready to run.`,
      },
    ],
    example: {
      title: $localize`Example schedule · Shift 1`,
      metrics: [
        { label: $localize`M01 · MO-01`, value: $localize`Mon–Tue · Production` },
        { label: $localize`M02 · MO-02`, value: $localize`Tue–Wed · Production` },
        { label: $localize`M01 · MO-03`, value: $localize`Thu–Fri · Planned` },
      ],
      note: $localize`MO-01 and MO-02: material ready. MO-03: incoming, waiting for receipt and inspection before release.`,
    },
  },
  {
    id: 'material-planning',
    label: $localize`03 / Material Planning & Readiness`,
    title: $localize`Know What Is Ready. Act on What Is Short.`,
    accent: $localize`Act on What Is Short`,
    intro:
      $localize`Material readiness is measured against production requirements. Warehouse balances, allocations to other orders and materials still in transit need to be seen together before production starts.`,
    image: `${IMG}/feature-04.webp`,
    points: [
      {
        title: $localize`Requirements From the BOM`,
        text: $localize`Calculate the required quantity and run an instant material availability check, without having to create a Sales Order first.`,
      },
      {
        title: $localize`Clear Availability`,
        text: $localize`See on hand, reserved, available, incoming, shortage and ready date separately. Incoming material is not yet stock that is ready to use.`,
      },
      {
        title: $localize`Booking and Procurement`,
        text: $localize`Reserve material per MO, review suitable substitutes, and pass shortages on to Purchase Requisitions and Purchase Orders.`,
      },
    ],
    example: {
      title: $localize`Example readiness · one material`,
      metrics: [
        { label: $localize`Required`, value: $localize`100 kg` },
        { label: $localize`On hand`, value: $localize`90 kg` },
        { label: $localize`Reserved`, value: $localize`30 kg` },
        { label: $localize`Available`, value: $localize`60 kg` },
        { label: $localize`Incoming`, value: $localize`25 kg` },
        { label: $localize`Current shortage`, value: $localize`40 kg` },
      ],
      note: $localize`Available = 90 − 30 = 60 kg. Once the 25 kg incoming is received and ready, the remaining 15 kg goes to procurement.`,
    },
  },
  {
    id: 'manufacturing-execution',
    label: $localize`04 / Manufacturing Execution & WIP`,
    title: $localize`See What Really Happens on the Shop Floor.`,
    accent: $localize`Shop Floor`,
    intro:
      $localize`The Manufacturing Order carries the plan to the production floor. Records per process link material usage, time, output and the position of work until it becomes finished goods.`,
    image: `${IMG}/feature-08.webp`,
    points: [
      {
        title: $localize`Actual Material`,
        text: $localize`Record material issues and returns as they happen. Usage can be traced back to production requirements and inventory transactions.`,
      },
      {
        title: $localize`Routing and WIP`,
        text: $localize`Follow activity per work centre, machine and shift. Track WIP moving between processes, actual output and actual time.`,
      },
      {
        title: $localize`Progress and Completion`,
        text: $localize`Compare planned with actual and review MO status. Production completion is kept separate from delivery and billing, so each status is clear.`,
      },
    ],
    example: {
      title: $localize`Example MO · target 100 units`,
      metrics: [
        { label: $localize`Assembly`, value: '100 / 100' },
        { label: $localize`Painting`, value: '80 / 100' },
        { label: $localize`Packaging`, value: '60 / 100' },
      ],
      note: $localize`Cumulative output per stage: 60 units packed, 20 waiting for packaging and 20 waiting for painting. Assumes no loss.`,
    },
  },
  {
    id: 'quality',
    label: $localize`05 / Quality & Traceability`,
    title: $localize`Control Good Output, Loss and Product History.`,
    accent: $localize`Good Output, Loss and Product History`,
    intro:
      $localize`Quality is part of the production record. Inspection results and lot history help the team trace the materials used, the processes followed and the final result.`,
    image: `${IMG}/feature-09.webp`,
    points: [
      {
        title: $localize`Output and Loss`,
        text: $localize`Track good output, NG, rework, scrap and production loss, by machine, shift or Manufacturing Order.`,
      },
      {
        title: $localize`Quality Checkpoints`,
        text: $localize`Record inspections at the relevant stages, so good output is separated from work that needs follow-up.`,
      },
      {
        title: $localize`Lots and Batches`,
        text: $localize`Trace the link between raw material lots, WIP and finished goods. This history helps when a quality issue is found.`,
      },
    ],
    example: {
      title: $localize`Example inspection · 100 units`,
      metrics: [
        { label: $localize`Good output`, value: '94' },
        { label: 'NG', value: '6' },
        { label: $localize`NG → Rework`, value: '4' },
        { label: $localize`NG → Scrap`, value: '2' },
      ],
      steps: [$localize`Lot RM-01`, $localize`WIP / MO-01`, $localize`Lot FG-01`],
      note: $localize`The 6 NG units are 4 rework and 2 scrap, within the 100 units inspected.`,
    },
  },
  {
    id: 'production-costing',
    label: $localize`06 / Production Costing & Variance`,
    title: $localize`Trace Costs All the Way to Profit.`,
    accent: $localize`to Profit`,
    intro:
      $localize`Production cost moves from standard to actual. Material, direct labour and overhead build up along the routing to form the value of WIP and finished goods.`,
    image: `${IMG}/feature-12.webp`,
    points: [
      {
        title: $localize`Standard Cost and Roll-Up`,
        text: $localize`Set standard raw material, direct labour and factory overhead. Each stage adds its cost to the value from the previous stage, without recalculating the cumulative value.`,
      },
      {
        title: $localize`Actual Cost and Journals`,
        text: $localize`Actual material follows inventory transactions; labour and overhead come from transactions or cost allocation. Production transactions create the related accounting journals.`,
      },
      {
        title: $localize`Variance and Profitability`,
        text: $localize`Compare standard with actual on the same output basis. Period reconciliation explains the variance and its impact on COGS and product profit.`,
      },
    ],
    example: {
      title: $localize`Example costing · one unit (Rp)`,
      metrics: [
        { label: $localize`Material · standard / actual`, value: '1,364,000 / 1,445,840' },
        { label: $localize`Labour · standard / actual`, value: '66,250 / 72,875' },
        { label: $localize`Overhead · standard / actual`, value: '45,500 / 50,050' },
        { label: $localize`Total · standard / actual`, value: '1,475,750 / 1,568,765' },
        { label: $localize`Unfavourable variance`, value: $localize`Rp 93,015` },
        { label: $localize`Actual gross profit`, value: $localize`Rp 792,435` },
      ],
      note: $localize`Selling price Rp 2,361,200. How the variance is allocated to WIP, unsold FG and goods sold follows your costing policy.`,
    },
  },
];

const KEY_FEATURES = [
  { image: `${IMG}/feature-01.webp`, title: $localize`BOM & Routing Management`,
    text: $localize`Define material structures, process stages, work centres, machines, times and standard cost.` },
  { image: `${IMG}/feature-02.webp`, title: $localize`Versions & Material Substitution`,
    text: $localize`Manage BOM versions, effective dates, unit conversions and substitute materials.` },
  { image: `${IMG}/feature-05.webp`, title: $localize`SO Unplanned & Planning Wizard`,
    text: $localize`Group unscheduled demand and turn it into plans and Manufacturing Orders.` },
  { image: `${IMG}/feature-06.webp`, title: $localize`Machine Capacity & Daily Scheduling`,
    text: $localize`Set capacity, calendars, shifts, machines, daily quantities and due dates.` },
  { image: `${IMG}/feature-04.webp`, title: $localize`Instant Material Availability`,
    text: $localize`Check BOM requirements with available, reserved, incoming, shortage and substitute information.` },
  { image: `${IMG}/feature-07.webp`, title: $localize`Material Booking & Procurement`,
    text: $localize`Reserve requirements per MO and pass shortages on to purchasing.` },
  { image: `${IMG}/feature-05.webp`, title: $localize`Manufacturing Order Control`,
    text: $localize`Monitor production orders, routing, progress, planned vs actual and completion status.` },
  { image: `${IMG}/feature-08.webp`, title: $localize`Shop Floor & WIP Tracking`,
    text: $localize`Record material issues and returns, working time, output and WIP moving between processes.` },
  { image: `${IMG}/feature-09.webp`, title: $localize`Quality & Production Loss Control`,
    text: $localize`Track good output, NG, rework, scrap and loss during production.` },
  { image: `${IMG}/feature-04.webp`, title: $localize`Lot & Production Traceability`,
    text: $localize`Trace the links between raw materials, WIP, finished goods and production lots.` },
  { image: `${IMG}/feature-11.webp`, title: $localize`Standard Cost & Automatic Journal`,
    text: $localize`Build up material, labour and overhead into WIP and FG, with the related journals.` },
  { image: `${IMG}/feature-12.webp`, title: $localize`Actual Cost & Variance Analysis`,
    text: $localize`Compare actual with standard cost and evaluate variance, COGS and profitability.` },
];

export const MANUFACTURING_FEATURE_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`MANUFACTURING & PRODUCTION CONTROL`,
    title: $localize`Control Production From Product Structure`,
    titleAccent: $localize`to Actual Cost.`,
    description:
      $localize`Manage BOM and routing, material requirements, machine capacity, Manufacturing Orders, WIP, quality, and standard and actual production cost in one integrated system. PPIC, production, warehouse, quality, procurement and finance work from the same data.`,
  },
  flow: {
    title: $localize`Six core capabilities`,
    steps: [
      { icon: 'bi-diagram-3', title: $localize`Master Data Production`, text: $localize`A consistent production foundation` },
      { icon: 'bi-calendar-week', title: $localize`Planning & Scheduling`, text: $localize`Turn demand into a production plan` },
      { icon: 'bi-boxes', title: $localize`Material Readiness`, text: $localize`Know what is ready and what is short` },
      { icon: 'bi-gear-wide-connected', title: $localize`Execution & WIP`, text: $localize`See what happens on the shop floor` },
      { icon: 'bi-patch-check', title: $localize`Quality & Traceability`, text: $localize`Good output, loss and lot history` },
      { icon: 'bi-calculator', title: $localize`Costing & Variance`, text: $localize`Trace costs all the way to profit` },
    ],
  },
  details: DETAILS,
  keyFeatures: {
    label: $localize`12 KEY FEATURES`,
    title: $localize`Production Control, Down to the Detail.`,
    items: KEY_FEATURES,
  },
  related: {
    title: $localize`Production Data That Reaches Your Financial Statements.`,
    position: 'bottom',
    routes: [
      '/features/sales',
      '/features/procurement',
      '/features/inventory',
      '/features/accounting-process',
      '/features/transaction-analysis-report',
    ],
  },
};
