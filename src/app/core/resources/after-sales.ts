import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

/*
 * Sources: the brief (support is delivered by Inforsys itself, not a third party,
 * over several channels including a WhatsApp group to speed up response),
 * soficloud.com/annual-maintenance (support services) and SOFICloud website v75
 * ("Ongoing After-Sales Support" reason). No response-time figures are promised.
 */

const DETAILS: FeatureDetail[] = [
  {
    id: 'direct-support',
    label: $localize`01 / Direct From Inforsys`,
    title: $localize`Supported by Inforsys, Not a Third Party.`,
    accent: $localize`Not a Third Party`,
    intro:
      $localize`Every support request is handled by PT Inforsys Indonesia, the team that develops and implements SOFICloud. There is no outsourced helpdesk and no hand-off to a reseller.`,
    icon: 'bi-building-check',
    points: [
      {
        title: $localize`People Who Know Your System`,
        text: $localize`The company that builds the product and configured your implementation answers your questions, so you never have to explain your setup from scratch.`,
      },
      {
        title: $localize`One Party, Clear Responsibility`,
        text: $localize`Inforsys is accountable for the product, your configuration and the fix, so issues are not passed between vendors.`,
      },
    ],
  },
  {
    id: 'support-channels',
    label: $localize`02 / Support Channels`,
    title: $localize`Several Channels, Faster Responses.`,
    accent: $localize`Faster Responses`,
    intro:
      $localize`Reach the support team on the channel that suits the situation, including a dedicated WhatsApp group that connects your key users directly with our team to speed up response time.`,
    icon: 'bi-chat-dots',
    points: [
      {
        title: $localize`A Dedicated WhatsApp Group`,
        text: $localize`Your key users and the Inforsys support team share one group, so questions, screenshots and follow-ups stay in one place and reach the right people quickly.`,
      },
    ],
    list: [
      { title: $localize`WhatsApp group`, text: $localize`with your key users` },
      { title: $localize`WhatsApp`, text: '+62 811 7774 744' },
      { title: $localize`Phone`, text: '+62 778 416 0250' },
      { title: $localize`Email`, text: 'hello@inforsys.co.id' },
      { title: $localize`Remote support`, text: $localize`for bugs and software problems` },
      { title: $localize`Onsite support`, text: $localize`for high-priority issues` },
    ],
  },
  {
    id: 'right-people',
    label: $localize`03 / The Right Fix`,
    title: $localize`Each Issue Handled by the Right People.`,
    accent: $localize`the Right People`,
    intro:
      $localize`After go-live, users meet transactions and exceptions that did not always appear during UAT. We separate usage questions, data issues and adjustment requests so each one is handled by the right people.`,
    icon: 'bi-diagram-3',
    points: [
      {
        title: $localize`Usage Questions`,
        text: $localize`Guidance on how to complete a transaction or find information, with application tips and tricks.`,
      },
      {
        title: $localize`Data Issues`,
        text: $localize`Traced from the report period and the documents behind a figure, then fixed by correcting the input or following the correction procedure.`,
      },
      {
        title: $localize`Adjustment Requests`,
        text: $localize`Reviewed with product consulting, to decide whether a configuration change or a new requirement is needed.`,
      },
    ],
    example: {
      title: $localize`Example · A difference in a report`,
      steps: [$localize`Report period`, $localize`Source documents`, $localize`Fix input, correct, or review configuration`],
      note: $localize`The findings decide whether the user fixes an input, makes a correction following procedure, or requests a configuration review.`,
    },
  },
  {
    id: 'ongoing-care',
    label: $localize`04 / Ongoing Care`,
    title: $localize`Keep Your System Up to Date and Protected.`,
    accent: $localize`Up to Date and Protected`,
    icon: 'bi-arrow-repeat',
    points: [
      {
        title: $localize`Updates and Releases`,
        text: $localize`Periodic updates and releases with software fixes, so the system keeps up with new needs and regulations.`,
      },
      {
        title: $localize`Automatic Database Backups`,
        text: $localize`Database backups stored in different locations to keep your data secure.`,
      },
      {
        title: $localize`Product Consulting`,
        text: $localize`Advice on using SOFICloud better as your business processes change.`,
      },
    ],
    list: [
      { title: $localize`Regular visits`, text: $localize`to improve product and service quality` },
      { title: $localize`Customer gatherings`, text: $localize`for the user community` },
      { title: $localize`Satisfaction surveys`, text: $localize`to hear how we are doing` },
      { title: $localize`Tips and tricks`, text: $localize`for everyday use` },
    ],
  },
];

export const AFTER_SALES_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`AFTER-SALES SUPPORT`,
    title: $localize`Support From the Team`,
    titleAccent: $localize`That Built Your ERP.`,
    description:
      $localize`After go-live, SOFICloud support is handled directly by PT Inforsys Indonesia, not a third party, over several channels including a dedicated WhatsApp group, so your questions reach the right people quickly.`,
    exploreLabel: $localize`How We Support You`,
  },
  flow: {
    title: $localize`When you need help`,
    steps: [
      { icon: 'bi-whatsapp', title: $localize`Reach Us`, text: $localize`On the WhatsApp group, phone or email.` },
      { icon: 'bi-funnel', title: $localize`We Sort It`, text: $localize`Usage question, data issue or adjustment request.` },
      { icon: 'bi-tools', title: $localize`The Right People Act`, text: $localize`Remotely, or onsite for high-priority issues.` },
      { icon: 'bi-check2-circle', title: $localize`Follow Up`, text: $localize`In the same channel until it is resolved.` },
    ],
  },
  details: DETAILS,
};
