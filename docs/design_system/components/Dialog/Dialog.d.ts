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
