import { Route, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { FeaturePageContent } from './core/features/feature-page';
import { DEFAULT_DESCRIPTION } from './core/seo';

/** A /features/* or /solutions/* route: the shared template plus its lazily loaded content. */
function page(
  path: string,
  title: string,
  content: () => Promise<FeaturePageContent>,
): Route {
  return {
    path,
    loadComponent: () => import('./pages/feature/feature-page').then((m) => m.FeaturePage),
    resolve: { content },
    title: `${title} | SOFICloud`,
  };
}

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: $localize`SOFICloud | Integrated Cloud ERP Software for Indonesia`,
    data: { description: DEFAULT_DESCRIPTION },
  },

  // Finance & accounting
  page('features/accounting-process', $localize`Accounting Process`, () =>
    import('./core/features/accounting-process').then((m) => m.ACCOUNTING_PROCESS_PAGE)),
  page('features/transaction-analysis-report', $localize`Transaction & Financial Analysis`, () =>
    import('./core/features/transaction-analysis').then((m) => m.TRANSACTION_ANALYSIS_PAGE)),
  page('features/ar-ap-module', $localize`AR & AP`, () =>
    import('./core/features/ar-ap').then((m) => m.AR_AP_PAGE)),
  page('features/cash-bank', $localize`Cash & Bank`, () =>
    import('./core/features/cash-bank').then((m) => m.CASH_BANK_PAGE)),
  page('features/forex-gain-loss', $localize`Forex Gain or Loss`, () =>
    import('./core/features/forex').then((m) => m.FOREX_PAGE)),
  page('features/recurring-journal', $localize`Recurring & Template Journal`, () =>
    import('./core/features/recurring-journal').then((m) => m.RECURRING_JOURNAL_PAGE)),
  page('features/fixed-asset', $localize`Fixed Assets`, () =>
    import('./core/features/fixed-assets').then((m) => m.FIXED_ASSETS_PAGE)),

  // Operations
  page('features/procurement', $localize`Procurement`, () =>
    import('./core/features/procurement').then((m) => m.PROCUREMENT_PAGE)),
  page('features/sales', $localize`Sales`, () =>
    import('./core/features/sales').then((m) => m.SALES_PAGE)),
  page('features/inventory', $localize`Inventory`, () =>
    import('./core/features/inventory').then((m) => m.INVENTORY_PAGE)),
  page('features/manufacturing', $localize`Manufacturing & Production Control`, () =>
    import('./core/features/manufacturing').then((m) => m.MANUFACTURING_FEATURE_PAGE)),
  page('features/workflow-approval', $localize`Workflow & Approval`, () =>
    import('./core/features/workflow-approval').then((m) => m.WORKFLOW_APPROVAL_PAGE)),
  page('features/security', $localize`Security, Authorization & Audit Trail`, () =>
    import('./core/features/security').then((m) => m.SECURITY_PAGE)),
  page('features/project-costing', $localize`Project & Cost Management`, () =>
    import('./core/features/project-costing').then((m) => m.PROJECT_COSTING_PAGE)),

  // Solutions by industry
  page('solutions/manufacture-companies', $localize`SOFICloud for Manufacturing`, () =>
    import('./core/solutions/manufacturing').then((m) => m.MANUFACTURING_PAGE)),
  page('solutions/construction-companies', $localize`SOFICloud for Construction`, () =>
    import('./core/solutions/construction').then((m) => m.CONSTRUCTION_PAGE)),
  page('solutions/distribution-companies', $localize`SOFICloud for Trading & Distribution`, () =>
    import('./core/solutions/distribution').then((m) => m.DISTRIBUTION_PAGE)),
  page('solutions/service-companies', $localize`SOFICloud for Service Companies`, () =>
    import('./core/solutions/services').then((m) => m.SERVICES_PAGE)),

  page('about', $localize`About Us`, () =>
    import('./core/resources/about').then((m) => m.ABOUT_PAGE)),

  // Resources
  page('resources/implementation', $localize`ERP Implementation Strategy`, () =>
    import('./core/resources/implementation').then((m) => m.IMPLEMENTATION_PAGE)),
  page('resources/re-training', $localize`Training & Re-Implementation`, () =>
    import('./core/resources/re-training').then((m) => m.RE_TRAINING_PAGE)),
  page('resources/after-sales-support', $localize`After-Sales Support`, () =>
    import('./core/resources/after-sales').then((m) => m.AFTER_SALES_PAGE)),

  {
    path: 'customers',
    loadComponent: () => import('./pages/customers/customer-list').then((m) => m.CustomerList),
    title: $localize`Our Customers | SOFICloud`,
    data: {
      description:
        $localize`Manufacturers, shipyards, construction firms, distributors, logistics and service companies that run their operations and finances on SOFICloud ERP.`,
    },
  },
  {
    path: 'pricing',
    loadComponent: () => import('./pages/pricing/pricing').then((m) => m.Pricing),
    title: $localize`Pricing | SOFICloud`,
    data: {
      description:
        $localize`SOFICloud ERP pricing starts from Rp 2,500,000 per month for a dedicated environment. Your quote depends on modules, users and implementation scope.`,
    },
  },

  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: $localize`Page Not Found | SOFICloud`,
    data: { noindex: true },
  },
];
