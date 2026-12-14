/*
 * Source: SOFICloud website v75 (#harga), translated from Indonesian.
 * Chosen over the older soficloud.com/pricing figures (Rp 5,000,000/month).
 */

export const PRICING = {
  startingPrice: $localize`Rp 2,500,000`,
  period: $localize`per month`,
  note: $localize`Your quote is tailored to the modules, number of users and implementation scope your company needs.`,
};

export interface PricingInclusion {
  icon: string;
  label: string;
  value: string;
}

export const PRICING_INCLUSIONS: PricingInclusion[] = [
  { icon: 'bi-hdd-rack', label: $localize`Dedicated server`, value: $localize`Available` },
  { icon: 'bi-shield-lock', label: $localize`Data isolation`, value: $localize`Available` },
  { icon: 'bi-shield-check', label: $localize`Security`, value: $localize`Enterprise standard` },
  { icon: 'bi-geo-alt', label: $localize`IP restriction`, value: $localize`Optional` },
  { icon: 'bi-cloud-arrow-up', label: $localize`Backup`, value: $localize`Daily, weekly and geo-redundant` },
  { icon: 'bi-headset', label: $localize`Support`, value: $localize`Included` },
  { icon: 'bi-mortarboard', label: $localize`Training & assistance`, value: $localize`Included` },
  { icon: 'bi-link-45deg', label: $localize`Subdomain access`, value: $localize`Available` },
  { icon: 'bi-people', label: $localize`Users`, value: $localize`From 5 users` },
  { icon: 'bi-sliders', label: $localize`Customization`, value: $localize`Available` },
];

/** What the quote depends on (from the price note). */
export const PRICING_FACTORS = [
  { icon: 'bi-grid-3x3-gap', title: $localize`Modules`, text: $localize`Choose the finance, operations and industry modules your business needs.` },
  { icon: 'bi-people', title: $localize`Users`, text: $localize`Packages start from 5 users and grow with your team.` },
  { icon: 'bi-kanban', title: $localize`Implementation scope`, text: $localize`Blueprint, configuration, data migration and training, sized to your rollout.` },
];
