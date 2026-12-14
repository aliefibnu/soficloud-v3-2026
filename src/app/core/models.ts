export interface IconItem {
  icon: string;
  title: string;
  text: string;
  /** Optional in-app route for a "Learn more" link. */
  link?: string;
  /** Optional anchor on the linked page. */
  fragment?: string;
}

export interface LocationItem extends IconItem {
  image: string;
  alt: string;
}

export interface NavLink {
  label: string;
  route: string;
  fragment?: string;
}

/** A /features/* page, shown in the navbar's Features dropdown. */
export interface FeatureLink {
  label: string;
  route: string;
  icon: string;
  text: string;
  group: string;
  /** Optional anchor on the linked page. */
  fragment?: string;
}
