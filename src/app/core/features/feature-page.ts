import { IconItem } from '../models';

export interface FeatureHighlight extends IconItem {
  image: string;
}

export interface FeaturePoint {
  title: string;
  text: string;
}

export interface FeatureDetail {
  id: string;
  label: string;
  title: string;
  /** Part of the title rendered in the brand colour. */
  accent: string;
  intro?: string;
  points: FeaturePoint[];
  /** Short items shown as a compact two-column checklist. */
  list?: FeaturePoint[];
  image?: string;
  /** Optional second screenshot shown below the primary image (e.g. an accompanying modal). */
  secondaryImage?: string;
  /** Shown in a gradient panel when there is no screenshot. */
  icon?: string;
  /** A small worked example shown under the image. */
  example?: FeatureExample;
}

/** A worked example card: figures, a short sequence, and a note. */
export interface FeatureExample {
  title: string;
  /** Large heading inside the card, e.g. the product being made. */
  subject?: string;
  metrics?: { label: string; value: string }[];
  /** Shown as a chain of chips, e.g. routing stages. */
  steps?: string[];
  note?: string;
}

/** Everything a /features/* or /solutions/* page renders. */
export interface FeaturePageContent {
  hero: {
    label: string;
    title: string;
    /** Second line of the heading, in the brand colour. */
    titleAccent: string;
    description: string;
    /** Label of the second hero button (default "Explore Features"). */
    exploreLabel?: string;
  };
  /** Steps shown beside the hero; set numbered: false for an unordered list (e.g. values). */
  flow: { title: string; steps: IconItem[]; numbered?: boolean };
  /** Three screenshot cards under the hero (feature pages). */
  highlights?: { title: string; items: FeatureHighlight[] };
  /**
   * Feature pages to link to, by route (solution pages). Shown under the
   * hero when there are no highlights.
   */
  related?: {
    title: string;
    routes: string[];
    /** 'top' (default): under the hero when there are no highlights. 'bottom': after the details. */
    position?: 'top' | 'bottom';
  };
  /** A grid of compact cards (title, text, illustration) after the details. */
  keyFeatures?: { label: string; title: string; items: { title: string; text: string; image: string }[] };
  details: FeatureDetail[];
}
