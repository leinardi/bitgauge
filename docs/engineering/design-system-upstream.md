# Design System Upstream Notes

The design snapshot is never edited in this repository ([docs/README.md](../README.md#design-export)).
When the design is the side to change, or when the Vue app needs a value the app kit draws only as a
literal with no token (the `design-system-guard` skill), the change is written down here as a note.
Notes are worked off by editing the artifacts, in batches each approved before it is published (the
`design-sync` skill); once a sync has brought the change, its note is removed. Some notes predate the
artifacts and name the last export's files (`ui_kits/app/X.jsx` is now `prototype/X.dc.html`, a
component's source `components/src/X.jsx`).

Each note names where it comes from, the kit file and the element, what the design shows, and what it
should show, with the reason; behavior comes from
[`docs/features/ui/`](../features/ui/README.md), visuals from the export's own tokens.

## Notes

### Kit Literals With No Token

From the `design-system-guard` skill. The Vue app copies these as the kit draws them, as arbitrary
values, until the export gives them a token.

| Kit file and element | Literal | Vue |
| --- | --- | --- |
| `components/styles/actions.css`, `.kbd` padding | the inline `0.5em` | `StartButton.vue` `px-[0.5em]` |
| `components/styles/actions.css`, `.kbd` line height | `1.4` | `StartButton.vue` `leading-[1.4]` |

### Touch targets: a 24 px floor, 44 px for the primary actions

From D-7 of the first QA round (`docs/engineering/qa/2026-10-23-first-round.md`, QA-25). Export
files `README.md` (Spacing: "Touch targets ≥ 44 px.") and `tokens.md` (Mobile: "Touch targets
≥ 44 px; Start/Stop 52 px on mobile.").

The rule should read as [i18n-a11y.md §2.9](../features/ui/i18n-a11y.md#29-target-size) does: on
phones every control at least 24 × 24 px (WCAG 2.2 SC 2.5.8), and the primary actions (Start, the
actions and close buttons of dialogs, the tab bar's items, History's result cards) at least 44 px
high, with Start/Stop 52 px on mobile as before. The components and the boards already follow it.

### Tab bar and modal dialogs: the dialog above the bar

From QA-10 of the first QA round. Export files `tokens.json` (`--z-overlay` 50, `--z-nav` 80) and
`components/styles/navigation.css` (the tab bar at `var(--z-nav)`).

Below the desktop breakpoint the tab bar sits above every modal, so it covers a full-screen
dialog's footer (Compare's Copy and Done) and the Share dialog's last actions, and a tap there
lands on the hidden button under it. The tab bar should sit under the overlays, popovers and toasts:
`--z-nav` should be 20. The Vue app puts it at `z-20` until then.
