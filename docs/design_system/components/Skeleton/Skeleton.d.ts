/** Shimmering placeholder matching final layout; refreshes keep content instead. */
export interface SkeletonProps {
  /** @default "100%" */
  width?: number | string;
  /** @default 12 */
  height?: number | string;
  style?: React.CSSProperties;
}
export declare function Skeleton(props: SkeletonProps): JSX.Element;
export interface SkeletonRowsProps {
  /** A count (each row uses `columns`) or one columns array per row (History's loading table). @default 3 */
  rows?: number | Array<Array<number | string>>;
  /** Column widths: px number, CSS length, or "1fr" to take the rest. @default [90, "1fr", 48] */
  columns?: Array<number | string>;
  /** Block height. @default 12 */
  height?: number | string;
}
export declare function SkeletonRows(props: SkeletonRowsProps): JSX.Element;
