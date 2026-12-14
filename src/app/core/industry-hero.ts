/*
 * Source: SOFICloud website v75 (#beranda), Indonesian copy, translated to English.
 */

export interface IndustrySlide {
  key: string;
  tab: string;
  eyebrow: string;
  title: string;
  text: string;
  route: string;
  fragment?: string;
  image: string;
  alt: string;
}

const IMG = 'images/industry-hero';

export const INDUSTRY_SLIDES: IndustrySlide[] = [
  {
    key: 'manufacturing',
    tab: $localize`Manufacturing`,
    eyebrow: $localize`SOFICloud ERP for Manufacturing`,
    title: $localize`From Production Plan to Actual Cost.`,
    text: $localize`Connect material requirements, production schedules, shop-floor output and cost per Manufacturing Order.`,
    route: '/solutions/manufacture-companies',
    image: `${IMG}/manufacturing.webp`,
    alt: $localize`Plastic film production line with winding machines and conveyors.`,
  },
  {
    key: 'construction',
    tab: $localize`Construction`,
    eyebrow: $localize`SOFICloud ERP for Construction`,
    title: $localize`Track Progress. Control Project Costs.`,
    text: $localize`For shipyard and construction projects, follow budgets, procurement, work progress and progress billing in one flow.`,
    route: '/solutions/construction-companies',
    image: `${IMG}/construction.webp`,
    alt: $localize`A large ship in dry dock with a yellow crane beside it.`,
  },
  {
    key: 'trading',
    tab: $localize`Trading`,
    eyebrow: $localize`SOFICloud ERP for Trading`,
    title: $localize`Stock in View. Orders Ready to Fulfil.`,
    text: $localize`Connect Sales Orders with stock across warehouses, deliveries and invoices.`,
    route: '/solutions/distribution-companies',
    image: `${IMG}/trading.webp`,
    alt: $localize`A forklift and workers in a warehouse aisle with multi-level racks.`,
  },
  {
    key: 'services',
    tab: $localize`Services`,
    eyebrow: $localize`SOFICloud ERP for Services`,
    title: $localize`From Contract to Service Billing.`,
    text: $localize`Manage work, approvals and billing while monitoring the margin of every service project.`,
    route: '/solutions/service-companies',
    image: `${IMG}/services.webp`,
    alt: $localize`A client and project lead reviewing completed service work on a tablet at handover.`,
  },
  {
    key: 'customization',
    tab: $localize`Customization`,
    eyebrow: $localize`SOFICloud ERP Ready for Customization`,
    title: $localize`ERP That Follows the Way You Work.`,
    text: $localize`Adapt approval flows, documents and reports to your company's operational needs.`,
    route: '/',
    fragment: 'custom-module',
    image: `${IMG}/customization.webp`,
    alt: $localize`A team discussing a SOFICloud ERP customization project in a meeting room.`,
  },
];
