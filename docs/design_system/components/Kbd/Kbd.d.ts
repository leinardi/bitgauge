/**
 * Kbd — keyboard-shortcut keycap. Visual definition: components/styles/actions.css (`.kbd`, `.kbd-group`).
 * Flat outlined key: mono micro text in --fg-faint, 1px --border-default outline, --radius-xs, no fill.
 * On a primary surface (`.btn.primary`) text and outline take --primary-fg at 70% / 40%.
 *
 * Rules:
 * - One keycap per independent shortcut; a chord stays in ONE keycap ("Ctrl+K"), alternatives are separate keycaps (["/", "Ctrl+K"]).
 * - Key names: Enter, Esc, Tab, Space, Ctrl, Shift, Alt, ↑ ↓ ← →, single letters uppercase.
 * - Always decorative (aria-hidden). Expose the shortcut on the owning control with `aria-keyshortcuts`
 *   (Button's `kbd` prop does this). --fg-faint is allowed here only because the keycap is never the accessible name.
 * - Desktop layouts only; hide on touch layouts.
 */
export interface KbdProps {
  /** One key label, or several shown side by side. */
  keys: string | string[];
  className?: string;
}
export declare function Kbd(props: KbdProps): JSX.Element;
