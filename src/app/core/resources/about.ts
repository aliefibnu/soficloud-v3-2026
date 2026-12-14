import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

/*
 * Source: soficloud.com/about (English copy, lightly edited). The "Meet Our Team"
 * section is intentionally left out. The source's stock photos are replaced with
 * icon panels; the corporate values had names only, so their one-line
 * descriptions are written from the mission statement.
 */

const DETAILS: FeatureDetail[] = [
  {
    id: 'our-approach',
    label: $localize`01 / Our Approach`,
    title: $localize`Build a Strong and Reliable ERP System at Affordable Prices.`,
    accent: $localize`Strong and Reliable`,
    intro:
      $localize`We built the SOFICloud Simple ERP System to change the belief that ERP systems are complicated, overly complex, difficult to implement and very expensive. Our team is passionate about changing that belief, so that our products can be implemented and operated in a simpler but efficient and beneficial way.`,
    image: 'images/about/inforsys-soficloud.png',
    points: [
      {
        title: $localize`Strong, Reliable and Affordable`,
        text: $localize`Our goal is to build a strong and reliable ERP system at a price that growing companies can afford.`,
      },
    ],
  },
  {
    id: 'since-1998',
    label: $localize`02 / Our History`,
    title: $localize`Developed Since 1998.`,
    accent: $localize`Since 1998`,
    intro:
      $localize`We have been developing our software since 1998. Slowly but surely, our products and our customers grew, and many companies began to trust us with their financial system and their ERP system as a whole.`,
    icon: 'bi-calendar-check',
    points: [
      {
        title: $localize`Trust Is Our Main Capital`,
        text: $localize`That trust, and the opportunities that come with it, drive us to keep improving and developing our products to become stronger and more reliable.`,
      },
    ],
  },
  {
    id: 'research-development',
    label: $localize`03 / Research & Development`,
    title: $localize`Continuous Product Research & Development.`,
    accent: $localize`Research & Development`,
    intro:
      $localize`Our products grow with the features we build from the many real cases we meet in the field. We also keep improving the technology, so the product adapts to the progress of the times.`,
    icon: 'bi-lightbulb',
    points: [],
    list: [
      { title: $localize`Field-proven features`, text: $localize`built from real customer cases` },
      { title: $localize`Modern technology`, text: $localize`updated as the times change` },
      { title: $localize`Cloud computing`, text: $localize`a more efficient and affordable option` },
      { title: $localize`Responsive design`, text: $localize`usable on many types of device` },
    ],
  },
  {
    id: 'segmentation',
    label: $localize`04 / Who We Serve`,
    title: $localize`Built for Small and Medium Industries.`,
    accent: $localize`Small and Medium Industries`,
    intro:
      $localize`Our focus is small and medium industries. Companies at this level often find it difficult to implement ERP software that is too complex, such as MS Dynamics, Oracle ERP, Epicor or SAP.`,
    icon: 'bi-buildings',
    points: [
      {
        title: $localize`Not Too Complex, Not Too Expensive`,
        text: $localize`Besides the price, high-end ERP software is designed for large industries with highly complex processes. Running it is too complicated for companies whose business processes are simpler than those of large enterprises.`,
      },
    ],
  },
  {
    id: 'commitment',
    label: $localize`05 / Our Commitment`,
    title: $localize`Committed to Being the Best Solution for Your IT Needs.`,
    accent: $localize`the Best Solution`,
    intro:
      $localize`We are here for the needs of small and medium industries. Companies can use a complete manufacturing module that is much simpler to implement.`,
    icon: 'bi-patch-check',
    points: [
      {
        title: $localize`Growing With Our Customers`,
        text: $localize`With a strong commitment to remain the best solution for our customers, we aim to keep growing and to provide the best service for medium-sized industries, especially in our beloved Indonesia.`,
      },
    ],
  },
  {
    id: 'vision',
    label: $localize`Our Vision`,
    title: $localize`A Pioneer Partner for Our Customers.`,
    accent: $localize`Pioneer Partner`,
    intro:
      $localize`To be a pioneer partner of our customers by providing innovative IT solutions that support their business growth and development in the future.`,
    icon: 'bi-eye',
    points: [],
  },
  {
    id: 'mission',
    label: $localize`Our Mission`,
    title: $localize`What Guides Our Work Every Day.`,
    accent: $localize`Every Day`,
    icon: 'bi-bullseye',
    points: [
      {
        title: $localize`Ethics and Integrity`,
        text: $localize`Carry out company activities with good ethics, discipline, honesty and integrity.`,
      },
      {
        title: $localize`Quality Applications`,
        text: $localize`Build high-quality, easy and reliable applications with the latest technology, to provide optimal solutions for the business world.`,
      },
      {
        title: $localize`The Best Service`,
        text: $localize`Provide the best service for customer satisfaction, with guaranteed quality and accuracy at competitive prices.`,
      },
      {
        title: $localize`Continuous Research`,
        text: $localize`Develop integrated, continuous research to keep creating high-quality products that are well accepted by the business world.`,
      },
    ],
  },
];

export const ABOUT_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`ABOUT SOFICLOUD`,
    title: $localize`Strong, Reliable ERP`,
    titleAccent: $localize`at an Affordable Price.`,
    description:
      $localize`SOFICloud is developed by PT Inforsys Indonesia. Since 1998 we have been building ERP that is simpler to implement and operate, for small and medium industries.`,
    exploreLabel: $localize`Our Story`,
  },
  flow: {
    title: $localize`Our Corporate Values`,
    numbered: false,
    steps: [
      { icon: 'bi-shield-check', title: $localize`Integrity`, text: $localize`Honest, ethical and disciplined in everything we do.` },
      { icon: 'bi-lightbulb', title: $localize`Innovation`, text: $localize`Innovative IT solutions that keep pace with technology.` },
      { icon: 'bi-people', title: $localize`Teamwork`, text: $localize`A solid team that works well together, and with you.` },
      { icon: 'bi-chat-dots', title: $localize`Communication`, text: $localize`Close, frequent contact with every customer.` },
      { icon: 'bi-feather', title: $localize`Simplicity`, text: $localize`ERP that is simpler to implement and operate.` },
    ],
  },
  details: DETAILS,
};
