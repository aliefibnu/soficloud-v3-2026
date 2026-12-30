import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/fixed-assets';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-journal-plus', title: $localize`Registration`, text: $localize`Record each asset with full details` },
  { icon: 'bi-tags', title: $localize`Classification`, text: $localize`Group assets and assign cost centers` },
  { icon: 'bi-graph-down-arrow', title: $localize`Depreciation`, text: $localize`Monthly auto journals, fiscal and commercial` },
  { icon: 'bi-arrow-up-right-circle', title: $localize`Addition of Value`, text: $localize`Revalue assets and recalculate depreciation` },
  { icon: 'bi-box-arrow-right', title: $localize`Disposal`, text: $localize`Write off sold or retired assets` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-card-list',
    title: $localize`Detailed Asset Information`,
    text: $localize`Record the brand, model, color and serial number of every asset, the supplier it was bought from, the PO number and date, and the invoice number and date. Add photos so assets are easy to identify.`,
    image: `${IMG}/carousel-fa-1.png`,
  },
  {
    icon: 'bi-sliders',
    title: $localize`Wide Choice of Depreciation Methods`,
    text: $localize`Choose from several depreciation methods for automatic depreciation journals, and use different methods for internal management analysis and for tax reporting.`,
    image: `${IMG}/carousel-fa-2.png`,
  },
  {
    icon: 'bi-qr-code',
    title: $localize`Bar Code / QR Code Tagging`,
    text: $localize`Print barcode or QR code labels to find fixed assets wherever they are. The system keeps each asset's history, including location changes and the cost centers its depreciation was charged to.`,
    image: `${IMG}/carousel-fa-3.jpg`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'depreciation-journal',
    label: $localize`Automatic Depreciation`,
    title: $localize`Automatic Depreciation Journals.`,
    accent: $localize`Depreciation Journals`,
    image: `${IMG}/detail-01-depreciation-journal.svg`,
    secondaryImage: `${IMG}/detail-01-depreciation-schedule-modal.svg`,
    points: [
      {
        title: $localize`Depreciation and Accumulation Schedule`,
        text: $localize`When a fixed asset is registered, the system prepares a schedule of depreciation, accumulated depreciation and book value until the end of the asset's life, which you can check at any time.`,
      },
      {
        title: $localize`Monthly Depreciation Journal`,
        text: $localize`Based on that schedule, the system records the fixed asset depreciation journal every month.`,
      },
    ],
  },
  {
    id: 'cost-center',
    label: $localize`Cost Center`,
    title: $localize`Assign Depreciation to the Right Cost Center.`,
    accent: $localize`Right Cost Center`,
    image: `${IMG}/detail-02-cost-center.svg`,
    points: [
      {
        title: $localize`Cost Center Schedule for Every Depreciation Period`,
        text: $localize`The system shows a complete depreciation schedule by the company's cost centers until the end of the asset's life.`,
      },
      {
        title: $localize`Change Cost Centers to Match Your Costing`,
        text: $localize`Division, Department and Project cost centers are available, and each depreciation period can be assigned to a different cost center as the company's needs change.`,
      },
    ],
  },
  {
    id: 'tax-setup',
    label: $localize`Tax Setup`,
    title: $localize`Separate Asset Setup for Tax Purposes.`,
    accent: $localize`Tax Purposes`,
    image: `${IMG}/fa-setup-khusus.png`,
    points: [
      {
        title: $localize`Different Depreciation for Management and Tax Reporting`,
        text: $localize`When management needs to compare internal depreciation with tax reports, SOFICloud keeps a separate calculation schedule for each purpose.`,
      },
      {
        title: $localize`Set Up Calculations for Each Purpose`,
        text: $localize`In the Tax Information menu, set the depreciation method, useful life, residual value and other settings for external tax reporting under applicable regulations. Management calculations are kept separately.`,
      },
    ],
  },
  {
    id: 'write-off',
    label: $localize`Asset Write-Off`,
    title: $localize`Write Off Assets When They Leave the Business.`,
    accent: $localize`Write Off Assets`,
    image: `${IMG}/fa-write-off.png`,
    points: [
      {
        title: $localize`Stop Automatic Depreciation Journals`,
        text: $localize`To stop automatic depreciation for an asset before the end of its useful life, end its journals through the fixed asset write-off procedure.`,
      },
      {
        title: $localize`Fixed Asset Write-Off Journal`,
        text: $localize`When an asset is written off because it was sold, the sale is journalized by debiting accumulated depreciation and crediting the asset account, with additional entries for any gain or loss on the sale.`,
      },
    ],
  },
  {
    id: 'asset-location',
    label: $localize`Location & History`,
    title: $localize`Track Asset Locations and Transfer History.`,
    accent: $localize`Transfer History`,
    image: `${IMG}/fa-location.png`,
    points: [
      {
        title: $localize`Asset Locations for Easy Tracing`,
        text: $localize`The asset location feature shows management where each asset is in real time whenever it needs to be traced.`,
      },
      {
        title: $localize`Location Movements in Every Period`,
        text: $localize`In each accounting period, the system records asset movements between divisions, departments and projects, building a complete, detailed history of every asset.`,
      },
    ],
  },
  {
    id: 'revaluation',
    label: $localize`Revaluation`,
    title: $localize`Revalue Assets to Their True Value.`,
    accent: $localize`True Value`,
    image: `${IMG}/fa-revaluation.png`,
    points: [
      {
        title: $localize`Reassess the Value of an Asset`,
        text: $localize`Asset revaluation updates an asset's value when the recorded amount no longer reflects its true value. The Asset Revaluation feature handles this.`,
      },
      {
        title: $localize`Updated Depreciation`,
        text: $localize`After the value changes, the system recalculates depreciation from the new value, so the costs charged are fair and reflect the actual asset value.`,
      },
    ],
  },
];

export const FIXED_ASSETS_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`FIXED ASSETS`,
    title: $localize`Manage Fixed Assets From Registration`,
    titleAccent: $localize`to Disposal.`,
    description:
      $localize`SOFICloud handles complete fixed asset accounting: multiple depreciation methods, monthly automatic depreciation journals fully integrated with the general ledger, and separate fiscal and commercial depreciation calculations.`,
  },
  flow: { title: $localize`The fixed asset lifecycle`, steps: FLOW_STEPS },
  highlights: { title: $localize`Full Control Over Every Company Asset.`, items: HIGHLIGHTS },
  details: DETAILS,
};
