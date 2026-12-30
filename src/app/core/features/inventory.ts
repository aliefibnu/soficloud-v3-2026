import { IconItem } from '../models';
import { FeatureDetail, FeatureHighlight, FeaturePageContent } from './feature-page';

const IMG = 'images/inventory';

const FLOW_STEPS: IconItem[] = [
  { icon: 'bi-box-arrow-in-down', title: $localize`Receive`, text: $localize`GRN against purchase orders` },
  { icon: 'bi-grid-3x3-gap', title: $localize`Store`, text: $localize`Warehouses, racks, levels and shelves` },
  { icon: 'bi-clipboard-data', title: $localize`Control`, text: $localize`Stock taking, re-order points, lots and serials` },
  { icon: 'bi-truck', title: $localize`Deliver`, text: $localize`Delivery orders against sales orders` },
  { icon: 'bi-file-earmark-bar-graph', title: $localize`Report`, text: $localize`Stock card and inventory movement` },
];

const HIGHLIGHTS: FeatureHighlight[] = [
  {
    icon: 'bi-diagram-3',
    title: $localize`Integrated Inventory System`,
    text: $localize`Inventory is integrated with every transaction that moves stock in or out: GRN, DO, returns, assembly, transfers and more. Stock movement reports are available in real time.`,
    image: `${IMG}/sistem-persediaan-1.png`,
  },
  {
    icon: 'bi-arrow-left-right',
    title: $localize`Perpetual or Periodic`,
    text: $localize`Choose how inventory is recorded. The periodic system journals inventory at the end of the accounting period; the perpetual system updates the inventory account with every stock transaction.`,
    image: `${IMG}/sistem-persediaan-2.png`,
  },
  {
    icon: 'bi-calculator',
    title: $localize`FIFO or Average Costing`,
    text: $localize`Value inventory with FIFO, where the oldest stock is sold first, or Average, which blends the cost of lower- and higher-priced purchases.`,
    image: `${IMG}/note-metode.png`,
  },
];

const DETAILS: FeatureDetail[] = [
  {
    id: 'goods-receive-note',
    label: $localize`Goods Receive Note (GRN)`,
    title: $localize`Record Every Goods Receipt.`,
    accent: $localize`Goods Receipt`,
    image: `${IMG}/grn.png`,
    points: [
      {
        title: $localize`Verify Orders and Incoming Goods`,
        text: $localize`Supplier deliveries arrive with a delivery note showing the date, items, quantities and PO number. The storeman checks that the items and quantities match the order and that nothing is damaged.`,
      },
      {
        title: $localize`GRN as Proof of Receipt`,
        text: $localize`The storeman records a Goods Receive Note and prints the receipt, confirming the goods were received, checked and match the order. Every step of the receiving procedure is linked and reported automatically.`,
      },
    ],
  },
  {
    id: 'po-vs-grn',
    label: $localize`Outstanding PO Against GRN`,
    title: $localize`Monitor Purchase Orders Against Receipts.`,
    accent: $localize`Against Receipts`,
    image: `${IMG}/dashboard-po.png`,
    points: [
      {
        title: $localize`Procurement Dashboard`,
        text: $localize`A dedicated dashboard in the Procurement module shows the status of purchase orders against goods receipts.`,
      },
      {
        title: $localize`Outstanding PO Against GRN`,
        text: $localize`The dashboard counts the POs whose receipts are not yet complete. Each PO shows an Outstanding or Complete status, and its lines show the quantity received and still outstanding for every item.`,
      },
    ],
  },
  {
    id: 'purchase-return',
    label: $localize`Purchase Return`,
    title: $localize`Return Goods to Suppliers.`,
    accent: $localize`Suppliers`,
    image: `${IMG}/purchase-return.png`,
    points: [
      {
        title: $localize`When Deliveries Do Not Match the Order`,
        text: $localize`Record a Purchase Return when goods go back to the supplier because they are damaged or were sent in error. The returned quantity is removed from the warehouse.`,
      },
      {
        title: $localize`Accounting for Purchase Returns`,
        text: $localize`Returns are recorded in the financial statements as a purchase returns journal, so stock movements are traceable and losses can be calculated. Print the return document, then record the journal and print the voucher in AP Debit Note.`,
      },
    ],
  },
  {
    id: 'delivery-order',
    label: $localize`Delivery Order (DO)`,
    title: $localize`Deliver What Customers Ordered.`,
    accent: $localize`Customers Ordered`,
    image: `${IMG}/do.png`,
    points: [
      {
        title: $localize`What a Delivery Order Does`,
        text: $localize`A Delivery Order instructs the delivery of goods a customer has ordered, as agreed between seller and buyer. It usually follows the buyer's PO and your Sales Order.`,
      },
      {
        title: $localize`Information on the DO`,
        text: $localize`Besides item details, the DO shows the shipping agent, delivery address, vehicle and the staff involved in the delivery. Add other information when needed.`,
      },
      {
        title: $localize`Stock Reduction and Inventory Journal`,
        text: $localize`A DO reduces warehouse stock and records the inventory journal.`,
      },
    ],
  },
  {
    id: 'so-vs-do',
    label: $localize`Outstanding SO Against DO`,
    title: $localize`Monitor Sales Orders Against Deliveries.`,
    accent: $localize`Against Deliveries`,
    image: `${IMG}/monitoring-so.png`,
    points: [
      {
        title: $localize`Sales Dashboard`,
        text: $localize`A dedicated dashboard in the Sales module shows the status of sales orders against deliveries.`,
      },
      {
        title: $localize`Outstanding SO Against DO`,
        text: $localize`The dashboard counts the Sales Orders whose deliveries are not yet complete. Click the count to see the list and open any transaction directly.`,
      },
    ],
  },
  {
    id: 'sales-return',
    label: $localize`Sales Return`,
    title: $localize`Accept Returns From Customers.`,
    accent: $localize`Returns`,
    image: `${IMG}/sales-return.jpg`,
    points: [
      {
        title: $localize`When Deliveries Do Not Match the Sales Order`,
        text: $localize`Record a Sales Return when a customer sends goods back for a valid reason. The returned quantity goes back into the warehouse.`,
      },
      {
        title: $localize`Accounting for Sales Returns`,
        text: $localize`Sales returns are recorded as a sales returns journal, so stock movements are traceable and losses can be calculated. Print the return document, then record the journal and print the voucher in AR Credit Note.`,
      },
    ],
  },
  {
    id: 'warehouse',
    label: $localize`Multi Location & Warehouse`,
    title: $localize`Manage Multiple Locations and Warehouses.`,
    accent: $localize`Locations and Warehouses`,
    image: `${IMG}/detail-07-warehouse.svg`,
    points: [
      {
        title: $localize`Locations and Warehouses`,
        text: $localize`Define multiple storage locations and multiple warehouses within each. The system helps you make the most of warehouse space by tracking capacity.`,
      },
      {
        title: $localize`Match the System to the Real Layout`,
        text: $localize`How goods are laid out determines how quickly and accurately they are picked. When the system matches the physical layout, stock management runs better.`,
      },
      {
        title: $localize`Re-Order Point`,
        text: $localize`Knowing when to re-order is often the hard part. SOFICloud monitors stock availability so warehouse staff can contact suppliers before supplies run low.`,
      },
    ],
  },
  {
    id: 'multi-rack',
    label: $localize`Multi Rack, Level, Column & Shelf`,
    title: $localize`Know Exactly Where Every Item Is Stored.`,
    accent: $localize`Every Item`,
    image: `${IMG}/multi-rack.png`,
    points: [
      {
        title: $localize`Manual Storage Is Risky`,
        text: $localize`Managing goods manually wastes time, especially with many items and categories, and risks losses from inaccurate records or late shipments.`,
      },
      {
        title: $localize`Rack-Based Storage`,
        text: $localize`Divide each rack into levels and column numbers; the exact position of an item is its shelf. Each item has a default location, which speeds up put-away, picking and shipping and makes the most of your space.`,
      },
    ],
  },
  {
    id: 'multi-uom',
    label: $localize`Multi Unit of Measurement (UoM)`,
    title: $localize`Buy and Sell in Any Unit.`,
    accent: $localize`Any Unit`,
    image: `${IMG}/detail-09-multi-uom.svg`,
    points: [
      {
        title: $localize`Define Conversion Units`,
        text: $localize`Purchases often use larger units such as boxes, while stock is kept in a base unit such as pieces. Multi UoM handles the conversion.`,
      },
      {
        title: $localize`Automatic Conversion on the Stock Card`,
        text: $localize`Once conversions are registered, they are applied automatically. If a box holds 12 pieces, buying 10 boxes of Product A adds 120 pieces to its stock card. Register several conversion levels at once.`,
      },
    ],
  },
  {
    id: 'stock-taking',
    label: $localize`Stock Taking`,
    title: $localize`Match System Stock to Physical Stock.`,
    accent: $localize`Physical Stock`,
    image: `${IMG}/stock-opname.png`,
    points: [
      {
        title: $localize`Reconcile System and Warehouse`,
        text: $localize`Stock taking reconciles accounting records with the stock in the warehouse. It produces the actual stock, system stock and variance, and accounting then records the cost or income journal for the difference.`,
      },
      {
        title: $localize`Essential for Internal Control`,
        text: $localize`Stock taking confirms how much stock you really have and prevents losses from counting errors.`,
      },
      {
        title: $localize`Count as Often as You Need`,
        text: $localize`Run stock taking yearly, every 6 months, every 3 months or even monthly, according to company policy.`,
      },
    ],
  },
  {
    id: 'barcode',
    label: $localize`Barcode / QR Code Support`,
    title: $localize`Identify Products With Barcodes and QR Codes.`,
    accent: $localize`Barcodes and QR Codes`,
    image: `${IMG}/barcode.png`,
    points: [
      {
        title: $localize`Why Barcodes Matter`,
        text: $localize`Barcodes are read quickly by machine and make each product easy to tell apart. Barcodes and QR codes can also carry important information about a product or transaction.`,
      },
      {
        title: $localize`Barcodes in Manufacturing`,
        text: $localize`Manufacturers need to trace a product from raw material through work in process to finished goods. SOFICloud supports barcodes and QR codes to make that tracking easy.`,
      },
    ],
  },
  {
    id: 'serial-number',
    label: $localize`Product Serial Number`,
    title: $localize`Track Products by Serial Number.`,
    accent: $localize`Serial Number`,
    image: `${IMG}/serial-number.jpg`,
    points: [
      {
        title: $localize`Why Use Serial Numbers`,
        text: $localize`Serial numbers are common on electronics for security and identification. They let you trace each unit through receipt, storage and distribution, including which supplier it came from and which customer bought it.`,
      },
      {
        title: $localize`Serial Numbers in SOFICloud`,
        text: $localize`Mark a product as serialized, then scan its serial number in every transaction that increases or decreases stock. Monitoring and tracing become straightforward.`,
      },
    ],
  },
  {
    id: 'product-specification',
    label: $localize`Product Dimension & Specification`,
    title: $localize`Complete Product Dimensions and Specifications.`,
    accent: $localize`Dimensions and Specifications`,
    image: `${IMG}/prod-spec.png`,
    points: [
      {
        title: $localize`Dimensions for Volumetric Calculation`,
        text: $localize`Register length, width, height and weight so the system can calculate product volume for every shipment, for your own or rented transport.`,
      },
      {
        title: $localize`Product Specifications`,
        text: $localize`Add box contents, drawing number, BOM version, ingredients, rating and product photos, and show them on documents that need detailed specifications.`,
      },
    ],
  },
  {
    id: 'lot-number',
    label: $localize`Lot Number Tracking`,
    title: $localize`Trace Every Batch With Lot Numbers.`,
    accent: $localize`Lot Numbers`,
    image: `${IMG}/lot-number.png`,
    points: [
      {
        title: $localize`Why Lot Numbers Matter`,
        text: $localize`A lot number identifies goods produced in a given period. Lot numbers support quality standards and let you trace products when something goes wrong.`,
      },
      {
        title: $localize`Lot Numbers in SOFICloud`,
        text: $localize`Scan the lot number when goods are received (GRN) and when they are used in production. Finished goods can carry lot numbers too, from production through distribution.`,
      },
    ],
  },
  {
    id: 'stock-card',
    label: $localize`Stock Card Report`,
    title: $localize`Follow Every Stock Movement in Real Time.`,
    accent: $localize`in Real Time`,
    image: `${IMG}/stock-card-report.png`,
    points: [
      {
        title: $localize`Detailed Movements, Live`,
        text: $localize`Every stockable product gets a stock card automatically, showing the date and time of each movement, the transaction number, the person responsible, and the quantity and unit in and out.`,
      },
      {
        title: $localize`Why the Stock Card Matters`,
        text: $localize`The stock card is a key audit tool. Use it to trace irregularities, find fast- and slow-moving items, and control minimum stock and re-order points.`,
      },
    ],
  },
  {
    id: 'inventory-movement',
    label: $localize`Inventory Movement Report`,
    title: $localize`Value Your Inventory Accurately.`,
    accent: $localize`Accurately`,
    image: `${IMG}/inv-mov-report.png`,
    points: [
      {
        title: $localize`Calculate Material Cost`,
        text: $localize`Where the stock card shows quantities, the Inventory Movement Report adds cost using FIFO or Average. Use it to calculate material cost for COGS in manufacturing, or gross profit in trading.`,
      },
      {
        title: $localize`Inventory Value for the Balance Sheet`,
        text: $localize`The report also serves as the inventory subsidiary ledger, in detail per product or summarized per product or product group, to support the inventory value on your balance sheet.`,
      },
    ],
  },
];

export const INVENTORY_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`INVENTORY MODULE`,
    title: $localize`Track Inventory in Real Time`,
    titleAccent: $localize`Across Every Warehouse.`,
    description:
      $localize`SOFICloud makes even complex inventory easy to track. Keep stock available for production and sales against minimum stock levels, with reliable information on goods in and out, stock in every warehouse, movement history and minimum/maximum stock.`,
  },
  flow: { title: $localize`Inventory in SOFICloud`, steps: FLOW_STEPS },
  highlights: { title: $localize`Complete and Integrated Inventory.`, items: HIGHLIGHTS },
  details: DETAILS,
};
