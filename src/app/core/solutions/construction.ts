import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

const IMG = 'images/solutions';

const DETAILS: FeatureDetail[] = [
  {
    id: 'project-definition',
    label: $localize`Project Master`,
    title: $localize`Define Every Project in One Place.`,
    accent: $localize`Every Project`,
    image: `${IMG}/construction.png`,
    points: [
      {
        title: $localize`Project Information`,
        text: $localize`Record the project code, name, dates, project leader and any categories you need.`,
      },
      {
        title: $localize`Contract Details`,
        text: $localize`Add the contract document number, contract value and other details. The system shows the project COGS and outstanding billing automatically.`,
      },
    ],
  },
  {
    id: 'project-budgeting',
    label: $localize`Project Budgeting`,
    title: $localize`Budget Every Project by Cost Category.`,
    accent: $localize`by Cost Category`,
    image: `${IMG}/construction3.png`,
    points: [
      {
        title: $localize`Project Costing Categories`,
        text: $localize`Six project costing categories are ready to use. Remove or add categories to suit management.`,
      },
      {
        title: $localize`Budget, Actual and Variance`,
        text: $localize`Enter the budget as a total or in detail. Compare actual cost with budget at any time, with the variance shown for cost control.`,
      },
    ],
    list: [
      { title: $localize`Raw Material cost`, text: '' },
      { title: $localize`Consumable cost`, text: '' },
      { title: $localize`Direct Labour cost`, text: '' },
      { title: $localize`Subcontractor cost`, text: '' },
      { title: $localize`Equipment cost`, text: '' },
      { title: $localize`Overhead cost`, text: '' },
    ],
  },
  {
    id: 'project-cost-monitoring',
    label: $localize`Project Cost Monitoring`,
    title: $localize`Monitor Project Costs Against Budget.`,
    accent: $localize`Against Budget`,
    image: `${IMG}/construction9.png`,
    points: [
      {
        title: $localize`Real-Time Actual vs Budget`,
        text: $localize`See actual project costs against your budget in real time, with the project variance calculated for close monitoring.`,
      },
    ],
  },
  {
    id: 'project-dashboard',
    label: $localize`Project Dashboard`,
    title: $localize`Every Ongoing Project at a Glance.`,
    accent: $localize`at a Glance`,
    image: `${IMG}/construction4.png`,
    points: [
      {
        title: $localize`Status and Value Overview`,
        text: $localize`The Project Dashboard shows how many projects are in each status, the project value currently being billed and other key figures. Click any status to drill into the details.`,
      },
    ],
  },
  {
    id: 'material-budgeting',
    label: $localize`Material Budgeting`,
    title: $localize`Keep Material Spending Within Budget.`,
    accent: $localize`Within Budget`,
    image: `${IMG}/construction12.png`,
    points: [
      {
        title: $localize`Stock Issue by Project`,
        text: $localize`Material budgeting stops project material issues that would exceed the budget limit, so you can see how each project is performing.`,
      },
    ],
  },
  {
    id: 'percentage-of-completion',
    label: $localize`Percentage of Completion`,
    title: $localize`Recognize Revenue by Percentage of Completion.`,
    accent: $localize`Percentage of Completion`,
    image: `${IMG}/construction13.png`,
    points: [
      {
        title: $localize`Match Revenue to Progress`,
        text: $localize`Revenue and expenses are recognized according to the stage of completion. Following the matching principle, production costs (raw material, direct labor and overhead) incurred before completion are held in Work in Process (WIP) instead of being expensed.`,
      },
    ],
  },
  {
    id: 'construction-inventory',
    label: $localize`Inventory for Construction`,
    title: $localize`Inventory Features Built for Construction.`,
    accent: $localize`Built for Construction`,
    intro:
      $localize`Manage construction materials with features designed for the industry, including consignment stock to track materials entrusted by the project owner.`,
    icon: 'bi-boxes',
    points: [],
    list: [
      { title: $localize`Multi-Level warehouses`, text: '' },
      { title: $localize`Minimum Order`, text: $localize`& safety stock` },
      { title: $localize`FIFO / Average`, text: $localize`inventory method` },
      { title: $localize`Consignment stock`, text: '' },
      { title: $localize`Lot traceability`, text: '' },
      { title: $localize`Stock Budgeting`, text: $localize`by project` },
    ],
  },
  {
    id: 'project-reports',
    label: $localize`Project Reports`,
    title: $localize`Complete Project Analysis Reports.`,
    accent: $localize`Project Analysis`,
    image: `${IMG}/construction11.png`,
    points: [],
    list: [
      { title: $localize`Project Contract Value`, text: '' },
      { title: $localize`Actual Cost vs Budget monitoring`, text: '' },
      { title: $localize`Project Cost Detail analysis`, text: '' },
      { title: $localize`Project Contract & Budgeting report`, text: '' },
      { title: $localize`Stock Issue by Project report`, text: '' },
      { title: $localize`Project Costing & Billing report`, text: '' },
    ],
  },
];

export const CONSTRUCTION_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`SOFICLOUD FOR CONSTRUCTION`,
    title: $localize`Control Every Project`,
    titleAccent: $localize`From Budget to Billing.`,
    description:
      $localize`Construction companies trust SOFICloud to calculate project costing, budgets and work in process accurately, with complete project analysis reports and a Project Dashboard to follow every project on time.`,
  },
  flow: {
    title: $localize`Projects in SOFICloud`,
    steps: [
      { icon: 'bi-building', title: $localize`Project Setup`, text: $localize`Contract, value and project team` },
      { icon: 'bi-pie-chart', title: $localize`Project Budgeting`, text: $localize`Six cost categories` },
      { icon: 'bi-box-arrow-up', title: $localize`Material Issues`, text: $localize`Stock issued by project, within budget` },
      { icon: 'bi-activity', title: $localize`Cost Monitoring`, text: $localize`Actual vs budget, in real time` },
      { icon: 'bi-receipt', title: $localize`Billing & Revenue`, text: $localize`Percentage of completion` },
    ],
  },
  related: {
    title: $localize`Features Construction Companies Rely On.`,
    routes: [
      '/features/project-costing',
      '/features/inventory',
      '/features/procurement',
      '/features/ar-ap-module',
      '/features/fixed-asset',
      '/features/transaction-analysis-report',
    ],
  },
  details: DETAILS,
};
