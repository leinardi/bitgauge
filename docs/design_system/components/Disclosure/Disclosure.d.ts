/** Disclosure — a heading that is a button opening the section below it. Looks: `.disclosure` (layout stylesheet). */
export interface DisclosureProps {
  title: React.ReactNode;
  /** Leading glyph, muted (--fg-subtle) unless iconColor is set. */
  icon?: string;
  iconColor?: string;
  /** One-line summary after the title, ellipsised. */
  summary?: React.ReactNode;
  expanded?: boolean;
  /** id of the section it opens. */
  controls?: string;
  onToggle?: () => void;
  /** @default 2 */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  headingId?: string;
  titleId?: string;
  style?: React.CSSProperties;
}
export declare function Disclosure(props: DisclosureProps): JSX.Element;
