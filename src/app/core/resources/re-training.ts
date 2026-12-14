import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

/* Source: soficloud.com/training (English copy, edited and split into sections). */

const DETAILS: FeatureDetail[] = [
  {
    id: 'why-training',
    label: $localize`Why It Matters`,
    title: $localize`Software Succeeds When People Understand It.`,
    accent: $localize`People Understand It`,
    icon: 'bi-people',
    points: [
      {
        title: $localize`Understanding Drives Adoption`,
        text: $localize`How well each person understands the product, as a whole and in detail, matters at the start of implementation and for the software's continued use.`,
      },
      {
        title: $localize`When Knowledge Walks Out the Door`,
        text: $localize`Staff changes and knowledge transfer that does not go smoothly are the main obstacles to keeping software in use.`,
      },
    ],
  },
  {
    id: 'retraining',
    label: $localize`Re-Training`,
    title: $localize`Refresh Your Team on the Features They Need.`,
    accent: $localize`the Features They Need`,
    icon: 'bi-mortarboard',
    points: [
      {
        title: $localize`Targeted Product Re-Training`,
        text: $localize`We retrain your users on the specific features they need, so new staff get up to speed and existing users get more out of SOFICloud.`,
      },
    ],
  },
  {
    id: 're-implementation',
    label: $localize`Re-Implementation`,
    title: $localize`A Second Chance at a Successful Implementation.`,
    accent: $localize`Successful Implementation`,
    icon: 'bi-arrow-repeat',
    points: [
      {
        title: $localize`When the First Implementation Struggled`,
        text: $localize`If the initial implementation in your company did not succeed, we can re-implement the product with you.`,
      },
      {
        title: $localize`New Branches and Subsidiaries`,
        text: $localize`Expanding with a new branch or subsidiary? We duplicate your system and re-implement it with the SOPs that already work well for you.`,
      },
      {
        title: $localize`Discipline Reduces Risk`,
        text: $localize`A good implementation strategy, followed with discipline, is what makes re-implementation succeed and lowers the risk of failure.`,
      },
    ],
  },
];

export const RE_TRAINING_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`TRAINING & RE-IMPLEMENTATION`,
    title: $localize`Keep Your Team Confident`,
    titleAccent: $localize`in SOFICloud.`,
    description:
      $localize`Product re-training for the features your team needs, and re-implementation when a first rollout fell short or when you open a new branch or subsidiary.`,
  },
  flow: {
    title: $localize`How we help`,
    steps: [
      { icon: 'bi-search', title: $localize`Assess`, text: $localize`Find the gaps in knowledge or setup` },
      { icon: 'bi-mortarboard', title: $localize`Re-Train`, text: $localize`Targeted training on the features you need` },
      { icon: 'bi-arrow-repeat', title: $localize`Re-Implement`, text: $localize`When the first rollout fell short` },
      { icon: 'bi-diagram-2', title: $localize`Expand`, text: $localize`Duplicate proven SOPs to new entities` },
    ],
  },
  details: DETAILS,
};
