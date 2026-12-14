import { FeatureLink, IconItem, LocationItem, NavLink } from './models';

export const CONTACT_EMAIL = 'hello@inforsys.co.id';
/** WhatsApp +62 811 7774 744, used by the "Contact Us" buttons. */
export const WHATSAPP_LINK = 'https://wa.me/628117774744';
export const COMPANY = $localize`PT Inforsys Indonesia`;

export const NAV_LINKS: NavLink[] = [
  { label: $localize`About`, route: '/about' },
  { label: $localize`Customers`, route: '/customers' },
  { label: $localize`Infrastructure`, route: '/', fragment: 'infrastructure' },
  { label: $localize`Access Control`, route: '/', fragment: 'access' },
  { label: $localize`ERP Modules`, route: '/', fragment: 'modules' },
  { label: $localize`Pricing`, route: '/pricing' },
];

export const FEATURE_LINKS: FeatureLink[] = [
  // Finance & Accounting
  { group: $localize`Finance & Accounting`, label: $localize`Accounting Process`, route: '/features/accounting-process',
    icon: 'bi-journal-check', text: $localize`Automatic journals, month-end closing and period control.` },
  { group: $localize`Finance & Accounting`, label: $localize`Reports & Analysis`, route: '/features/transaction-analysis-report',
    icon: 'bi-bar-chart-line', text: $localize`Financial statements, general ledger and dashboards.` },
  { group: $localize`Finance & Accounting`, label: $localize`AR & AP`, route: '/features/ar-ap-module',
    icon: 'bi-arrow-down-up', text: $localize`Receivables, payables, aging and statements of account.` },
  { group: $localize`Finance & Accounting`, label: $localize`Cash & Bank`, route: '/features/cash-bank',
    icon: 'bi-bank', text: $localize`Petty cash, invoice payments, giro and bank reconciliation.` },
  { group: $localize`Finance & Accounting`, label: $localize`Forex Gain or Loss`, route: '/features/forex-gain-loss',
    icon: 'bi-currency-exchange', text: $localize`Realized and unrealized exchange differences, journaled.` },
  { group: $localize`Finance & Accounting`, label: $localize`Recurring Journal`, route: '/features/recurring-journal',
    icon: 'bi-arrow-repeat', text: $localize`Recurring adjustments and reusable journal templates.` },
  { group: $localize`Finance & Accounting`, label: $localize`Fixed Assets`, route: '/features/fixed-asset',
    icon: 'bi-building-gear', text: $localize`Asset registration, automatic depreciation and disposal.` },
  // Operations
  { group: $localize`Operations`, label: $localize`Procurement`, route: '/features/procurement',
    icon: 'bi-cart-check', text: $localize`Requisitions, RFQs, price comparison and purchase orders.` },
  { group: $localize`Operations`, label: $localize`Sales`, route: '/features/sales',
    icon: 'bi-receipt', text: $localize`Quotations, sales orders, credit limits and delivery.` },
  { group: $localize`Operations`, label: $localize`Inventory`, route: '/features/inventory',
    icon: 'bi-box-seam', text: $localize`Warehouses, stock movements, lots, serials and stock taking.` },
  { group: $localize`Operations`, label: $localize`Manufacturing`, route: '/features/manufacturing',
    icon: 'bi-tools', text: $localize`BOM, planning, material readiness, WIP, quality and costing.` },
  { group: $localize`Operations`, label: $localize`Project & Cost`, route: '/features/project-costing',
    icon: 'bi-kanban', text: $localize`Project budgets, commitments, actual cost, billing and margin.` },
  { group: $localize`Operations`, label: $localize`Workflow & Approval`, route: '/features/workflow-approval',
    icon: 'bi-person-check', text: $localize`Access rights, multi-level approval and notifications.` },
  { group: $localize`Operations`, label: $localize`Security & Audit Trail`, route: '/features/security',
    icon: 'bi-shield-lock', text: $localize`Authorization, transaction controls and audit trail.` },
];

/** Industry solution pages, shown in the navbar's Solutions dropdown. */
export const SOLUTION_LINKS: FeatureLink[] = [
  { group: $localize`Solutions`, label: $localize`Manufacturing`, route: '/solutions/manufacture-companies',
    icon: 'bi-gear-wide-connected', text: $localize`BOM, production orders, MRP, WIP and standard costing.` },
  { group: $localize`Solutions`, label: $localize`Construction`, route: '/solutions/construction-companies',
    icon: 'bi-building', text: $localize`Project budgeting, cost monitoring and percentage of completion.` },
  { group: $localize`Solutions`, label: $localize`Trading & Distribution`, route: '/solutions/distribution-companies',
    icon: 'bi-truck', text: $localize`Customer zoning, delivery planning, credit limits and warehouses.` },
  { group: $localize`Solutions`, label: $localize`Services`, route: '/solutions/service-companies',
    icon: 'bi-briefcase', text: $localize`Cost centers, client billing and automated month-end.` },
];

/** The navbar's "Why SOFICloud" dropdown. */
export const WHY_LINKS: FeatureLink[] = [
  { group: $localize`Why SOFICloud`, label: $localize`About`, route: '/about',
    icon: 'bi-buildings', text: $localize`PT Inforsys Indonesia, the team behind SOFICloud.` },
  { group: $localize`Why SOFICloud`, label: $localize`Infrastructure`, route: '/', fragment: 'infrastructure',
    icon: 'bi-hdd-network', text: $localize`A dedicated cloud environment for every customer.` },
  { group: $localize`Why SOFICloud`, label: $localize`Best Cloud`, route: '/', fragment: 'dedicated-cloud',
    icon: 'bi-cloud-check', text: $localize`Integrated ERP in your own dedicated customer environment.` },  { group: $localize`Why SOFICloud`, label: $localize`Why Companies Choose`, route: '/', fragment: 'why-soficloud',
    icon: 'bi-hand-thumbs-up', text: $localize`A mature, integrated ERP, ready to support your business growth.` },
];

/** Resource pages (footer). */
export const RESOURCE_LINKS: NavLink[] = [
  { label: $localize`Implementation`, route: '/resources/implementation' },
  { label: $localize`Re-Training`, route: '/resources/re-training' },
  { label: $localize`After-Sales Support`, route: '/resources/after-sales-support' },
];

/** FEATURE_LINKS grouped for the navbar dropdown, in declaration order. */
export const FEATURE_GROUPS: { title: string; links: FeatureLink[] }[] = [
  ...new Set(FEATURE_LINKS.map((f) => f.group)),
].map((title) => ({ title, links: FEATURE_LINKS.filter((f) => f.group === title) }));

export const HERO_STATS = [
  { value: $localize`Dedicated`, label: $localize`Customer Infrastructure` },
  { value: $localize`Integrated`, label: $localize`Business Operations` },
  { value: $localize`Flexible`, label: $localize`Location-Based Access` },
];

export const DIFFERENCES: IconItem[] = [
  {
    icon: 'bi-hdd-network',
    title: $localize`Dedicated Resources`,
    text: $localize`Each customer has a separate application and database environment, independent from other organizations.`,
  },
  {
    icon: 'bi-shield-lock',
    title: $localize`Data Isolation`,
    text: $localize`Your company's information is maintained in its own dedicated environment and is not mixed with other customers' data.`,
  },
  {
    icon: 'bi-person-lock',
    title: $localize`Exclusive Access`,
    text: $localize`Dedicated system access and configurable permissions based on your company's organizational requirements.`,
  },
  {
    icon: 'bi-sliders',
    title: $localize`Flexible Customization`,
    text: $localize`Adapt the system to your business rules, workflows, organizational structure, and operational processes.`,
  },
];

export const ARCHITECTURE: IconItem[] = [
  {
    icon: 'bi-cloud-check',
    title: $localize`Dedicated Application`,
    text: $localize`An independent application environment for each customer, with its own system configuration and operational resources.`,
  },
  {
    icon: 'bi-database-lock',
    title: $localize`Dedicated Database`,
    text: $localize`Separate customer databases help maintain information isolation and support customer-specific database management.`,
  },
  {
    icon: 'bi-gear-wide-connected',
    title: $localize`Independent Configuration`,
    text: $localize`System settings, business workflows, business rules, and access configurations can be tailored to individual customer requirements.`,
  },
];

export const CUSTOM_MODULES: IconItem[] = [
  {
    icon: 'bi-ui-checks-grid',
    title: $localize`Custom Forms & Fields`,
    text: $localize`Additional employee data, forms and records that match your organization.`,
  },
  {
    icon: 'bi-calculator',
    title: $localize`Company-Specific Rules`,
    text: $localize`Special payroll, allowance, overtime or attendance calculations based on company policy.`,
  },
  {
    icon: 'bi-diagram-2',
    title: $localize`Tailored Workflows`,
    text: $localize`Approval flows and HR procedures designed around your internal structure.`,
  },
  {
    icon: 'bi-file-earmark-bar-graph',
    title: $localize`Custom Reports`,
    text: $localize`Report formats and dashboards prepared for management and regulatory needs.`,
  },
  {
    icon: 'bi-plug',
    title: $localize`System Integration`,
    text: $localize`Connect SOFICloud with existing accounting, manufacturing, warehouse, or other internal systems.`,
  },
  {
    icon: 'bi-boxes',
    title: $localize`Industry-Specific Modules`,
    text: $localize`New modules for needs unique to your industry, such as factory shifts or field teams.`,
  },
];

export const LOCATIONS: LocationItem[] = [
  {
    icon: 'bi-building',
    title: $localize`Head Office`,
    text: $localize`Provide management and authorized business users with access to centralized employee information, payroll, and organizational management.`,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    alt: $localize`Head office`,
  },
  {
    icon: 'bi-buildings',
    title: $localize`Factory`,
    text: $localize`Allow authorized factory personnel to access production, inventory, material, and operational ERP functions.`,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80',
    alt: $localize`Factory facility`,
  },
  {
    icon: 'bi-geo-alt',
    title: $localize`Branches & Other Locations`,
    text: $localize`Extend controlled system access to additional branches and designated operational facilities according to company policies.`,
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
    alt: $localize`Branch office`,
  },
];

export const OPERATIONS: IconItem[] = [
  { icon: 'bi-calculator', title: $localize`Finance`, text: $localize`Financial records and control` },
  { icon: 'bi-cart-check', title: $localize`Procurement`, text: $localize`Purchasing and suppliers` },
  { icon: 'bi-receipt', title: $localize`Sales`, text: $localize`Orders and customer transactions` },
  { icon: 'bi-box-seam', title: $localize`Inventory`, text: $localize`Stock and warehouse control` },
  { icon: 'bi-gear-wide-connected', title: $localize`Production`, text: $localize`Planning and operations` },
  { icon: 'bi-graph-up', title: $localize`Reporting`, text: $localize`Management information` },
];

export const MODULES: IconItem[] = [
  {
    icon: 'bi-calculator',
    title: $localize`Financial Management`,
    text: $localize`Manage financial transactions, account structures, and financial information.`,
    link: '/features/accounting-process',
  },
  {
    icon: 'bi-arrow-down-up',
    title: $localize`AR & AP Management`,
    text: $localize`Track receivables and payables, aging, due dates, and customer and supplier statements.`,
    link: '/features/ar-ap-module',
  },
  {
    icon: 'bi-bank',
    title: $localize`Cash & Bank Management`,
    text: $localize`Control petty cash, payments, giro, and bank reconciliation in one place.`,
    link: '/features/cash-bank',
  },
  {
    icon: 'bi-building-gear',
    title: $localize`Fixed Asset Management`,
    text: $localize`Register assets, run automatic depreciation, and track locations, revaluations, and disposals.`,
    link: '/features/fixed-asset',
  },
  {
    icon: 'bi-cart-check',
    title: $localize`Procurement Management`,
    text: $localize`Coordinate purchase requests, orders, suppliers, and procurement activities.`,
    link: '/features/procurement',
  },
  {
    icon: 'bi-receipt',
    title: $localize`Sales Management`,
    text: $localize`Manage customer orders, sales transactions, and related business processes.`,
    link: '/features/sales',
  },
  {
    icon: 'bi-box-seam',
    title: $localize`Inventory Management`,
    text: $localize`Track stock, item movements, warehouse balances, and inventory records.`,
    link: '/features/inventory',
  },
  {
    icon: 'bi-gear-wide-connected',
    title: $localize`Production Management`,
    text: $localize`Support production planning, material requirements, and manufacturing operations.`,
    link: '/features/manufacturing',
  },
  {
    icon: 'bi-kanban',
    title: $localize`Project & Cost Management`,
    text: $localize`Plan project budgets and monitor commitments, actual costs, billing, and margins.`,
    link: '/features/project-costing',
  },
  {
    icon: 'bi-truck',
    title: $localize`Delivery & Logistics`,
    text: $localize`Coordinate packing, dispatch, delivery, and outgoing goods processes.`,
    link: '/features/sales',
    fragment: 'delivery-planning',
  },
  {
    icon: 'bi-diagram-3',
    title: $localize`Workflow & Approval`,
    text: $localize`Configure approval flows and business procedures to match internal policies.`,
    link: '/features/workflow-approval',
  },
  {
    icon: 'bi-bar-chart-line',
    title: $localize`Reports & Analytics`,
    text: $localize`Access operational reports and management information for business decisions.`,
    link: '/features/transaction-analysis-report',
  },
];

export const BENEFITS: IconItem[] = [
  {
    icon: 'bi-cloud-arrow-up',
    title: $localize`Cloud Benefits`,
    text: $localize`Cloud-hosted infrastructure without managing all hardware locally.`,
  },
  {
    icon: 'bi-shield-check',
    title: $localize`Data Separation`,
    text: $localize`Independent customer application and database environments.`,
  },
  {
    icon: 'bi-geo-alt',
    title: $localize`Access Control`,
    text: $localize`Configure access according to approved locations and network policies.`,
  },
  {
    icon: 'bi-gear',
    title: $localize`Flexibility`,
    text: $localize`Customer-specific ERP configuration and business processes.`,
  },
];

export function mailto(subject: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
