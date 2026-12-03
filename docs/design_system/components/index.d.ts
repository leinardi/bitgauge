/* BitGauge Design System — components/index.d.ts: every component's props (documentation, not type-checked).
   Built from components/<Comp>/<Comp>.d.ts; namespace window.BitGaugeDesignSystem_1ab699. */
// ---- AppHeader/AppHeader.d.ts
/**
 * AppHeader — persistent header: wordmark (home link), server identity, primary navigation, theme switch.
 * TabBar — the narrow-layout bottom tab bar (64 px, position-neutral; the page pins it with a fixed wrapper plus a 64 px spacer). Contract: docs/components/navigation.md.
 *
 * Data comes from props only — no defaults, no sample data:
 * - `server` is `server.display_name` from GET /info. Pass null when it is not known (/info failed): the
 *   header then shows the page's `host` alone with "Unreachable".
 * - `host` is the page's own host (location.host), always known.
 * - `items` is the navigation (Test, History, Settings, About). The header never filters items itself.
 * Accessibility: the status dot is aria-hidden with visually hidden ", connected" / ", unreachable" text;
 * a polite live region inside the header announces status CHANGES only (mounting is silent).
 * The compact theme button is named "Theme: <current>" and cycles light → dark → system.
 */
export interface NavItem { key: string; label: string; icon: string; href?: string; }
export interface AppHeaderProps {
  /** Compact header for narrow layouts (52 px, theme cycle button, no nav — use TabBar). */
  compact?: boolean;
  /** server.display_name, or null when unknown. */
  server?: string | null;
  /** The page's host, e.g. "speed.home.lan". */
  host: string;
  /** @default "connected" */
  status?: 'connected' | 'unreachable';
  items?: NavItem[];
  active?: string;
  /** @default "system" */
  theme?: 'light' | 'dark' | 'system';
  onThemeChange?: (theme: 'light' | 'dark' | 'system') => void;
  onNavigate?: (key: string) => void;
}
export declare function AppHeader(props: AppHeaderProps): JSX.Element;
export interface TabBarProps { items: NavItem[]; active?: string; onNavigate?: (key: string) => void; }
export declare function TabBar(props: TabBarProps): JSX.Element;

// ---- Button/Button.d.ts
/**
 * Button — verb-first actions. One primary per view. Visual definition: components/styles/actions.css
 * (`.btn` + variant + size classes, heights from the --control-h-* tokens). Nothing else defines button looks.
 *
 * Accessibility contract (decided here, once):
 * - The accessible name is the label (or `aria-label` for icon-only). A keyboard hint (`kbd`) is NOT part of
 *   the name: it renders aria-hidden and is exposed as `aria-keyshortcuts`.
 * - `disabledReason` keeps the button focusable (`aria-disabled`) and links the reason with `aria-describedby`.
 * - `href` renders an `<a class="btn">` with the same looks (navigation styled as a button).
 * @startingPoint section="Actions" subtitle="Primary / secondary / ghost / danger buttons with icons" viewport="700x200"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** @default "secondary" */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'danger-solid';
  /** sm 28 · md 34 · lg 38 · xl 46 (Start/Stop) px — tokens --control-h-*. @default "md" */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Leading Lucide glyph name. */
  icon?: string;
  /** Trailing glyph, e.g. "chevron-right", "external-link". */
  iconAfter?: string;
  /** Square icon-only button (requires aria-label). */
  iconOnly?: boolean;
  /** Keyboard hint after the label, e.g. "Enter", "Esc". Decorative; sets aria-keyshortcuts. Desktop layouts only. */
  kbd?: string;
  /** Full width, centred content. */
  block?: boolean;
  /** Compact (touch) layout: at least 44 px tall; xl becomes 52 px. */
  touch?: boolean;
  /** Render as a link with button looks. */
  href?: string;
  disabled?: boolean;
  /** When disabled, keep it focusable (aria-disabled) and show this reason in a tooltip (aria-describedby). */
  disabledReason?: string;
  /** Tooltip anchor. @default "center" */
  tipAlign?: 'center' | 'end';
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;

// ---- Card/Card.d.ts
/**
 * Card — surface-2, hairline border, 10 px radius, dark-theme top highlight; optional header row.
 * Visual definition: layout.css `.card`. `style` / `className` are for placement (grid-column, flex) only.
 * @startingPoint section="Layout" subtitle="Card with header, icon and actions" viewport="700x260"
 */
export interface CardProps {
  title?: React.ReactNode;
  /** Header glyph (fg-subtle). */
  icon?: string;
  /** Right-aligned header actions or tags. */
  actions?: React.ReactNode;
  /** Wrap children in 16 px body padding. @default true */
  padded?: boolean;
  /** Clip children to the radius. Turn off when a popup (menu, tooltip) must escape. @default true */
  clip?: boolean;
  /** Element, e.g. "section" for a region. A titled section with no `label` / `labelledBy` is named by its title heading. @default "div" */
  as?: string;
  /** Level of the title heading (rendered as h1–h6, no visual change). 3 inside a dialog or under an h2. @default 2 */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /** aria-label (sections). */
  label?: string;
  labelledBy?: string;
  /** id of the title heading, when something else points at it (a Disclosure that replaces the header on phones). */
  titleId?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;

// ---- Chart/Chart.d.ts
/**
 * Chart — throughput / latency chart (Test live chart; Result detail per-phase charts). Contract: docs/components/charts.md.
 * Visual definition: components/styles/charts.css. Production: uPlot with the same series, axes and hooks.
 * Accessibility contract (decided here, once): the plot is role="img" and its aria-label is a SUMMARY of the
 * data ("Throughput, download 590 Mbit/s so far, 7.5 of 10 s; warm-up shaded"), never a static title.
 * `summary` is required. Result-detail charts add the "Chart / table" toggle as the text alternative.
 * Series colours: download --series-download solid; upload received solid + sending faint; latency dashed on
 * its own right axis. Warm-up (live) is a --chart-band band with --chart-hatch edges and a "Warm-up" legend entry.
 */
export interface ChartSeries { pts: Array<[number, number]>; color: string; /** Faint "sending" line. */ faint?: boolean; }
export interface ChartData {
  xMax: number; yMax?: number;
  /** Plot milliseconds (latency samples) instead of rates. */
  ms?: boolean;
  series: ChartSeries[];
  /** Latency under load, own right axis, dashed. */
  lat?: Array<[number, number]>;
  /** "Now" line while live. */
  now?: number;
  /** Phase separators. */
  seps?: Array<{ t: number; label: string }>;
  /** Steady windows (partial results). */
  wins?: Array<{ t0: number; t1: number; label: string }>;
  /** Event marks: extended, data cap, cancelled, error. */
  marks?: Array<{ t: number; label: string; c?: string }>;
  /** Live warm-up bands. */
  bands?: Array<{ t0: number; t1: number }>;
  xStep?: number;
  xLabel?: (t: number) => string;
}
/** With `onToggle` the item is a toggle button (aria-pressed = `pressed`) that shows/hides its series; the caller
 *  owns the state and drops the series (e.g. `data.lat`, which also removes the right-hand axis) while unpressed. */
export interface ChartLegendItem { label: string; color: string; dashed?: boolean; faint?: boolean; pressed?: boolean; onToggle?: () => void; }
export interface ChartProps {
  title: string;
  /** Mono meta on the right, e.g. "7.5 s / 10 s". */
  meta?: string;
  legend?: ChartLegendItem[];
  /** Required accessible summary of what the plot shows now. */
  summary: string;
  /** Empty-state text over the plot. */
  empty?: string;
  data: ChartData;
  /** @default 300 (150 compact) */
  height?: number;
  compact?: boolean;
  /** Default event-mark colour. @default "var(--fg-muted)" */
  markColor?: string;
  /** Dot at the live end of the last series. @default true */
  endDot?: boolean;
  /** @default "bits" */
  units?: 'bits' | 'bytes';
}
export declare function Chart(props: ChartProps): JSX.Element;

// ---- Checkbox/Checkbox.d.ts
/** Checkbox — role="checkbox" button with a 16 px box (teal when checked); optional series-coloured glyph before the label. */
export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  icon?: string;
  iconColor?: string;
  /** sm: caption-size label (option lines under a field). @default "md" */
  size?: 'md' | 'sm';
  /** 44 px target around the box (selection boxes on phone cards). @default false */
  touch?: boolean;
  /** Accessible name when there is no visible label ("Select Home Wi-Fi, 12 Oct"). */
  label?: string;
  /** The visible label; omit it for a bare selection box and give `label`. */
  children?: React.ReactNode;
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;
/** ChoiceCard — a card-style radio (preset picker): icon, title, optional badge, radio dot, mono description. Space / Enter select. */
export interface ChoiceCardProps { selected?: boolean; icon?: string; title: React.ReactNode; badge?: React.ReactNode; children?: React.ReactNode; onSelect?: () => void; /** Shown but not selectable; the reason is its tooltip ("Needs a server connection"). */ disabledReason?: string; }
export declare function ChoiceCard(props: ChoiceCardProps): JSX.Element;

// ---- Chip/Chip.d.ts
/** Pill chip for settings summaries, filters (with count) and suggested labels. */
export interface ChipProps {
  /** Selected filter (primary tint, aria-pressed). */
  selected?: boolean;
  /** A setting that differs from the server default (settings summary). Same tint as selected; static. */
  changed?: boolean;
  icon?: string;
  /** Mono count after the label (filter chips). */
  count?: number;
  /** Borderless sort-control variant. */
  sort?: boolean;
  /** md 30 px · sm 24 px (settings summary, suggested labels). @default "md" */
  size?: 'md' | 'sm';
  /** Makes it a toggle button (aria-pressed). */
  onClick?: () => void;
  children: React.ReactNode;
}
export declare function Chip(props: ChipProps): JSX.Element;
/** "changed" marker (dot + word, --primary-text) beside a setting that differs from the server default. */
export interface ChangedMarkProps {}
export declare function ChangedMark(props: ChangedMarkProps): JSX.Element;

// ---- Dialog/Dialog.d.ts
/**
 * Modal dialog: --modal-w 452 px (wide 540), 14 px radius, icon tile, title, description, optional body,
 * scope note and sticky footer. Visual definition: dialog.css. Accessibility: role="dialog" (danger:
 * "alertdialog"), aria-modal, labelled by its title (an h2; cards inside take headingLevel 3); Escape and the
 * scrim call onClose. While open the page behind is inert (live regions keep announcing), focus is trapped in the box and returned to the invoking
 * control on close (useModal, Modal.jsx; production: Reka UI Dialog). `inline` previews are not modal.
 */
export interface DialogProps {
  /** @default true */
  open?: boolean;
  /** Render in-flow without scrim (docs/previews). */
  inline?: boolean;
  /** Icon tile tone. Danger also sets role="alertdialog". @default "primary" */
  tone?: 'primary' | 'danger';
  icon?: string;
  title: React.ReactNode;
  /** Description; <b> renders mono. */
  children?: React.ReactNode;
  /** Content under the description (share previews, compare table). */
  body?: React.ReactNode;
  /** Reassurance note in a sub-panel, e.g. "Exported JSON is kept." */
  scope?: React.ReactNode;
  /** Buttons, right-aligned. */
  footer?: React.ReactNode;
  /** Narrow layout: footer buttons stack full width, primary on top. */
  footerStack?: boolean;
  wide?: boolean;
  /** md 452 · wide 540 · xl 760 px (compare). Overrides `wide`. */
  size?: 'md' | 'wide' | 'xl';
  /** Body without side padding (full-bleed tables), separated by a hairline. */
  flush?: boolean;
  /** Close handler; also renders the header's icon-only close button. */
  onClose?: () => void;
  /** @default "Close" */
  closeLabel?: string;
  /** Vertical placement. @default "center" */
  align?: 'center' | 'top';
}
export declare function Dialog(props: DialogProps): JSX.Element | null;

/** Dialog props for the confirmation dialogs (components/src/Dialogs.jsx): spread into <Dialog>, then add onClose, align, footerStack. */
export interface ConfirmDialogProps { tone?: 'danger'; icon: string; title: string; footer: React.ReactNode; children: React.ReactNode; }
/** History "Clear all history?" — count of results removed; desktop puts Export first on the left. */
export declare function clearHistoryDialog(args: { count: number; desktop?: boolean; onExport?: () => void; onCancel?: () => void; onConfirm?: () => void }): ConfirmDialogProps;
/** Settings "Reset all settings?" — `changed` names the settings that return to their defaults. */
export declare function resetSettingsDialog(args: { changed: string[]; onCancel?: () => void; onConfirm?: () => void }): ConfirmDialogProps;
/** Settings "Keep your custom durations?" — durations as [min, max] seconds. */
export declare function keepDurationsDialog(args: { custom: { dl: [number, number]; ul: [number, number] }; preset: { name: string; dl: [number, number]; ul: [number, number] }; onCancel?: () => void; onUsePreset?: () => void; onKeep?: () => void }): ConfirmDialogProps;

// ---- Disclosure/Disclosure.d.ts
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

// ---- EmptyState/EmptyState.d.ts
/** Centred empty state: icon tile, title, one-line explanation, actions. */
export interface EmptyStateProps {
  /** @default "history" */
  icon?: string;
  title: React.ReactNode;
  /** Title heading level (h1–h6, no visual change); 1 only when the empty state is the whole screen. @default 2 */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function EmptyState(props: EmptyStateProps): JSX.Element;

// ---- Format/Format.d.ts
/**
 * Format — number formatting (tokens.md "Number formatting"): 3 significant digits, unit steps at ×1000,
 * bytes mode ÷ 8, latency precision with the timer-resolution floor. The only implementation; screens and
 * the Chart call it. The unit is always returned separately so it renders as its own span.
 */
export interface FormatApi {
  sig(x: number): string;
  /** bit/s → { n: "94.1", u: "Mbit/s" } (bytes: "11.8", "MB/s"). */
  rate(bps: number, units?: 'bits' | 'bytes'): { n: string; u: string };
  rateStr(bps: number, units?: 'bits' | 'bytes'): string;
  /** ms → "3.1", "48", "< 1" (res = timer resolution in ms, default 0.1). */
  ms(v: number, res?: number): string;
  jitter(v: number, res?: number): string;
  /** bytes → "1.23 GB". */
  bytes(b: number): string;
}
export declare const Format: FormatApi;

// ---- FullScreenError/FullScreenError.d.ts
/**
 * FullScreenError — replaces the whole app when nothing can load (base path mismatch, edge-cases.md §20):
 * wordmark, danger eyebrow, state title (--type-state-title 26 / compact 22 px), description naming the
 * expected and actual path, facts (MetaList), a deployment hint card, and actions. role="alert".
 */
export interface FullScreenErrorProps {
  /** @default "Deployment error" */
  eyebrow?: string;
  title: React.ReactNode;
  /** Description; use <code className="ds-code"> for paths. */
  children?: React.ReactNode;
  /** e.g. <MetaList rows={…} /> */
  facts?: React.ReactNode;
  /** e.g. <Card title="How to fix it" icon="terminal">…</Card> */
  hint?: React.ReactNode;
  actions?: React.ReactNode;
  compact?: boolean;
}
export declare function FullScreenError(props: FullScreenErrorProps): JSX.Element;

// ---- Gauge/Gauge.d.ts
/**
 * Gauge — place on a --surface-2 card (the track is --surface-3, invisible on --bg-base in light theme).
 * 270° log arc over a 4-decade window (rate) or 1–1000 ms (latency). Contract: docs/components/gauge.md.
 * The engine supplies values only; this component picks and shifts the window from the value stream
 * (2 s hold, one decade per shift) and names it in the caption under the dial.
 * Modes: rate | ms. States: live (value + needle), countdown, idle, connecting, cancelled, error, offline.
 * Accessibility: the dial is aria-hidden; the readout text is the accessible value. The Gauge renders no
 * live region — the screen's single LiveRegion announces phase changes and the throttled rate.
 * @startingPoint section="Measurement" subtitle="Live speed gauge with readout, range band and peak tick" viewport="700x380"
 */
export interface GaugeProps {
  /** Pixel size. @default 300 (272 when compact). Tick labels are hidden below 220. */
  size?: number;
  /** Narrow layout: 272 px, readout --type-gauge-readout-compact (46 px). */
  compact?: boolean;
  /** Current value: bit/s (rate, bits), B/s (rate, bytes) or ms. Cancelled: the final value (arc, no needle). */
  value?: number;
  /** @default "rate" */
  mode?: 'rate' | 'ms';
  /** Rate unit system. Bytes mode expects `value` in B/s. @default "bits" */
  units?: 'bits' | 'bytes';
  /**
   * live: value arc, needle, band, peak · countdown: primary ring drains over countdownTotal, readout = whole seconds left ·
   * idle / connecting / cancelled / error / offline: textual readout (icon, title, message, detail, action). @default "live"
   */
  state?: 'live' | 'countdown' | 'idle' | 'connecting' | 'cancelled' | 'error' | 'offline';
  /** UI-held start decade k. Pass the first direction's final window to start the second there. @default 6 (bits) / 5 (bytes) */
  startDecade?: number;
  onWindowChange?: (k: number) => void;
  /** Recent-range band (min–max of the last 10 values). */
  bandLo?: number;
  bandHi?: number;
  /** Peak tick (download p90 so far; none while upload runs). */
  peak?: number;
  /** Inner upload arc on completion. */
  inner?: number;
  /** Text for the inner arc so it is not colour-only, e.g. "438 Mbit/s upload". */
  innerLabel?: string;
  /** The inner value's qualifiers, on a line under the dial, e.g. "upload · low confidence: insufficient samples". */
  innerNote?: string;
  /** Arc colour. @default "var(--series-download)" */
  color?: string;
  /** "Download", "Upload · sending", "Latency", "Auto-start in". */
  eyebrow?: string;
  eyebrowIcon?: string;
  /** Formatted readout, e.g. "612". Always exact; never clamped to the window. */
  readout?: string;
  /** Unit span. Countdown: [singular, plural], e.g. ["second", "seconds"]. */
  unit?: string | [string, string];
  /** Mono line inside the dial under the unit: "median 3.1 · ping 12 of 20", "avg so far 590 · peak 612", "Esc cancels". */
  note?: string;
  /** Mono line under the window caption (e.g. overhead compensation). */
  sub?: string;
  /** Appended to the window caption: "session average", "tick p90, last hour". */
  captionNote?: string;
  /** Textual states. */
  title?: string;
  message?: string;
  /** Mono detail under the message, e.g. "last sample 575 Mbit/s". */
  detail?: string;
  icon?: string;
  /** e.g. <Button size="sm" icon="refresh-cw">Retry</Button> (offline). */
  action?: React.ReactNode;
  /** Countdown length in s. @default 3 */
  countdownTotal?: number;
  /** Seconds left (fractional). */
  countdownLeft?: number;
}
export declare function Gauge(props: GaugeProps): JSX.Element;

// ---- GradeLetter/GradeLetter.d.ts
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

// ---- Icon/Icon.d.ts
/** Lucide outline glyph from the BitGauge set. 1.75 px stroke, currentColor. */
export interface IconProps {
  /** Glyph name, e.g. "arrow-down", "activity", "circle-check", "wifi-off". Unknown names render a dashed placeholder square. */
  name: string;
  /** Pixel size (14–20 in UI). @default 16 */
  size?: number;
  /** Stroke width. @default 1.75 */
  stroke?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Icon(props: IconProps): JSX.Element;
export declare const ICON_NAMES: string[];

// ---- Input/Input.d.ts
/** Text input shell: 36 px (sm 28), optional leading icon, mono for numbers/URLs, inline error. */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  icon?: string;
  /** Unit after the value, in --fg-subtle ("s", "MB", "pings"). */
  suffix?: React.ReactNode;
  /** IBM Plex Mono — numbers, IPs, URLs. */
  mono?: boolean;
  /** @default "md" */
  size?: 'sm' | 'md';
  invalid?: boolean;
  /** Inline error message under the field (implies invalid). */
  error?: React.ReactNode;
  label?: React.ReactNode;
}
export declare function Input(props: InputProps): JSX.Element;
/** Inline error under a field. Give it an id and point the input's aria-describedby at it. */
export interface FieldErrorProps { id?: string; children: React.ReactNode; style?: React.CSSProperties; }
export declare function FieldError(props: FieldErrorProps): JSX.Element;

// ---- Kbd/Kbd.d.ts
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

// ---- Link/Link.d.ts
/**
 * Link — standalone text action: "Edit", "View", "Why?", "Known browser limits", docs links.
 * --primary-text, --weight-semibold, no underline (underline on hover). Size inherits from the parent.
 * Running-text links inside a paragraph use a plain <a> (base.css colours) instead.
 */
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  /** Leading glyph, e.g. "sliders" for Edit. */
  icon?: string;
  /** Trailing external-link glyph (docs, source repository). */
  external?: boolean;
  children: React.ReactNode;
}
export declare function Link(props: LinkProps): JSX.Element;

// ---- LiveRegion/LiveRegion.d.ts
/**
 * LiveRegion — visually hidden polite live region. Contract (gauge.md, notices.md):
 * - Exactly one per screen, rendered by the screen as a direct child of <main> (never inside the gauge,
 *   a card or the header). The header's server-status announcements are AppHeader's own.
 * - The Test screen announces: each phase change, the current rate at most once every 5 s while running,
 *   each direction's headline once when it finishes, and the result summary (i18n-a11y.md §2.1, §2.7).
 * - The gauge readout itself is never live.
 */
export interface LiveRegionProps {
  /** Text to announce; changing it announces it. */
  message?: string;
  /** role="alert" / assertive — only for errors that stop a run. @default false */
  assertive?: boolean;
}
export declare function LiveRegion(props: LiveRegionProps): JSX.Element;

// ---- LoadCard/LoadCard.d.ts
/**
 * LoadCard — bufferbloat grade (letter + words + A+–F strip), loaded latency per direction with the change vs
 * idle, and HTTP loaded responsiveness (RPM) under its fixed, untranslatable-as-a-whole label
 * "HTTP loaded responsiveness — connection sharing not verifiable". Omit `responsiveness` to leave the RPM part
 * out entirely. Contract: docs/components/tiles.md.
 * GradeBadge — the letter tile alone. The letter is the signal; colour follows --grade-*.
 */
export interface LoadRow {
  dir: 'download' | 'upload';
  /** "During download · WebSocket" */
  label: string;
  /** "p90 24 · +15 ms vs idle", "Pending", "Not run" */
  sub?: string;
  /** Formatted ms, or null / "—" when there is none. */
  value?: string | null;
  /** Live value (--primary-text). */
  live?: boolean;
}
export interface ResponsivenessDir { dir: 'download' | 'upload'; value?: string | null; text?: string; uncertain?: boolean;
  /** Result detail only: TM95 and the samples ("TM95 42.3 ms · 13 samples · TM95 equals the plain mean"). */
  detail?: string; }
export interface LoadCardProps {
  /** null = not graded yet. */
  grade?: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F' | null;
  /** Words under the strip. Default: the grade's words ("Mild bufferbloat") or "Graded after upload". */
  gradeText?: string;
  /** The run has ended (complete, stopped or failed). With no grade the letter reads "Bufferbloat not graded"
   *  instead of "Bufferbloat grade pending". Default false. */
  ended?: boolean;
  /** Which directions the grade rests on, under the words: "Basis: download only". */
  basis?: string;
  rows: LoadRow[];
  /** RPM part. Absent = not rendered. */
  responsiveness?: { protocol?: string; note?: string; tag?: string; dirs: ResponsivenessDir[] };
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function LoadCard(props: LoadCardProps): JSX.Element;
export interface GradeBadgeProps { grade?: string | null; text?: string; ended?: boolean; }
export declare function GradeBadge(props: GradeBadgeProps): JSX.Element;
export declare const GRADES: Record<string, { tone: 'ok' | 'warn' | 'danger'; text: string }>;

// ---- Logo/Logo.d.ts
/** The BitGauge mark: three concentric gauge arcs in the series colours (download teal, upload violet, latency blue dashed). */
export interface LogoProps {
  /** Pixel size of the mark. ≤ 20 switches to the favicon geometry. @default 28 */
  size?: number;
  /** "color" uses series tokens; "mono" draws every arc in currentColor. @default "color" */
  variant?: 'color' | 'mono';
  /** Force geometry. @default size <= 20 ? "small" : "full" */
  geometry?: 'full' | 'small';
  /** Append the wordmark: "Bit" in --fg + "Gauge" in --primary-text, IBM Plex Sans 600 (navigation.css `.wm`). @default false */
  wordmark?: boolean;
  /** With `wordmark`: false shows the word alone (About page heading). @default true */
  mark?: boolean;
  /** Wordmark text size (sm 11 · md 15 · lg 16 · xl 18 px). @default from size: ≥36 xl, ≥27 lg, ≥20 md, else sm */
  wordmarkSize?: 'sm' | 'md' | 'lg' | 'xl';
  /** Render the wordmark as a home link. */
  href?: string;
  /** Accessible name of the home link. @default "BitGauge home" */
  label?: string;
  /** Hide the mark from assistive technology (aria-hidden, no role or name) because the product name is visible
   *  next to it, e.g. the compact AppHeader's wordmark. Wordmark mode does this already. @default false */
  decorative?: boolean;
  style?: React.CSSProperties;
}
export declare function Logo(props: LogoProps): JSX.Element;

// ---- Menu/Menu.d.ts
/**
 * Menu — menu button + popup (context picker, row action menu). Visual definition: actions.css `.menu*`.
 *
 * Accessibility contract (decided here, once):
 * - The trigger is named "<label>: <value>[, <hint>]" via aria-label (e.g. "Context: LAN, suggested"),
 *   never by its visible value alone. It carries aria-haspopup="menu" and aria-expanded.
 * - The popup is role="menu" named by `label`. With `selected`, rows are menuitemradio with aria-checked;
 *   without it, menuitem (actions).
 * - Modal while open: the page behind is inert (live regions keep announcing) and focus moves into the menu. Escape, a choice (unless keepOpen) or a
 *   click outside closes it, and focus returns to the trigger.
 * - A custom `trigger` (e.g. an icon-only Button "Actions for <row>") must carry its own aria-label.
 */
export interface MenuOption { value: string; label: React.ReactNode; icon?: string; danger?: boolean; keepOpen?: boolean; }
export interface MenuProps {
  /** Purpose of the menu, e.g. "Context". Names the menu and prefixes the trigger's name. */
  label: string;
  /** Current value shown on the default trigger, e.g. "LAN". */
  value?: string;
  icon?: string;
  /** Visible qualifier after the trigger, also appended to its name, e.g. "suggested". */
  hint?: string;
  options: MenuOption[];
  /** Selected value — makes the rows menuitemradio. */
  selected?: string;
  onSelect?: (value: string) => void;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** @default "start" */
  align?: 'start' | 'end';
  /** Open below or above the trigger (above for the last rows of a clipped table). @default "bottom" */
  placement?: 'bottom' | 'top';
  /** Extra content under the rows, e.g. a custom-value Input. */
  footer?: React.ReactNode;
  /** Replace the default chip trigger (receives aria-haspopup, aria-expanded, onClick). */
  trigger?: React.ReactElement;
  /** Placement of the wrapper in its parent (flex, align-self) only. */
  style?: React.CSSProperties;
}
export declare function Menu(props: MenuProps): JSX.Element;

// ---- MetaList/MetaList.d.ts
/**
 * MetaList — label / value rows (`<dl>`): Test meta (data used, duration, browser), About facts,
 * base-path facts. Optional row icon and sub-label; values in mono; a missing value renders "—" in --fg-subtle.
 * With `title` it renders as a tile card with an eyebrow ("Test", "Session"). `columns` lays rows out in a grid.
 * Stat — one labelled value for horizontal strips (connection info: Client IP, Protocol, Streams).
 */
export interface MetaRow {
  key?: string;
  icon?: string;
  label: React.ReactNode;
  sub?: React.ReactNode;
  /** Mono value. null/undefined/"—" renders the empty dash. */
  value?: React.ReactNode;
  tone?: 'danger';
}
export interface MetaListProps {
  rows: MetaRow[];
  /** @default 1 */
  columns?: number;
  /** Card eyebrow; renders the list as a tile card. */
  title?: string;
  compact?: boolean;
  /** Facts layout: label left, value right, no icons, tighter rows (About, base-path error). */
  facts?: boolean;
  /** Placement only. */
  className?: string;
  style?: React.CSSProperties;
}
export declare function MetaList(props: MetaListProps): JSX.Element;
export interface StatProps {
  label: string;
  value?: React.ReactNode;
  /** Subtle qualifier after the value: "IPv4", "auto · plateau: cap". */
  sub?: React.ReactNode;
  /** Custom value (e.g. the context Menu). */
  children?: React.ReactNode;
}
export declare function Stat(props: StatProps): JSX.Element;

// ---- MetricTile/MetricTile.d.ts
/**
 * MetricTile — one measured value with its qualifier. Contract: docs/components/tiles.md. Visual: measurement.css `.tile`.
 * States follow the result object's direction status (measurement.md §17: measured → done, partial,
 * insufficient-data, skipped, error) plus the live UI states (empty, warming-up, live) and the
 * low-confidence qualifier. Non-done states carry a status pill; the qualifier line carries the reason.
 * @startingPoint section="Measurement" subtitle="Download / upload / latency tiles in every state" viewport="700x260"
 */
export interface MetricTileProps {
  /** Eyebrow, e.g. "Download". */
  label: string;
  /** Leading glyph: "arrow-down", "arrow-up", "activity", "trending-up", "database". */
  icon?: string;
  /** Glyph colour: a series token for directions ("var(--series-download)"); default --fg-subtle. */
  accent?: string;
  /** Formatted number (3 significant digits). Never shown for empty, warming-up, insufficient-data, skipped or error. */
  value?: string | number;
  /** Separate, smaller mono unit: "Mbit/s", "ms". */
  unit?: string;
  /** Qualifier line (mono). Defaults to the state word. Error: "error · connection lost". Live: "peak 640". */
  note?: React.ReactNode;
  /** Secondary lines: overhead compensation, data used, min / median / p90. */
  notes?: React.ReactNode[];
  /** @default "done" */
  state?: 'empty' | 'warming-up' | 'live' | 'done' | 'partial' | 'insufficient-data' | 'low-confidence' | 'skipped' | 'error';
  /** Override the state pill's text, e.g. "Partial — stopped early". */
  tag?: string;
  /** Narrow layout: 24 px value, tighter padding. */
  compact?: boolean;
  /** Placement only (grid-column). */
  className?: string;
  style?: React.CSSProperties;
}
export declare function MetricTile(props: MetricTileProps): JSX.Element;

// ---- Modal/Modal.d.ts
/**
 * Modal — makes its element modal while `active`: the rest of the page is inert (siblings of the element and of each
 * ancestor; aria-hidden where `inert` is unsupported) except its live regions, which keep announcing; focus moves inside, Tab / Shift+Tab
 * wrap within it; on close both are restored and focus returns to the invoking control. Dialog and Popover use the same behaviour (useModal).
 * Use it for custom dialogs only (e.g. History's full-screen mobile Compare); give it role, aria-modal and a label.
 * No visual of its own. Elements marked `data-modal-exempt` stay interactive (kit debug scaffolding only).
 */
export interface ModalProps {
  /** Element to render. @default "div" */
  as?: string;
  /** @default true */
  active?: boolean;
  /** Called on a click outside the element. */
  onOutside?: (e: MouseEvent) => void;
  children?: React.ReactNode;
  [attr: string]: unknown;
}
export declare function Modal(props: ModalProps): JSX.Element;

// ---- Nav/Nav.d.ts
/**
 * Nav — the app's navigation: AppHeader (desktop, compact) or TabBar (narrow, docked) fed by the BGPrefs context.
 * Extracted from the BitGauge web UI kit. Contract: docs/components/navigation.md.
 * ThemeSync — mirrors the active theme onto <html>.
 */
export interface NavPrefs { theme: 'light' | 'dark' | 'system'; server: string | null; host: string; }
/** Provide the app state Nav reads: <BGPrefs.Provider value={{ theme, server, host }}>. */
export declare const BGPrefs: React.Context<NavPrefs>;
export declare const NAV_ITEMS: Array<{ key: string; label: string; icon: string }>;
export interface NavProps {
  /** top: desktop header · mobile-top: compact header · mobile-bottom: the TabBar · mobile-dock: TabBar fixed to the viewport bottom with a --tabbar-h spacer. @default "top" */
  variant?: 'top' | 'mobile-top' | 'mobile-bottom' | 'mobile-dock';
  /** Key of the current screen. @default "test" */
  active?: 'test' | 'history' | 'settings' | 'about';
  /** "offline" counts as unreachable. @default "connected" */
  status?: 'connected' | 'unreachable' | 'offline';
}
export declare function Nav(props: NavProps): JSX.Element;
export interface ThemeSyncProps { theme: 'light' | 'dark'; }
export declare function ThemeSync(props: ThemeSyncProps): null;

// ---- Notice/Notice.d.ts
/**
 * Notice — inline notice: tinted surface, tone icon (16 px), title, one line of explanation, up to two actions.
 * Visual definition: feedback.css `.signal`. Contract: docs/components/notices.md. Screens never build their own.
 * Accessibility: danger is role="alert"; every other tone is role="status" (polite) so live notices are
 * announced when they appear during a run. Pass live={false} for static lists (Result detail).
 */
export interface NoticeProps {
  /** info · warn · danger · neutral (features/ui/screens.md §7). ok is for confirmations only. @default "info" */
  tone?: 'info' | 'warn' | 'danger' | 'neutral' | 'ok';
  icon?: string;
  title: React.ReactNode;
  /** The one-line explanation. */
  children?: React.ReactNode;
  /** Up to two: <Button size="sm"> or <Link external>. */
  actions?: React.ReactNode;
  /** Flush banner along a card's edge (no radius, bottom hairline only), e.g. "Clipboard access was denied" above the summary. */
  attached?: boolean;
  /** Announce politely when it appears. @default true */
  live?: boolean;
}
export declare function Notice(props: NoticeProps): JSX.Element;

// ---- PhaseChart/PhaseChart.d.ts
/**
 * PhaseChart — Result-detail per-phase chart card (charts.md): stored series with null gaps (never interpolated),
 * warm-up as a hatched, excluded interval (--chart-hatch), event chips (cancelled, cap, extended, lost), latency
 * under load dashed on its own axis, and the "Chart / Table" toggle — the table (children) is the text alternative.
 * The plot's aria-label is "<title> chart: <summary>" (`summary`, required: the data, without the title).
 */
export interface PhaseChartMark { t: number; label: string; icon: string; /** line colour */ c: string; /** chip border */ bd?: string; /** chip text */ fg?: string; }
export interface PhaseChartProps {
  title: string; icon: string; color: string; meta?: string;
  /** Title heading level; the chart is a region named by it. @default 2 */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  summary: string;
  /** [t s, value | null]; nulls are gaps. */
  pts: Array<[number, number | null]>;
  lat?: Array<[number, number | null]>;
  xMax: number; ms?: boolean; xStep?: number; xLabel?: (t: number) => string; units?: 'bits' | 'bytes';
  width: number; height?: number;
  warmup?: { t1: number; label: string } | null;
  marks?: PhaseChartMark[];
  gapLabel?: string;
  view?: 'chart' | 'table';
  onViewChange?: (v: 'chart' | 'table') => void;
  className?: string; style?: React.CSSProperties;
  /** Table view content. */
  children?: React.ReactNode;
}
export declare function PhaseChart(props: PhaseChartProps): JSX.Element;

// ---- PhaseStep/PhaseStep.d.ts
/**
 * PhaseStep — one step of the phase indicator: state icon, phase name, mono "state · detail", 4 px bar.
 * PhaseIndicator — the `<ol aria-label="Test phases">` of 1–3 steps in configured order.
 * Contract: docs/components/phase-indicator.md. The meta line is always "<state>[ · <detail>]".
 */
export interface PhaseStepProps {
  /** @default "download" */
  phase?: 'latency' | 'download' | 'upload';
  /** Override the name. Default "Idle latency" / "Download" / "Upload". The info phase shows as label "Connecting…" on the first step. */
  label?: string;
  /** @default "pending" */
  state?: 'pending' | 'active' | 'done' | 'failed' | 'cancelled' | 'skipped' | 'capped';
  /** 0–1 (active / failed / cancelled / capped). */
  progress?: number;
  /** After the state: "~10–20 s", "4.6 s left", "3.1 ms", "interrupted", "3.1 s", "data cap". */
  detail?: string;
  /** Meta wraps under the name (narrow layout). */
  stacked?: boolean;
}
export declare function PhaseStep(props: PhaseStepProps): JSX.Element;
export interface PhaseIndicatorProps {
  steps: PhaseStepProps[];
  /** Narrow layout: tighter gap, stacked steps. */
  compact?: boolean;
}
export declare function PhaseIndicator(props: PhaseIndicatorProps): JSX.Element;

// ---- Popover/Popover.d.ts
/**
 * Popover — floating panel under its trigger (History export menu, date-range picker). Visual: actions.css `.pop`.
 * The trigger must carry aria-haspopup ("menu" | "dialog") and aria-expanded; the panel takes `role` and `label`.
 * Escape and a click outside call `onClose`. Non-modal by default: the page stays readable and Tab can leave it
 * (date range). `modal` (menus, e.g. History's Export) makes the page inert (live regions keep announcing), moves focus into the panel, traps it
 * there and returns it to the trigger on close.
 * OptionRows — single-choice rows (radio) with a mono count and a check, for use inside a Popover.
 */
export interface PopoverProps {
  trigger: React.ReactNode;
  open?: boolean;
  /** @default "dialog" */
  role?: 'menu' | 'dialog';
  label: string;
  /** px. @default 300 */
  width?: number;
  /** @default "end" */
  align?: 'start' | 'end';
  /** Inert page + focus trap while open; set for role="menu". @default false */
  modal?: boolean;
  /** Escape or a click outside. */
  onClose?: () => void;
  children?: React.ReactNode;
}
export declare function Popover(props: PopoverProps): JSX.Element;
export interface OptionRowsProps { label: string; options: Array<{ value: string; label: React.ReactNode; meta?: React.ReactNode }>; selected?: string; onSelect?: (v: string) => void; }
export declare function OptionRows(props: OptionRowsProps): JSX.Element;
/** A hairline between sections of a popover (role="separator"). */
export declare function PopoverSeparator(): JSX.Element;
/** The button row at the bottom of a dialog popover (Cancel / Apply), right-aligned above a hairline. */
export declare function PopoverFooter(props: { children: React.ReactNode }): JSX.Element;

// ---- ProgressBar/ProgressBar.d.ts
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

// ---- QualityList/QualityList.d.ts
/**
 * QualityList — Streaming, Gaming, Video calls → Great / Good / Average / Poor / Bad (AIM bands), each as a
 * StatusBadge with icon and band name, plus the fixed note "Upper bound: packet loss is not measured".
 * A band that can't be computed names the missing input ("needs loaded latency"). Contract: tiles.md.
 */
export interface QualityListProps {
  /** Bands in the order streaming, gaming, video calls; null where not computed. */
  bands?: Array<'Great' | 'Good' | 'Average' | 'Poor' | 'Bad' | null>;
  /** Text per row (or one for all) when a band is missing, e.g. "needs download". */
  missing?: string | string[];
  /** Basis tag when only one direction has a loaded-latency increase: "download only". */
  basis?: string;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function QualityList(props: QualityListProps): JSX.Element;
export declare const QUALITY: Record<string, { tone: 'ok' | 'warn' | 'danger'; icon: string }>;

// ---- SaveBar/SaveBar.d.ts
/**
 * SaveBar — result status after a run (contract: docs/components/save-bar.md).
 * - "saved": complete run, "Saved to history" + label field with suggested labels + Share / Download JSON / Details.
 * - "unsaved": partial or error run, "Partial results are not saved" + Keep in history / Download JSON.
 * - "kept": after Keep in history, "Saved as partial" / "Saved as error" + Download JSON / Details (Undo lives in the toast).
 * - "complete": a run not stored — "Test complete"; Download JSON only.
 * Label changes save as they are typed; there is no Save button.
 */
export interface SaveBarProps {
  /** @default "saved" */
  status?: 'saved' | 'unsaved' | 'kept' | 'complete';
  title: React.ReactNode;
  /** Mono time of the result, formatted in the active locale and wrapped in <time datetime>, e.g. <time dateTime="2026-10-12T12:02:11Z">2:02:11 PM</time>. */
  time?: React.ReactNode;
  /** One line of explanation, e.g. "Download the JSON to keep it." */
  message?: React.ReactNode;
  /** Inline label field (saved only). */
  label?: { value?: string; onChange?: (e: any) => void; placeholder?: string; suggestions?: string[]; onSuggest?: (label: string) => void };
  /** Small Buttons, right-aligned. */
  actions?: React.ReactNode;
}
export declare function SaveBar(props: SaveBarProps): JSX.Element;

// ---- Segmented/Segmented.d.ts
/** Segmented single-choice control (streams Auto/Fixed/Single, units Bits/Bytes, theme). role="radiogroup". */
export interface SegmentedOption {
  value: string;
  /** Visible label, or the accessible name when iconOnly. */
  label: string;
  icon?: string;
  /** Icon colour — series tokens for direction choices ("var(--series-upload)"). */
  color?: string;
  /** Show only the icon; `label` becomes its aria-label (header theme switch). */
  iconOnly?: boolean;
}
export interface SegmentedProps {
  options: Array<string | SegmentedOption>;
  value: string;
  onChange?: (value: string) => void;
  /** sm = 28 px compact. @default "md" */
  size?: 'sm' | 'md';
  /** Stretch to the container, equal segments (narrow layouts). */
  block?: boolean;
  /** Name of the group, e.g. "Theme". */
  ariaLabel?: string;
}
export declare function Segmented(props: SegmentedProps): JSX.Element;

// ---- Select/Select.d.ts
/** Select — combobox button in the Input shell (--input-h 36 px, sm 28 px) whose listbox opens on demand (Reka UI Select pattern), optional leading icon. Needs aria-label or aria-labelledby. `style` is for width / placement only.
 *  Keyboard: Enter / Space / ↑ / ↓ open; ↑ ↓ Home End move; Enter / Space pick; Esc closes; typing jumps to a label. */
export interface SelectOption { value: string; label: string; }
export interface SelectProps {
  options: Array<string | SelectOption>;
  /** Controlled value. */
  value?: string;
  /** Uncontrolled initial value; the first option when omitted. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Native-style handler: receives { target: { value } }. */
  onChange?: (e: { target: { value: string } }) => void;
  placeholder?: string;
  disabled?: boolean;
  icon?: string;
  /** @default "md" */
  size?: 'sm' | 'md';
  mono?: boolean;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Select(props: SelectProps): JSX.Element;

// ---- SharePreview/SharePreview.d.ts
/**
 * SharePreview — the share image (share-panel.md "Share image layout"): 1200 × 630, always the dark theme. Laid out on
 * a fixed 480 × 252 box and scaled: fluid in the share panel, exact 1200 × 630 with size="full". Regions: header
 * (wordmark, optional label); middle band: number blocks (one grid row for every number, so they share a baseline;
 * each block's qualifiers stack below its number) and the grade (right, from the number row's top), centred as one
 * group between header and foot; foot (bottom-anchored, wraps upward).
 * Never shows the client IP, note, browser or server URL. role="img" with a summary label built from its content.
 * LastResult — the idle Test screen's "Last test 2 h ago · ↓ 612 · ↑ 438 Mbit/s · 3.1 ms · Home Wi-Fi  View" link.
 */
export interface ShareConfidence { level: 'normal' | 'low' | 'cpu-bound'; reasons?: Array<'ramp-unsettled' | 'insufficient-samples' | 'unstable'>; }
export interface ShareBlock {
  /** Sets label ("↓ Download", shown in capitals) and series colour. */
  dir?: 'download' | 'upload';
  label?: string;
  color?: string;
  /** Formatted number ("612"); null or "—" shows "—" without a unit. */
  value?: string | null;
  unit?: string;
  /** Direction status (measurement §17). Anything but measured is shown as a qualifier. @default "measured" */
  status?: 'measured' | 'partial' | 'insufficient-data' | 'skipped' | 'error';
  /** Shown only when not normal, and only on a block with a number. */
  confidence?: ShareConfidence;
}
export interface ShareLoaded {
  /** "+39 ms" */
  increase: string;
  /** The direction the increase is from ("upload"). */
  dir?: string;
  /** Named unless websocket. */
  source?: 'websocket' | 'http-h2' | 'http-h3' | 'http-h1-reserved';
  /** loadedLatency.idleSource: the idle path, only when idle latency ran on the other path → "vs idle over WebSocket" / "vs idle over HTTP". */
  idleSource?: 'websocket' | 'http';
}
export interface SharePreviewProps {
  /** The result's label, only when "include label" is ticked. One line, ellipsis. */
  head?: string;
  /** In the run's phases order; a direction not in the phases has no block. */
  blocks: ShareBlock[];
  /** Bufferbloat grade letter; absent = no grade region. */
  grade?: string | null;
  /** bufferbloat.basis; a one-direction basis adds "download only" / "upload only". */
  basis?: 'download+upload' | 'download' | 'upload';
  /** Overhead compensation percent; non-zero adds "+p % overhead compensation" under every number. */
  overhead?: number;
  /** "3.1 ms" */
  idle?: string;
  /** "0.8 ms" */
  jitter?: string;
  loaded?: ShareLoaded | null;
  /** Extra foot items (legacy callers), after idle, jitter and loaded latency. */
  foot?: string[];
  /** Server display name; ellipsis past --share-server-max. */
  where?: string;
  /** Date and time ("Oct 8, 2026, 2:02 PM"); never truncated. */
  when?: string;
  /** "fluid" fills its container at 1200 / 630; "full" is the 1200 × 630 image. @default "fluid" */
  size?: 'fluid' | 'full';
  /** Accessible summary. @default built from the content */
  label?: string;
}
export declare function SharePreview(props: SharePreviewProps): JSX.Element;
export declare function shareQualifiers(block: ShareBlock, overhead?: number): Array<{ text: string; tone: '' | 'warn' | 'danger' }>;
export declare function shareLoaded(loaded?: ShareLoaded | null): string;
/** The copied text's lines, built from the same props as the image. */
export declare function shareSummary(props: SharePreviewProps): string[];
export declare function shareHasNumber(block: ShareBlock): boolean;
/** The same helpers on the namespace: window.<Namespace>.ShareFormat.summary(props) etc. */
export declare const ShareFormat: { summary: typeof shareSummary; qualifiers: typeof shareQualifiers; loaded: typeof shareLoaded; hasNumber: typeof shareHasNumber };
export interface LastResultProps { when: string; values: string; label?: string; href?: string; }
export declare function LastResult(props: LastResultProps): JSX.Element;

// ---- Skeleton/Skeleton.d.ts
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

// ---- Slot/Slot.d.ts
/**
 * Slot — fills a component's element prop from markup. On a Design canvas a component is written as
 * <x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.<Comp>">, whose attributes cannot hold an
 * element: put the element in a Slot child named after the prop instead
 * (<x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Slot" name="actions">…</x-import>).
 * Every component in the bundle accepts Slot children; a prop given directly wins over a slot of the same name.
 * Slot itself renders nothing. In JSX, pass the element as the prop.
 */
export interface SlotProps {
  /** The prop to fill: "actions", "trigger", "content", "facts", "hint"… */
  name: string;
  children?: React.ReactNode;
}
export declare function Slot(props: SlotProps): null;
/** Run once by the bundle after every component is registered; not for direct use. */
export declare function applySlots(ns: Record<string, unknown>): void;

// ---- Snippet/Snippet.d.ts
/**
 * Snippet — code / config block on --term-bg (dark in both themes) with an optional icon-only copy button.
 * Lines: plain text (--term-fg), `{ kind: 'comment' }` (--term-comment), `{ kind: 'command' }` (--term-command).
 * The copy button's aria-label names what it copies ("Copy bitgauge.json"). Never wraps: a long line
 * scrolls horizontally inside the block (focusable for keyboard scrolling); the page never scrolls sideways.
 */
export interface SnippetLine { t: string; kind?: 'comment' | 'command'; }
export interface SnippetProps {
  lines: Array<string | SnippetLine>;
  /** Caption above the block, e.g. "servers.json". */
  caption?: React.ReactNode;
  /** Accessible name of the copy button; omit for no button. */
  copyLabel?: string;
  onCopy?: () => void;
}
export declare function Snippet(props: SnippetProps): JSX.Element;

// ---- StartButton/StartButton.d.ts
/**
 * StartButton — the Test screen's single run control. One button that changes role (Start, Stop, Run again,
 * Retry, Start now; features/ui/screens.md §1). xl Button: 46 px, min-width --start-w on desktop with the
 * Enter / Esc hint; full width, 52 px, no hint in the compact layout.
 * The hint is decorative (aria-keyshortcuts); the accessible name is the label only.
 */
export interface StartButtonProps {
  /** @default "start" */
  role?: 'start' | 'stop' | 'again' | 'retry' | 'now';
  /** Narrow layout: full width, touch height, no keyboard hint. */
  compact?: boolean;
  /** Disables the button (kept focusable) and explains why, e.g. "Server unreachable — use Retry first". */
  disabledReason?: string;
  /** Override the role's label (labels are i18n keys in production). */
  label?: string;
  onClick?: () => void;
}
export declare function StartButton(props: StartButtonProps): JSX.Element;
export declare const START_ROLES: string[];

// ---- StatusBadge/StatusBadge.d.ts
/** Icon + condensed-caps result badge ("Complete", "Low confidence", quality bands). */
export interface StatusBadgeProps {
  /** @default "neutral" */
  tone?: 'ok' | 'warn' | 'danger' | 'info' | 'neutral';
  /** Override the tone's default glyph. */
  icon?: string;
  /** md 22 px · sm 20 px. @default "md" */
  size?: 'md' | 'sm';
  title?: string;
  children: React.ReactNode;
}
export declare function StatusBadge(props: StatusBadgeProps): JSX.Element;

// ---- StatusPill/StatusPill.d.ts
/** Dot + condensed-caps status pill. "offline" = hollow amber dot (server unreachable). The label carries the meaning. */
export interface StatusPillProps {
  /** @default "neutral" */
  tone?: 'ok' | 'warn' | 'danger' | 'info' | 'neutral' | 'offline';
  /** md 22 px · sm 20 px (tile tags, card-header tags). @default "md" */
  size?: 'md' | 'sm';
  /** Leading status dot. Off for plain category tags ("CLI", "Web UI"). @default true */
  dot?: boolean;
  /** Icon name in place of the dot — context tags ("VPN" with a shield). */
  icon?: string;
  /** Transparent, dashed outline — a state that is absent or unconfirmed ("Off", "Not confirmed"). */
  dashed?: boolean;
  children: React.ReactNode;
}
export declare function StatusPill(props: StatusPillProps): JSX.Element;

// ---- Switch/Switch.d.ts
/** 42×24 on/off switch, teal when on. */
export interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}
export declare function Switch(props: SwitchProps): JSX.Element;

// ---- Table/Table.d.ts
/** Data table: condensed caps heads, mono tabular numeric columns, density-aware rows, selected tint. The only `.tbl` markup. */
export interface TableColumn<R = any> {
  key?: string | number;
  /** Header text; also the cell's data-label in the `flip` card list. */
  label?: string;
  /** Header content in place of `label` (a link, a visually hidden name); null for an empty header. */
  head?: React.ReactNode;
  /** Attributes for the <th>: scope, aria-sort, style. */
  headProps?: React.ThHTMLAttributes<HTMLTableCellElement>;
  /** Makes the header a sort button and sets aria-sort; the sorted column (ascending / descending) shows a chevron and the accent colour. */
  sort?: 'none' | 'ascending' | 'descending';
  /** Right-aligned mono tabular column. */
  num?: boolean;
  width?: number | string;
  /** Cell content. @default row[key] */
  render?: (row: R, index: number) => React.ReactNode;
  /** Attributes for the cell: className, style, colSpan. */
  cellProps?: (row: R, index: number) => React.TdHTMLAttributes<HTMLTableCellElement>;
  /** The cell is a <th scope="row"> (row headers, e.g. Compare's metric names). */
  rowHeader?: boolean;
}
export interface TableGroup<R = any> {
  key?: string | number;
  /** The group header, a full-width <th scope="colgroup"> in the one <tbody>. */
  label: React.ReactNode;
  headProps?: React.ThHTMLAttributes<HTMLTableCellElement>;
  rows: R[];
}
export interface TableProps<R = any> {
  columns: TableColumn<R>[];
  rows?: R[];
  /** One <tbody> per group with a header row, in place of `rows`. */
  groups?: TableGroup<R>[];
  /** Row ids (row.id or index) shown with the selected tint. */
  selected?: Array<string | number>;
  onRowClick?: (row: R) => void;
  /** A sortable header was pressed. */
  onSort?: (column: TableColumn<R>) => void;
  /** Attributes for each <tr>: className, style. */
  rowProps?: (row: R, index: number) => React.HTMLAttributes<HTMLTableRowElement>;
  /** aria-label of the table, when no heading names it. */
  label?: string;
  /** table-layout: fixed (column widths from the header). */
  fixed?: boolean;
  /** Becomes a card list below 768 px. */
  flip?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Table(props: TableProps): JSX.Element;

// ---- Tabs/Tabs.d.ts
/** Underline tabs: 36 px, teal 2 px active underline. */
export interface TabItem { value: string; label: React.ReactNode; icon?: string; }
export interface TabsProps {
  tabs: Array<string | TabItem>;
  value: string;
  onChange?: (value: string) => void;
}
export declare function Tabs(props: TabsProps): JSX.Element;

// ---- Toast/Toast.d.ts
/** 380 px toast confirming an action; optional Undo action and dismiss button. role="status", polite. */
export interface ToastProps {
  /** @default "ok" */
  tone?: 'ok' | 'info' | 'warn' | 'danger';
  icon?: string;
  /** Short sentence ending in a period: "Summary copied." */
  title: React.ReactNode;
  message?: React.ReactNode;
  /** e.g. <Button size="sm" icon="undo-2">Undo</Button> */
  action?: React.ReactNode;
  /** Renders the ghost "Dismiss" icon button. */
  onDismiss?: () => void;
  /** Slide-in on mount. @default true */
  animate?: boolean;
}
export declare function Toast(props: ToastProps): JSX.Element;
/** Fixed bottom-right slot for one toast, over the page; lifts above the mobile TabBar. */
export interface ToastRegionProps { aboveTabBar?: boolean; children?: React.ReactNode; }
export declare function ToastRegion(props: ToastRegionProps): JSX.Element | null;

// ---- Toggle/Toggle.d.ts
/** Compact 28 px pressed/unpressed toggle; "on" tints green. */
export interface ToggleProps {
  pressed?: boolean;
  onChange?: (pressed: boolean) => void;
  icon?: string;
  children: React.ReactNode;
}
export declare function Toggle(props: ToggleProps): JSX.Element;

// ---- Tooltip/Tooltip.d.ts
/** Small hover/focus tooltip above its trigger. */
export interface TooltipProps {
  content: React.ReactNode;
  /** "end" anchors to the trigger's right edge. @default "center" */
  align?: 'center' | 'end';
  /** Force visible (for docs/previews). */
  open?: boolean;
  children: React.ReactNode;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;
