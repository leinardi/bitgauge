/**
 * GradeLetter — the bufferbloat grade as a small tinted letter (26 × 22 px) in lists: History table rows and phone cards.
 * Tone follows the grade (A+–B ok, C–D warn, F danger); no grade shows "—". Named "Grade B · Mild bufferbloat".
 * Looks: measurement.css `.grade-m`. For a result's own grade use GradeBadge.
 */
export interface GradeLetterProps {
  /** 'A+' | 'A' | 'B' | 'C' | 'D' | 'F'; omit for no grade. */
  grade?: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F' | null;
}
export declare function GradeLetter(props: GradeLetterProps): JSX.Element;
