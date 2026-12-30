import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/sales';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-person-vcard', title: $localize`Customer Profile`, text: $localize`Category, zone, addresses and credit limit` },
  { icon: 'bi-envelope-paper', title: $localize`Sales Quotation`, text: $localize`Offer products, prices and terms` },
  { icon: 'bi-file-earmark-check', title: $localize`Sales Order`, text: $localize`Confirm the agreed sales contract` },
  { icon: 'bi-truck', title: $localize`Delivery`, text: $localize`Plan routes, fleets and drivers by zone` },
  { icon: 'bi-bar-chart-line', title: $localize`Sales Analysis`, text: $localize`TOP N and in-depth sales reports` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-diagram-3',
    title: $localize`Complete Sales & Distribution`,
    text: $localize`Manage sales and product distribution to customers, integrated with financial accounting, material requirements and production planning through MRP so every department works from the same process.`,
    image: `${IMG}/sales-feature.png`,
  },
  {
    icon: 'bi-activity',
    title: $localize`Transaction Progress Monitoring`,
    text: $localize`Track every stage in real time: Sales Quotations to orders, Sales Orders to deliveries, and Sales Orders to customer payments.`,
    image: `${IMG}/monitoring-progress.png`,
  },
  {
    icon: 'bi-graph-up-arrow',
    title: $localize`Complete Sales Analysis Reports`,
    text: $localize`See complete, real-time sales reports from many angles, including TOP N Sales by customer, product, division or department for any period, for a fast and accurate view of business progress.`,
    image: `${IMG}/report-analisa.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'sales-quotation',
    label: $localize`Sales Quotation (SQ)`,
    title: $localize`Send Complete, Professional Quotations.`,
    accent: $localize`Professional Quotations`,
    image: `${IMG}/detail-01-sales-quotation.svg`,
    points: [
      {
        title: $localize`Documents for Price Offers`,
        text: $localize`A Sales Quotation offers your products and selling prices. Prospective buyers review it and either accept the offer or come back to negotiate.`,
      },
      {
        title: $localize`Complete Terms of Sale`,
        text: $localize`Each quotation includes the full terms of sale: lead time, how long the price is valid, product guarantees and other key details, so customers can evaluate and compare offers in detail.`,
      },
      {
        title: $localize`SQ Monitoring of Sales Orders`,
        text: $localize`Every quotation shows its document status (outstanding or complete) against the Sales Orders it produces, and is connected to the dashboard.`,
      },
    ],
  },
  {
    id: 'sales-order',
    label: $localize`Sales Order (SO)`,
    title: $localize`Sales Orders as Your Sales Contract.`,
    accent: $localize`Sales Contract`,
    image: `${IMG}/so.jpg`,
    points: [
      {
        title: $localize`SO as the Sales Contract Document`,
        text: $localize`A Sales Order is issued after you receive the customer's Purchase Order. It describes the goods being sold, the quantity, the selling price and all terms agreed with the buyer.`,
      },
      {
        title: $localize`Monitor the Sales Process Through the SO`,
        text: $localize`For internal control, the Sales Order tracks deliveries and invoices already issued and still to come. For partial shipments, the system shows exactly how much has been sent and how much is still outstanding.`,
      },
      {
        title: $localize`Minimize Human Error`,
        text: $localize`Short or excess deliveries, and documents with an unknown delivery status, are caught by the system instead of slipping through.`,
      },
    ],
  },
  {
    id: 'credit-limit',
    label: $localize`Credit Limit`,
    title: $localize`Protect Transactions With Credit Limits.`,
    accent: $localize`Credit Limits`,
    image: `${IMG}/credit-limit.png`,
    points: [
      {
        title: $localize`Limit Credit per Customer`,
        text: $localize`Set a maximum credit amount for each customer, either per transaction or for the total of unpaid transactions.`,
      },
      {
        title: $localize`Credit Limits to Control Cash Flow`,
        text: $localize`The system controls customers with payment problems automatically: a notification appears when an SO or DO that exceeds the limit is confirmed. Use User Approval if you want the limit to act only as a warning, so approved transactions can continue.`,
      },
    ],
  },
  {
    id: 'customer-category',
    label: $localize`Customer Category`,
    title: $localize`Segment Customers Into Categories.`,
    accent: $localize`Categories`,
    image: `${IMG}/customer-category.png`,
    points: [
      {
        title: $localize`Segmentation for Detailed Mapping`,
        text: $localize`Businesses with many customers need a detailed view of them. Segment customers by business type, products needed, turnover, payment record or loyalty.`,
      },
      {
        title: $localize`Up to 5 Category Levels`,
        text: $localize`Well-organized customer data makes it easier to target promotions, set prices, introduce new products and understand what customers need. Set up to 5 category levels to match your business.`,
      },
    ],
  },
  {
    id: 'customer-zoning',
    label: $localize`Customer Zoning`,
    title: $localize`Map Customers by Sales Territory.`,
    accent: $localize`Sales Territory`,
    image: `${IMG}/zone-customer.png`,
    points: [
      {
        title: $localize`Territory-Based Mapping`,
        text: $localize`For distribution companies, managing sales by territory is essential. Good regional mapping improves sales coverage, shipping route design and canvassing, so you can reach every potential customer in an area.`,
      },
      {
        title: $localize`Manage Costs More Effectively`,
        text: $localize`Zoning gives clear activity standards, so deliveries, customer visits and surveys become more measurable and focused.`,
      },
    ],
  },
  {
    id: 'delivery-planning',
    label: $localize`Delivery Planning`,
    title: $localize`Plan Deliveries Efficiently.`,
    accent: $localize`Deliveries`,
    image: `${IMG}/delivery-planning.jpg`,
    points: [
      {
        title: $localize`Effective and Efficient Deliveries`,
        text: $localize`Group deliveries by customer zone, vehicle and driver so every trip is planned in advance, fleet capacity is used well and goods reach customers on time.`,
      },
      {
        title: $localize`Customer Territory Mapping`,
        text: $localize`Customers are grouped into zones in the customer master, and each customer's distance from the delivery warehouse sets the standard fuel cost. Fleets are grouped by vehicle type, engine type and maximum payload, so delivery documents are organized by zone, vehicle and driver.`,
      },
    ],
  },
  {
    id: 'multi-address',
    label: $localize`Multi Address`,
    title: $localize`Separate Addresses for Quotes, Shipping and Billing.`,
    accent: $localize`Quotes, Shipping and Billing`,
    image: `${IMG}/multi-adress.png`,
    points: [
      {
        title: $localize`Multiple Addresses per Customer`,
        text: $localize`Record several addresses for one customer in the customer master: one for price quotations, one for deliveries (delivery orders) and one for invoices.`,
      },
      {
        title: $localize`Automatic Addresses on Documents`,
        text: $localize`Each transaction picks the right address automatically, and printed documents show the address according to your settings.`,
      },
    ],
  },
  {
    id: 'customer-part-alias',
    label: $localize`Customer Part Alias`,
    title: $localize`Custom Product Names per Customer.`,
    accent: $localize`per Customer`,
    image: `${IMG}/name-product.png`,
    points: [
      {
        title: $localize`Different Product Names Across Customers`,
        text: $localize`Customers often use their own names for the products you supply, and with many customers this quickly becomes complex.`,
      },
      {
        title: $localize`Part Alias in the Customer Master`,
        text: $localize`Register a Part Alias for any product in the customer master. Every document for that customer then uses their name for the product, while your internal product names stay unchanged.`,
      },
    ],
  },
  {
    id: 'price-category',
    label: $localize`Price Category`,
    title: $localize`Set Selling Prices by Category.`,
    accent: $localize`Selling Prices`,
    image: `${IMG}/price-category.png`,
    points: [
      {
        title: $localize`Stay Competitive`,
        text: $localize`Besides good product quality, the right selling price helps a product compete. Prices are often lower when customers buy larger quantities.`,
      },
      {
        title: $localize`Register Multiple Price Categories`,
        text: $localize`Create price categories such as wholesale, retail and general, and set a price for each product in each category. Wholesale prices are usually lower than retail, and retail lower than general.`,
      },
    ],
  },
  {
    id: 'top-n-sales',
    label: $localize`TOP N Sales Report`,
    title: $localize`Understand Your Sales From Every Angle.`,
    accent: $localize`Every Angle`,
    image: `${IMG}/top-n-sales.png`,
    points: [
      {
        title: $localize`Why Sales Analysis Matters`,
        text: $localize`Sales reports show whether a business is succeeding. A comprehensive report shows business progress from many perspectives for any period.`,
      },
      {
        title: $localize`Many Sales Data Variables`,
        text: $localize`Analyze which products sold, to whom, which product types sold best and when, which salespeople made the sales, which branches sold most, and more.`,
      },
      {
        title: $localize`Comprehensive Sales Reporting`,
        text: $localize`Use these reports to set targets, project revenue, improve quality control, evaluate performance and account for investors' capital.`,
      },
    ],
  },
];

export const SALES_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`SALES MODULE`,
    title: $localize`Win New Customers.`,
    titleAccent: $localize`Grow Every Relationship.`,
    description:
      $localize`The SOFICloud Sales module covers the full customer transaction cycle, from complete customer profiles to detailed records of every sale, with the reports and in-depth analysis you need to manage it.`,
  },
  flow: { title: $localize`The SOFICloud sales cycle`, steps: FLOW_STEPS },
  highlights: { title: $localize`Manage the Whole Customer Cycle.`, items: HIGHLIGHTS },
  details: DETAILS,
};
