import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

const IMG = 'images/solutions';

const DETAILS: FeatureDetail[] = [
  {
    id: 'customer-zoning',
    label: $localize`Customer Zoning`,
    title: $localize`Map Customers by Region.`,
    accent: $localize`by Region`,
    image: `${IMG}/distributor2.png`,
    points: [
      {
        title: $localize`Better Sales Coverage`,
        text: $localize`Zoning makes sales coverage more effective. Use zones to design delivery routes and canvassing, and reach every customer in an area.`,
      },
    ],
  },
  {
    id: 'delivery-planning',
    label: $localize`Delivery Planning`,
    title: $localize`Organize Deliveries With Delivery Planning.`,
    accent: $localize`Delivery Planning`,
    image: 'images/sales/delivery-planning.jpg',
    points: [
      {
        title: $localize`On-Time Deliveries`,
        text: $localize`For distributors, fast and reliable delivery is critical. Delivery Planning maps every Delivery Order to be sent according to demand and schedule.`,
      },
      {
        title: $localize`Zones, Distances, Fleets and Drivers`,
        text: $localize`Customers are grouped into zones, and each customer's distance from the warehouse sets the standard fuel cost. Fleets are grouped by vehicle type, engine type and maximum payload, so delivery documents are organized by zone, vehicle and driver.`,
      },
    ],
  },
  {
    id: 'customer-category',
    label: $localize`Customer Category`,
    title: $localize`Segment Customers Into Categories.`,
    accent: $localize`Categories`,
    image: `${IMG}/distributor4.png`,
    points: [
      {
        title: $localize`Up to 5 Category Levels`,
        text: $localize`Segment customers by business type, products needed, turnover, payment record and more, with up to 5 category levels. Use categories to target promotions, set prices for specific customers, introduce new products and understand customer needs.`,
      },
    ],
  },
  {
    id: 'price-category',
    label: $localize`Price Category`,
    title: $localize`Set Selling Prices by Customer Category.`,
    accent: $localize`Selling Prices`,
    image: `${IMG}/distributor5.png`,
    points: [
      {
        title: $localize`Default Price Category per Customer`,
        text: $localize`Create price categories such as wholesale, retail and general, and give each customer a default price category to speed up sales transactions. Wholesale prices are usually lower than retail, and retail lower than general.`,
      },
    ],
  },
  {
    id: 'warehouse',
    label: $localize`Multi Location & Warehouse`,
    title: $localize`Manage Multiple Locations and Warehouses.`,
    accent: $localize`Locations and Warehouses`,
    image: `${IMG}/distributor6.png`,
    points: [
      {
        title: $localize`Make the Most of Warehouse Space`,
        text: $localize`Define multiple storage locations and multiple warehouses in each, and track capacity. When the system matches your physical layout, picking is faster and more accurate.`,
      },
    ],
  },
  {
    id: 'product-specification',
    label: $localize`Product Dimensions & Specifications`,
    title: $localize`Product Dimensions and Specifications.`,
    accent: $localize`Dimensions and Specifications`,
    image: 'images/inventory/prod-spec.png',
    points: [
      {
        title: $localize`Volumetric Calculation for Shipping`,
        text: $localize`Register length, width, height and weight to calculate product volume for every shipment, for your own or rented transport.`,
      },
      {
        title: $localize`Detailed Specifications`,
        text: $localize`Add box contents, drawing number, BOM version, ingredients, rating and photos, and show them on documents that need them.`,
      },
    ],
  },
  {
    id: 'credit-limit',
    label: $localize`Credit Limit`,
    title: $localize`Protect Transactions With Credit Limits.`,
    accent: $localize`Credit Limits`,
    image: `${IMG}/distributor8.png`,
    points: [
      {
        title: $localize`Automatic Control of Risky Customers`,
        text: $localize`Limit sales per transaction or by total unpaid balance for each customer, so the system controls customers with payment problems automatically.`,
      },
    ],
  },
  {
    id: 'multi-address',
    label: $localize`Multi Address`,
    title: $localize`Separate Addresses for Quotes, Shipping and Billing.`,
    accent: $localize`Quotes, Shipping and Billing`,
    image: `${IMG}/distributor9.png`,
    points: [
      {
        title: $localize`The Right Address on Every Document`,
        text: $localize`Record quotation, delivery and billing addresses for each customer. Each transaction picks the right one automatically, and printed documents follow your settings.`,
      },
    ],
  },
  {
    id: 'stock-card',
    label: $localize`Stock Card Report`,
    title: $localize`Follow Every Stock Movement.`,
    accent: $localize`Every Stock Movement`,
    image: `${IMG}/distributor10.png`,
    points: [
      {
        title: $localize`Detailed Movements, Automatically`,
        text: $localize`Every stockable product gets a stock card showing the date and time of each movement, the transaction number, the person responsible, and the quantity and unit in and out.`,
      },
    ],
  },
  {
    id: 'inventory-movement',
    label: $localize`Inventory Movement Report`,
    title: $localize`Know the Value of Your Stock.`,
    accent: $localize`Value of Your Stock`,
    image: `${IMG}/distributor11.png`,
    points: [
      {
        title: $localize`Stock Movements With Cost`,
        text: $localize`The Inventory Movement Report adds cost to the stock card using FIFO or Average, and is the basis for Cost of Goods Sold in your profit and loss statement.`,
      },
    ],
  },
];

export const DISTRIBUTION_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`SOFICLOUD FOR TRADING & DISTRIBUTION`,
    title: $localize`Sell and Deliver`,
    titleAccent: $localize`More Efficiently.`,
    description:
      $localize`Reliable features for managing sales and distribution to your customers: credit limit protection, customer segmentation, zoning and Delivery Planning to get goods to customers effectively and efficiently.`,
  },
  flow: {
    title: $localize`Distribution in SOFICloud`,
    steps: [
      { icon: 'bi-people', title: $localize`Segment Customers`, text: $localize`Categories, zones and price categories` },
      { icon: 'bi-shield-check', title: $localize`Protect Credit`, text: $localize`Credit limits per customer` },
      { icon: 'bi-file-earmark-check', title: $localize`Take Orders`, text: $localize`Quotations and sales orders` },
      { icon: 'bi-truck', title: $localize`Plan Deliveries`, text: $localize`By zone, vehicle and driver` },
      { icon: 'bi-box-seam', title: $localize`Control Stock`, text: $localize`Warehouses, stock cards and valuation` },
    ],
  },
  related: {
    title: $localize`Features Distributors Rely On.`,
    routes: [
      '/features/sales',
      '/features/inventory',
      '/features/procurement',
      '/features/ar-ap-module',
      '/features/cash-bank',
      '/features/transaction-analysis-report',
    ],
  },
  details: DETAILS,
};
