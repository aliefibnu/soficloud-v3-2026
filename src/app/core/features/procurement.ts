import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/procurement';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-clipboard-check', title: $localize`Purchase Requisition`, text: $localize`Request the goods your departments need` },
  { icon: 'bi-envelope-paper', title: $localize`Request for Quotation`, text: $localize`Ask suppliers for their best offer` },
  { icon: 'bi-layout-three-columns', title: $localize`Price Comparison`, text: $localize`Compare every quote side by side` },
  { icon: 'bi-patch-check', title: $localize`Online Approval`, text: $localize`Approve documents online` },
  { icon: 'bi-file-earmark-text', title: $localize`Purchase Order`, text: $localize`Issue the official purchase contract` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-grid-1x2',
    title: $localize`Complete Procurement Features`,
    text: $localize`Procurement helps your company obtain the products and services it needs to specification: the right quantity, on time, at good quality and low cost, with excellent service. SOFICloud keeps this process running smoothly.`,
    image: `${IMG}/procu-feature.png`,
  },
  {
    icon: 'bi-activity',
    title: $localize`Detailed Transaction Status Monitoring`,
    text: $localize`Monitor every transaction: PR to PO, PR to GRN, PO to GRN and PO to Supplier Invoice. The system shows a Complete or Outstanding status together with the quantity received so far.`,
    image: `${IMG}/monitoring-procu.png`,
  },
  {
    icon: 'bi-table',
    title: $localize`Tabulation Price`,
    text: $localize`Analyze price comparisons and the transaction terms of every quote you receive. Tabulation Price shows the quotes in side-by-side columns to support faster decisions.`,
    image: `${IMG}/tabulation-price.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'purchase-requisition',
    label: $localize`Purchase Requisition (PR)`,
    title: $localize`Request the Goods Your Company Needs.`,
    accent: $localize`Goods`,
    image: `${IMG}/purchase-requisition.png`,
    points: [
      {
        title: $localize`Request for Goods Needed for Company Activities`,
        text: $localize`A Purchase Requisition is an internal document employees use to tell department managers which items they need for company activities. The department manager can then approve or revise the request, including the type and quantity of goods.`,
      },
      {
        title: $localize`PR as the Basis for Issuing a PO`,
        text: $localize`PR documents help prevent double ordering and orders outside the expected specification. The PR is then used to request price quotations from suppliers (RFQ) before continuing to the Purchase Order process.`,
      },
    ],
  },
  {
    id: 'request-for-quotation',
    label: $localize`Request for Quotation (RFQ)`,
    title: $localize`Get the Best Offer From Your Suppliers.`,
    accent: $localize`Best Offer`,
    image: `${IMG}/rfq.png`,
    points: [
      {
        title: $localize`RFQ as the Initial Procurement Document`,
        text: $localize`A Request for Quotation asks suppliers of goods or services for their best offer in line with the company's specifications and budget. Because the conversation with the vendor starts early, RFQs reduce cancelled purchases, sudden price changes, vendor stock shortages and similar issues.`,
      },
      {
        title: $localize`Price Comparison From Several Suppliers`,
        text: $localize`SOFICloud lets you record offers from up to 4 vendors at once in a single Purchase Request, so every incoming bid can be compared and the procurement process stays transparent and effective.`,
      },
    ],
  },
  {
    id: 'price-comparison',
    label: $localize`Supplier Price Comparison`,
    title: $localize`See Price Comparisons From Suppliers.`,
    accent: $localize`Price Comparisons`,
    intro: $localize`View the bids of every vendor that submitted a quote on one side-by-side report. Department managers can choose a vendor faster with complete data in front of them, and your internal control system becomes more transparent and accountable.`,
    image: `${IMG}/supp-compare.png`,
    points: [],
  },
  {
    id: 'purchase-order',
    label: $localize`Purchase Order (PO)`,
    title: $localize`Your Official Purchase Contract Document.`,
    accent: $localize`Purchase Contract`,
    image: `${IMG}/purchase-order.png`,
    points: [
      {
        title: $localize`PO as the Official Purchase Contract`,
        text: $localize`A Purchase Order summarizes the goods ordered from a supplier and acts as a formal contract for what the buyer wants. It contains the complete purchase terms and the specifications of the goods being purchased.`,
      },
      {
        title: $localize`PO Monitoring of PR and GRN`,
        text: $localize`POs are linked to their requisitions (PR) and goods receipts (GRN), so order progress is shown in real time. Automatic numbering and PO Document Types make transaction analysis sharper, and you can design PO layouts per transaction and add extended fields for extra information.`,
      },
    ],
  },
  {
    id: 'product-mapping',
    label: $localize`Product Mapping`,
    title: $localize`Map Products to Their Main Suppliers.`,
    accent: $localize`Main Suppliers`,
    image: `${IMG}/map-produk.png`,
    points: [
      {
        title: $localize`Key Points for Choosing a Supplier`,
        text: $localize`Price is not the only factor in choosing the right supplier. Their ability to supply the required quantity, product quality, service level and financial capacity all matter. When suppliers score equally on every point, price can be the deciding factor.`,
      },
      {
        title: $localize`Product Mapping in SOFICloud`,
        text: $localize`Once you have identified the right suppliers, map each product to one supplier or to several main suppliers, and rank them by priority based on the service they have provided.`,
      },
    ],
  },
  {
    id: 'part-alias',
    label: $localize`Part Alias & Limit Mode`,
    title: $localize`Alias Naming and Product Restrictions.`,
    accent: $localize`Product Restrictions`,
    image: `${IMG}/supplier.png`,
    points: [
      {
        title: $localize`Part Alias for Easier Reporting`,
        text: $localize`When your internal product names differ from a supplier's, register a special part name and special part code. The alias appears on supplier-facing documents such as the Request for Quotation and Purchase Order.`,
      },
      {
        title: $localize`Limit Mode for Purchase Restrictions`,
        text: $localize`Company policy may allow certain products to be bought only from certain suppliers. With Limit Mode enabled, every transaction with that supplier is limited to the products you specify.`,
      },
    ],
  },
  {
    id: 'quantity-discount',
    label: $localize`Vendor Price List`,
    title: $localize`Purchase Prices With Quantity Discounts.`,
    accent: $localize`Quantity Discounts`,
    image: `${IMG}/supplier-2.png`,
    points: [
      {
        title: $localize`What Is a Quantity Discount?`,
        text: $localize`A quantity discount is a lower price agreed with a supplier for buying larger quantities. For example: 1–10 pieces at the normal price, 11–100 pieces at 20% off, and 101–1,000 pieces at 30% off, and so on.`,
      },
      {
        title: $localize`Automatic Purchase Prices per Supplier`,
        text: $localize`Record every quantity discount agreed with a supplier in the Vendor Price List. When you create a purchase, the system automatically applies the price that matches the quantity.`,
      },
    ],
  },
  {
    id: 'currency-conversion',
    label: $localize`Special Agreements`,
    title: $localize`Purchase Prices With Agreed Exchange Rates.`,
    accent: $localize`Agreed Exchange Rates`,
    icon: 'bi-currency-exchange',
    points: [
      {
        title: $localize`Special Purchase Price Contracts`,
        text: $localize`Companies and suppliers sometimes agree on a special purchase price for a set period, including the exchange rate when buying in a foreign currency. Contracts like this keep raw material costs stable over that period.`,
      },
      {
        title: $localize`Custom Currency Conversion per Supplier`,
        text: $localize`Agree the exchange rate in advance for a set period so prices stay stable. Set a fixed buying rate for specific suppliers in the Master Supplier menu.`,
      },
    ],
  },
  {
    id: 'purchase-report',
    label: $localize`Purchase Analysis`,
    title: $localize`Complete Purchase Analysis Reports.`,
    accent: $localize`Purchase Analysis`,
    image: `${IMG}/detail-09-purchase-report.svg`,
    points: [
      {
        title: $localize`Many Purchase Report Variations`,
        text: $localize`Report purchases by date, supplier, purchaser, division, department or zone, and sort them by product, product group or product category.`,
      },
      {
        title: $localize`Purchasing Data Filtering`,
        text: $localize`Filter reports by supplier, product or any other available field, in detail or summary form. TOP Purchase analysis ranks purchases from largest to smallest with an adjustable number of rows. Every report can be exported to Excel or PDF.`,
      },
    ],
  },
];

export const PROCUREMENT_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`PROCUREMENT OF GOODS AND SERVICES`,
    title: $localize`Professionally Manage Procurement.`,
    titleAccent: $localize`Easy and Controlled.`,
    description:
      $localize`Set up systematic procurement procedures, from Purchase Requisitions and Requests for Quotation to comparing every incoming price offer and approving documents online before a Purchase Order is issued.`,
  },
  flow: { title: $localize`The SOFICloud procurement flow`, steps: FLOW_STEPS },
  highlights: { title: $localize`Everything You Need to Buy With Confidence.`, items: HIGHLIGHTS },
  details: DETAILS,
};
