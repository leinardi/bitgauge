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

### MetaList facts: a long value covers its label

From the `design-system-guard` skill. Kit file `components/layout/layout.css`, the `.mrow` rules
of `MetaList` with `facts`, seen on the About card's Version row (`ui_kits/app/About.jsx`).

The export gives the label `.lb` `flex: 1; min-width: 0` and the value `.val`
`white-space: nowrap`. When a value is wider than the row, the label shrinks to zero width and the
value draws over it. The kit's fixtures fit, so the prototype never shows it, but real values
need not: `server.display_name` takes up to 64 characters (configuration.md §2.1), and a build
line with a long version does not fit in the About rail either. It should keep the label at its
natural width (drop `min-width: 0` from `.lb`) and let the value wrap, right-aligned (`.val`:
`min-width: 0; text-align: right; overflow-wrap: break-word`, without `nowrap`), with the build
date kept on one line. The Vue About page already does this.

### History Compare dialog: its section headers

From triage clusters `v02-compare-rows` and `v02-compare-table-headers`, and
`v03-history-compare-h2-compare-table`, `v03-history-compare-h2-geometry` and
`v03-history-compare-h2-scores-geometry` for B over HTTP/2.
Kit file `ui_kits/app/History.jsx`, the Compare results dialog (`DS.Dialog`, `cmpGroups`), with B
over HTTP/1.1 and over HTTP/2 alike.

The kit puts Parameters and Results in a row group each, headed by a `th scope="rowgroup"`, so they
read as row headers. Both should sit in one table body, each section row's cell a column header
spanning the table, and each metric name a row header (`th scope="row"`)
([ui/i18n-a11y.md](../features/ui/i18n-a11y.md#2-accessibility)). The Vue Compare dialog already
does this. The markup is the `Table` component's (`components/src/Table.jsx`), so the fix goes
with the batch of component source and CSS.

### HTTP loaded responsiveness rows: each direction named in text

From triage clusters `v03-path-b-standard-wording` and `v03-path-b-direction-icons`. Kit file
`ui_kits/app/TestScreen.jsx` and `ResultDetail.jsx`, the HTTP loaded responsiveness block of the
load card on the standard run's Test states and Result detail.

The kit draws each direction as an icon labeled "Download" or "Upload" followed by separate texts:
"1,420RPM", "—" or "not enough samples". The direction icons should be decorative
(`aria-hidden`), and each direction's row should name it in text before its RPM or state, so it
reads "Download 1,420 RPM TM95 # ms · 13 samples" or "Download —", as on the Responsiveness and
Continuous states. The Vue load card already does this.

### Share image: the direction labels in sentence case

From triage clusters `v03-result-share-image` and `v03-result-continuous-share-image`. Kit file
`ui_kits/app/ResultDetail.jsx`, the share image's direction labels.

The kit writes "DOWNLOAD" and "UPLOAD" as literal capitals, which a screen reader can spell out
letter by letter. They should be "Download" and "Upload", set in capitals by
`text-transform: uppercase`, so they look the same. The Vue share image already does this.

### Snippet copy button: the terminal's muted color

From triage cluster `v03-about-style`. Kit file `components/layout/Snippet.jsx` and
`components/layout/layout.css`, the copy button of each snippet on the About screen
(`ui_kits/app/About.jsx`).

The button carries both `.btn.ghost` and `.snip-copy`. `.btn.ghost` sets `color: var(--fg-muted)`
and, being more specific, wins over `.snip-copy`'s `color: var(--term-muted)`. In the light theme
that draws a dark gray icon on the terminal box, which is dark in both themes: about 2.6:1, below
the 3:1 an icon needs ([ui/i18n-a11y.md](../features/ui/i18n-a11y.md#2-accessibility)). The copy
button should take `--term-muted` in both themes, for example with `.snip-box .snip-copy`, as the
Vue About page does.

### Share image: a straight apostrophe

From triage cluster `v03-about-content`. Kit file `components/src/SharePreview.jsx` ("limited by this
device’s CPU"). The copy uses straight apostrophes everywhere else; this string should too, as in the
Vue app.

### Modal dialogs: the live regions behind them keep announcing

From triage cluster `v03-modal-live-regions`. Kit file `components/dialog/Modal.jsx` (`useModal`),
used by the Compare, Clear all, Export, Reset all and share dialogs.

`useModal` makes every sibling of an open dialog `inert`, live regions included, so while a dialog
is open the header's server status and the page's announcements (the Test screen's live region,
the save status) are silenced. A server that goes offline while the share dialog is open, for
example, is never heard. The page behind the dialog should stay inert except for its `aria-live`
regions, which keep announcing, as the Vue app does (Reka's `hideOthers` leaves them exposed).

### Toasts: float over the page

From triage cluster `v03-result-deleted-toast-space`. Kit files `components/styles/feedback.css`
(`.toast-region`) and `prototype/ResultDetail.dc.html`, the delete toast.

The Result detail now uses the export's `ToastRegion`, but the region is `position: sticky` with a
negative margin of 56 px around a toast about 65 px tall: it still takes about 9 px from the page, and
on a short page ("Result deleted") it sits under the content rather than at the bottom of the window.
A toast floats over the page and takes no room in it
([ui/screens.md](../features/ui/screens.md#8-toasts) §8): the region should be fixed at the bottom
right of the window, above the tab bar on a narrow one, as the Vue toasts are.

### Touch targets: a 24 px floor, 44 px for the primary actions

From D-7 of the first QA round (`docs/engineering/qa/2026-10-23-first-round.md`, QA-25). Export
files `README.md` (Spacing: "Touch targets ≥ 44 px.") and `tokens.md` (Mobile: "Touch targets
≥ 44 px; Start/Stop 52 px on mobile.").

The kit's own controls do not meet the flat 44 px rule at 390 px: History's toolbar is 28 px, the
filter chips 30, the segmented controls 32, Chart/Table 28, the snippet copy buttons 28 × 28, and
the Settings inputs, the latency legend toggle and the share panel's checkbox fall below 24. The
rule should read as [i18n-a11y.md §2.9](../features/ui/i18n-a11y.md#29-target-size) now does: on
phones every control at least 24 × 24 px (WCAG 2.2 SC 2.5.8), and the primary actions (Start, the
actions and close buttons of dialogs, the tab bar's items, History's result cards) at least 44 px
high, with Start/Stop 52 px on mobile as before. The kit's phone-width controls should follow it;
the Vue app does.

### Tab bar and modal dialogs: the dialog above the bar, within the viewport

From QA-10 of the first QA round. Export files `colors_and_type.css` (`--z-overlay: 50`,
`--z-nav: 80`), `components/navigation/navigation.css` (the tab bar at `var(--z-nav)`) and
`components/dialog/dialog.css` (`.dlg-layer.top { padding-top: var(--space-16) }`, `.modal {
max-height: calc(100vh - var(--space-8)) }`).

Below the desktop breakpoint the tab bar sits above every modal, so it covers a full-screen
dialog's footer (Compare's Copy and Done) and the Share dialog's last actions, and a tap there
lands on the hidden button under it. A top-aligned dialog is also 32 px taller than the viewport:
its 64 px offset plus a height of the viewport less 32 px. The tab bar should sit under the
overlays, popovers and toasts: the Vue app puts it at `--z-sticky`. A top-aligned dialog's
max-height should subtract its offset and a bottom margin, against the dynamic viewport height
(`100dvh`), so its last row can always be scrolled into view.

### Forced colors: a selected state that is more than a tint

From QA-50 of the first QA round. Kit files `components/navigation/navigation.css` (the header's
theme switch), `components/forms/` (the segmented control) and `ui_kits/app/History.jsx` (the filter
chips and the trend legend).

The selected state is a background tint alone, and the trend legend's "Complete" marker a filled
dot, so in forced colors, where the browser replaces backgrounds with its system colors, a
selected chip or segment looks unselected and the dot disappears.
[i18n-a11y.md §2.5](../features/ui/i18n-a11y.md#25-colour-independent-grade-display) now asks for
a border or outline in a system color on a selected control and a legend marker that stays
visible; the export should carry a `@media (forced-colors: active)` rule for them. The Vue app
adds one.
