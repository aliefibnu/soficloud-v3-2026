import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

const IMG = 'images/solutions';

const DETAILS: FeatureDetail[] = [
  {
    id: 'production-master-data',
    label: $localize`Bill of Materials & Routing`,
    title: $localize`Define Production Master Data in Detail.`,
    accent: $localize`Production Master Data`,
    icon: 'bi-diagram-3',
    points: [
      {
        title: $localize`Bill of Materials`,
        text: $localize`Define the Bill of Materials for each finished product: raw materials, consumables, energy cost allocation, direct labor and factory overhead allocation.`,
      },
      {
        title: $localize`Routing, Machines and Versions`,
        text: $localize`Register the production sequence (routing) and the machines used. When a production formula changes, create a new version of it.`,
      },
    ],
  },
  {
    id: 'production-order',
    label: $localize`Production Order`,
    title: $localize`Plan Production With Production Orders.`,
    accent: $localize`Production Orders`,
    image: `${IMG}/manufacture2.png`,
    points: [
      {
        title: $localize`A Work Order for the Production Floor`,
        text: $localize`A Production Order tells the production department what to make: the finished goods, the Bill of Materials and routing to follow, the quantity and the target completion date.`,
      },
    ],
  },
  {
    id: 'assembly-process',
    label: $localize`Production / Assembly Process`,
    title: $localize`Run Production Step by Step.`,
    accent: $localize`Step by Step`,
    image: `${IMG}/manufacture3.png`,
    points: [
      {
        title: $localize`Multi-Stage Production`,
        text: $localize`Production runs through the routing stages defined in the BOM, recorded in the Production / Assembly Process menu.`,
      },
      {
        title: $localize`Production Order Tags`,
        text: $localize`Operators update production using a Production Order Tag with a barcode or QR code and details of the finished goods and raw materials used.`,
      },
    ],
  },
  {
    id: 'work-in-process',
    label: $localize`Work in Process (WIP)`,
    title: $localize`Calculate Work in Process From Production.`,
    accent: $localize`Work in Process`,
    image: `${IMG}/manufacture9.png`,
    points: [
      {
        title: $localize`WIP at Period End`,
        text: $localize`Products not finished by the end of the period are recorded as Work in Process, including raw material and conversion costs up to the last routing stage completed. Track the detailed value of every WIP item.`,
      },
    ],
  },
  {
    id: 'mrp',
    label: $localize`Material Requirement Planning (MRP)`,
    title: $localize`Plan Stock Requirements With MRP.`,
    accent: 'MRP',
    image: `${IMG}/manufacture5.png`,
    points: [
      {
        title: $localize`From Sales Order to Material Needs`,
        text: $localize`When a customer Sales Order becomes a Production Order, the system lists the raw materials, consumables and supporting materials needed, with stock on hand, booked stock and available stock.`,
      },
      {
        title: $localize`Stock on Order`,
        text: $localize`Materials already being purchased appear as stock on order, so planners can schedule production with confidence.`,
      },
    ],
  },
  {
    id: 'production-monitoring',
    label: $localize`Production Monitoring`,
    title: $localize`Monitor Every Stage of Production.`,
    accent: $localize`Every Stage`,
    image: `${IMG}/manufacture.png`,
    points: [
      {
        title: $localize`Know Where Every Product Is`,
        text: $localize`For long, multi-stage production, each Production Order shows its status and the stages completed, so management can trace products in detail.`,
      },
      {
        title: $localize`Finished Goods and WIP Output`,
        text: $localize`See how many finished products and how much work in process each order has produced.`,
      },
    ],
  },
  {
    id: 'standard-costing',
    label: $localize`Standard Costing`,
    title: $localize`Measure Efficiency With Standard Costing.`,
    accent: $localize`Standard Costing`,
    image: `${IMG}/manufacture12.png`,
    points: [
      {
        title: $localize`Standard Cost per Routing Stage`,
        text: $localize`Each routing stage adds to the cost of production through raw material, direct labor and factory overhead, each with a standard cost set through product costing analysis.`,
      },
      {
        title: $localize`Actual vs Standard`,
        text: $localize`At period end, actual production cost is compared with the standard cost applied. The difference appears as a Cost Adjustment that shows how efficient production was.`,
      },
    ],
    list: [
      { title: $localize`Pricing`, text: $localize`basis for selling prices and product strategy` },
      { title: $localize`Budgeting`, text: $localize`support for cost budgets` },
      { title: $localize`Cost control`, text: $localize`a tool to keep costs in check` },
      { title: $localize`Evaluation`, text: $localize`easy assessment of results` },
      { title: $localize`Cost awareness`, text: $localize`across the organization` },
      { title: $localize`Simpler accounting procedures`, text: '' },
      { title: $localize`Fast reporting`, text: $localize`of expenses` },
    ],
  },
  {
    id: 'manufacturing-reports',
    label: $localize`Manufacturing Reports`,
    title: $localize`From Production to Cost of Goods Sold.`,
    accent: $localize`Cost of Goods Sold`,
    intro:
      $localize`Production costs flow automatically into inventory, the accounting journal and your financial statements, so you always know what each product really costs.`,
    image: `${IMG}/manufacture13.png`,
    points: [],
    list: [
      { title: $localize`Production Analysis report`, text: '' },
      { title: $localize`Inventory Movement report`, text: '' },
      { title: $localize`Accounting Journal`, text: '' },
      { title: $localize`Cost of Goods Sold report`, text: '' },
      { title: $localize`Income Statement`, text: '' },
    ],
  },
];

export const MANUFACTURING_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`SOFICLOUD FOR MANUFACTURING`,
    title: $localize`Run Your Factory`,
    titleAccent: $localize`From BOM to COGS.`,
    description:
      $localize`From Bills of Materials and production routing to standard costing, cost variance analysis, cost of production and Cost of Goods Sold reports. Manufacturing customers rely on SOFICloud to run their operations at their best.`,
  },
  flow: {
    title: $localize`Manufacturing in SOFICloud`,
    steps: [
      { icon: 'bi-diagram-3', title: $localize`Bill of Materials`, text: $localize`Materials, labor, overhead and routing` },
      { icon: 'bi-clipboard-data', title: 'MRP', text: $localize`Check material availability` },
      { icon: 'bi-file-earmark-text', title: $localize`Production Order`, text: $localize`Plan what to make and when` },
      { icon: 'bi-gear-wide-connected', title: $localize`Production & WIP`, text: $localize`Run each routing stage` },
      { icon: 'bi-calculator', title: $localize`Costing & COGS`, text: $localize`Standard vs actual cost` },
    ],
  },
  related: {
    title: $localize`Features Manufacturers Use Every Day.`,
    routes: [
      '/features/manufacturing',
      '/features/inventory',
      '/features/procurement',
      '/features/sales',
      '/features/accounting-process',
      '/features/transaction-analysis-report',
    ],
  },
  details: DETAILS,
};
