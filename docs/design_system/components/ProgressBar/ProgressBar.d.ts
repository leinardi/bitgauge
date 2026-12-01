/**
 * ProgressBar — a determinate 4 px bar (import progress). Looks: measurement.css `.ph-bar`, the PhaseStep track.
 * role="progressbar" with value, min and max; name it with `label`.
 */
export interface ProgressBarProps {
  value?: number;
  /** @default 100 */
  max?: number;
  /** Accessible name ("Import progress"). */
  label: string;
  /** Fill colour. @default "var(--primary)" */
  color?: string;
  /** Placement only (margin). */
  style?: React.CSSProperties;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
