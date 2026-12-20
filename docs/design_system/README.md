# BitGauge Design System

> An honest, self-hosted speed test for LAN, homelab and VPN links.

The visual language, tokens and React components for the BitGauge web UI. It stands on its own —
no external design-system dependency.

**Source:** built from the BitGauge design project (claude.ai/design/p/0146424e-80b6-4396-910f-aa2d30693359),
which was itself DS-ready, and since converted to this design-system format. No Figma file or code repository
was provided. The screens live in the **BitGauge prototype** Design canvas (https://claude.ai/artifact/RHEjy3C7RWGLT2w88t68yX), the source of truth for
what the product renders: the production frontend recreates it pixel for pixel, and it is built from this system's
components.

**Caveats:** the product spec is not part of this system — it lives in the BitGauge repo (`features/…`) and
decides content and behaviour; paths to it below are repo paths, not files here. The prototype's screens mount
components for every control and status element; what they still write themselves is layout, screen-specific
composition (cards, rows, chart legends) and the `.ds-*` type classes, `.page` and `.sr-only` utilities.

Production stack: **Vue 3 + Vite + TypeScript + Tailwind 4 + shadcn-vue (Reka UI)**, uPlot for charts,
`@lucide/vue` for icons, `vue-sonner` for toasts. The React components here are design-time
recreations for prototyping; the Tailwind mapping is in `tokens.md`.

## Product context

One product surface: the **BitGauge web UI**, a single-page app served by a self-hosted speed-test
server. Screens: **Test** (live gauge, throughput chart, phase indicator, metric tiles, bufferbloat
load card, quality list, save bar), **Result detail**, **History** (table, filters, trends, compare),
**Settings** (presets, streams, cap, units, theme, language) and **About / Other clients** (CLI
snippets). Product behaviour: the BitGauge repo's `features/` spec.

## Index

The system is layered (atomic design): **tokens → base → components (atoms → molecules → organisms) →
templates (page shells) → screens (the prototype canvas)**. Each rule lives in exactly one layer; a higher layer composes
the one below and never restyles it.

| Path | Layer | What it is |
| --- | --- | --- |
| `tokens.json` → `tokens.css` | tokens | Every token value (`tokens.css` is generated from it): IBM Plex `@font-face`, primitives, semantic colours (dark + light), measurement colours, shadows, type styles, spacing, radii, layout and control sizes, chart strokes, opacity, z. |
| `colors_and_type.css` | tokens | What tokens can't express: `color-scheme`, values built from other tokens, density, motion, the colour and casing of the `.ds-*` type classes. |
| `base.css` | base | Element defaults: box model, body font, size **and line height**, links, focus ring, selection, scrollbars, reduced motion, `.sr-only`. |
| `components/styles/*.css` | components | One CSS file per component group — the single visual definition each component renders. |
| `components/bundle.css` | entry | `colors_and_type.css`, `base.css` and `components/styles/*.css` in cascade order. Link `tokens.css`, then this. The build adds canvas selector variants (see Files in this system). |
| `components/src/*.jsx` | components | React component sources, one file per family; `components/bundle.js` is built from them. |
| `components/<Comp>/` | components | Each component's `README.md` (guidelines), `<Comp>.d.ts` (props) and live `preview.html`. |
| `components/States/` | patterns | Spec card (Patterns group): the loading, empty, unavailable and error states as History and Result detail show them, built from the same components and copy as the prototype. |
| `docs/components/*.md` | contracts | Behaviour, wording and accessibility contracts: `gauge`, `charts`, `tiles`, `notices`, `phase-indicator`, `save-bar`, `share-panel`, `navigation`. |
| `tokens.md` | docs | Token reference, Tailwind 4 / shadcn-vue mapping, WCAG contrast table, number formatting. |
| `assets/` | assets | Logo marks, favicons, app icons, webmanifest. Fonts are in `fonts/` (IBM Plex woff2, SIL OFL 1.1). |

## Components

All exported on the bundle namespace (`window.BitGaugeDesignSystem_1ab699`); looks come from the
group CSS + tokens. Components take data from props only — no sample data, no defaults that pretend to know
the server.

Grouped by family (sources in `components/src/`):

- **brand/** — `Icon` (+ `ICON_NAMES`), `Logo` (mark, wordmark, home link)
- **actions/** — `Button`, `StartButton`, `Link`, `Tooltip`, `Kbd`, `Menu`, `Popover` (with `PopoverSeparator`, `PopoverFooter`), `OptionRows`
- **status/** — `StatusPill`, `StatusBadge`, `Chip`, `ChangedMark`
- **forms/** — `Input`, `FieldError`, `Select`, `Segmented`, `Switch`, `Toggle`, `Checkbox`, `ChoiceCard`
- **layout/** — `Card`, `Tabs`, `Table` (also sortable headers, grouped rows and row headers), `Disclosure`, `Slot` (element props from markup on a Design canvas), `MetaList`, `Stat`, `Snippet`
- **feedback/** — `Notice`, `Toast`, `ToastRegion`, `EmptyState`, `Skeleton`, `SkeletonRows`, `ProgressBar`, `LiveRegion`, `SaveBar`, `FullScreenError`
- **dialog/** — `Dialog`, `Modal` (modal behaviour for custom dialogs: inert page, focus trap), and the confirmation builders `clearHistoryDialog`, `resetSettingsDialog`, `keepDurationsDialog`
- **charts/** — `Chart`, `PhaseChart`, `Format` (number formatting)
- **gauge/** — `Gauge`
- **measurement/** — `MetricTile`, `PhaseStep`, `PhaseIndicator`, `LoadCard`, `GradeBadge`, `GradeLetter`, `QualityList`, `SharePreview`, `LastResult`
- **navigation/** — `AppHeader`, `TabBar`, `Nav` (+ `BGPrefs`, `NAV_ITEMS`, `ThemeSync`)

### Intentional additions
- `Icon` — React wrapper over the bundled Lucide glyph map, so nothing loads from a CDN.
- `Format` — the one implementation of tokens.md "Number formatting".
- `LiveRegion`, `Stat`, `LastResult`, `Nav` (with its docked TabBar) and the confirmation-dialog builders — pieces the screens hand-rolled; now one definition each.

## Prototype

The **BitGauge prototype** canvas (https://claude.ai/artifact/RHEjy3C7RWGLT2w88t68yX) — Test, Result detail, History, Settings and About, as an
interactive desktop board and a phone board, plus each screen as a board of its own. It installs this system
and mounts its components; its Tweaks (Run, Test screen, Browser, History, Result detail, About) force every
spec state. The canvas keeps its own copy of the system's files (`project/ds/bitgaugedesignsystem_1ab699/`):
after a change here, that copy needs updating before the prototype shows it.

## Content fundamentals

Calm, exact, never breathless. BitGauge measures and reports; it never overclaims
(BitGauge repo, `features/principles.md` §2.1 Honest Numbers).

- **Sentence case** everywhere. UPPERCASE only for condensed eyebrows, table heads and status pills.
- **Second person, implied.** The UI addresses the user without "I" or "we": "Check the VPN, then retry."
- **Verb-first actions:** "Start test", "Run again", "Retry test", "Download JSON", "Copy summary", "Import JSON".
- **Every number carries its qualifier:** `low confidence`, `partial`, `insufficient data`. A direction without enough data shows no number.
- **Say what can't be verified:** "HTTP loaded responsiveness — connection sharing not verifiable".
- **Toasts are short sentences with a period:** "Summary copied.", "Result deleted."
- **Notices:** state the fact, then the reason: "Low confidence — upload: insufficient samples".
- **Destructive confirms name the count and irreversibility:** "This removes 47 results from this browser. It can't be undone."
- **Units** are a separate, smaller span; digits are tabular mono; 3 significant digits (`94.1 Mbit/s`).
- **No emoji.** No exclamation marks. Middle dot `·` separates meta ("Extended · 60 s").

## Visual foundations

- **Dark-first**, precise light theme. `data-theme="dark" | "light"` on `<html>`; "system" follows `prefers-color-scheme`.
- **Colour:** cool slate neutrals (oklch hue 255). Each hue has one meaning — teal = primary + download, violet = upload only, blue = info + latency (always dashed), green/amber/red = status and grade. Never decorative.
- **Type:** IBM Plex Sans (UI), Plex Sans Condensed (eyebrows, pills, column heads, 0.05–0.08em caps tracking), Plex Mono (every number, IP, unit, snippet; tabular). Gauge readout Mono 500 58 px; page title Sans 600 30 px.
- **Spacing:** 4 px grid with 2 px half-steps below 20. Desktop content max 1200, 40 px gutters, 20 px between sections, 16 px between tiles. Phone targets: every control ≥ 24 × 24 px (WCAG 2.2 SC 2.5.8); the primary actions (Start, a dialog's actions and close button, the tab bar's items, History's result cards) ≥ 44 px high.
- **Radii:** 3 / 5 / 7 (controls) / 10 (cards) / 14 (dialogs) / full (pills, chips, switch).
- **Backgrounds:** flat token surfaces only. No imagery, gradients, textures or illustrations; the only gradient is the skeleton shimmer.
- **Elevation:** by surface lightness (`--surface-1…4`) plus 1 px hairlines. Dark cards get an inset 1 px top highlight (`--card-highlight`). Shadows only for floating layers: tooltip/toast `--shadow-md`, dialog `--shadow-pop`.
- **Cards:** `--surface-2`, 1 px `--border-subtle`, 10 px radius, optional header row with a hairline divider. No coloured left borders.
- **Tinted states:** status and selection use translucent tints (`--*-bg` ~12% alpha) with a matching `--*-border` (~32%) and a lighter `--*-fg` text.
- **Hover:** one step lighter surface (`surface-3 → 4`), primary to `--primary-hover`; ghost gains a surface. **Press:** `--primary-active` and a 0.5 px translateY. **Disabled:** 45% opacity, kept focusable with a tooltip reason when it explains something.
- **Keyboard hints:** `Kbd` keycap — flat 1 px `--border-default` outline, `--radius-xs`, no fill, mono micro text in `--fg-faint`. Decorative; the control carries `aria-keyshortcuts`.
- **Focus:** solid 2 px `--focus-ring` with a 2 px offset on every interactive element.
- **Motion:** calm, no bounce. 120 ms hovers, 180 ms gauge tween / tile fill / page-in (4 px rise), 280 ms phase change, gauge window shift and toast slide. `--ease-out` cubic-bezier(0.22,1,0.36,1). Reduced motion removes tweening and pulsing.
- **Transparency & blur:** only the dialog scrim (`--scrim` + 2 px blur) and the glass header (`--surface-glass`).
- **Charts:** series colours as above, latency dashed on its own axis, live warm-up samples over a shaded band, Result-detail warm-up a hatched empty interval (`--chart-hatch`, ≥ 3:1), null gaps for unknown data, hairline grid in `--chart-grid`.
- **Colour is never the only signal:** grade letter, icon, label or line style always carries meaning. `--fg-faint` is non-text only.

## Measurement vocabulary

The words the screens use for what a test measured and how far it got. Each has one meaning; use them as
written, with the component that shows them, and never a synonym ("finished", "failed run", "aborted").

### Phases, in order

| Word on screen | Meaning | Shown by |
| --- | --- | --- |
| **Ready** | Nothing running; Start is available. | `StartButton`, `PhaseIndicator` |
| **Connecting…** | Opening the measurement socket to the server. | `PhaseIndicator` |
| **Idle latency** ("Measuring idle latency") | Round trips on an idle link, before any load. | `PhaseStep`, `MetricTile` |
| **Download**, **Upload** | The two throughput phases, always in that order. Teal is download, violet is upload. | `PhaseStep`, `Gauge`, `Chart` |
| **Loaded latency · download / · upload** ("Latency under load") | Round trips measured while that phase saturates the link; the bufferbloat grade comes from it. | `LoadCard`, `MetricTile` |
| **Test complete** | Every phase ran and produced a number. | `PhaseIndicator`, `SaveBar` |
| **Warm-up**, **Download · continuous**, **Stopped at / after …** | Continuous mode: a warm-up that is never saved, then a running measurement the user stops. | `PhaseIndicator`, `SaveBar` |

### How a run ended

| Word | Meaning | Status |
| --- | --- | --- |
| **Complete** | All phases ran; the result is **Saved to history**. | `StatusPill` neutral, no dot |
| **Partial** | A phase did not finish: **Cancelled** by the user ("Test cancelled during download"), **interrupted** by a failed request, or **skipped** / **not run**. "Partial results are not saved." | `StatusPill` warn |
| **Error** | The run failed ("Error during latency", "Error during download"). | `StatusPill` danger |
| **Saved as …**, **Not saved in this window** | Where the result went; history can be unavailable in this window. | `SaveBar`, `Notice` |

### Grades and confidence

| Word | Meaning |
| --- | --- |
| **A+ … F** with **Minimal / Low / Mild / Moderate / High / Severe bufferbloat** | The bufferbloat grade from loaded latency (`GRADES`); A+–B ok, C–D warn, F danger. Before upload ends: **Graded after upload**. `GradeBadge` for a result, `GradeLetter` in lists. |
| **Low confidence** | A throughput number that is shown but should not be trusted alone, with its reason: **ramp unsettled**, **unstable** or **insufficient samples**. |

### Availability

| Word | Meaning |
| --- | --- |
| **Server unreachable** | The app cannot reach its server ("Server unreachable — use Retry first"). |
| **Server restarted** | The server restarted during the test, so the phase that was running reports nothing. |
| **Connection lost** | The measurement socket closed mid-run. |
| **Socket unavailable — HTTP latency fallback** | The reverse proxy did not accept a WebSocket (or it closed after idle latency), so latency is measured with HTTP requests. |
| **History unavailable** | Results cannot be stored in this window ("nothing is saved in this window"). |
| **Result not found** | A Result-detail link to a result that is not in history. |

## Iconography

- **Lucide**, outline, **1.75 px stroke**, 14–20 px, `currentColor`, round caps/joins. Production uses `@lucide/vue`; here the glyphs are bundled inline (`components/src/Icon.jsx`), so nothing loads from a CDN.
- Common glyphs: `arrow-down` / `arrow-up` (directions), `activity` (latency), `gauge`, `circle-check`, `circle-x`, `circle-dashed` (pending), `circle-minus` (cancelled/skipped), `triangle-alert`, `info`, `wifi-off`, `copy`, `download`, `share-2`, `history`, `settings`, `timer`, `layers`, `database`, `tag`.
- No icon font, no PNG icons, **no emoji**, no unicode pictographs (only `·`, `—`, `–`, `→` as typography).
- Icons pair with text; icon-only buttons need `aria-label`.

## Logo

`assets/bitgauge-mark.svg` (colour: three gauge arcs in download teal, upload violet, dashed latency
blue; stroke colours are inline light-theme values, so it renders on its own on light grounds; on
dark grounds use the `Logo` component, which follows the theme tokens), `bitgauge-mark-mono.svg`
(`currentColor`), `favicon.svg` (two heavier arcs for 16 px in **dual-ground** mid-tones: an opaque
slate track `#7b8187`, teal `#00939a`, violet `#956ed2`, each ≥ 3:1 on white and on dark
tab strips such as `#202124` and `#35363a`, so the arcs and the track read in light and dark browser
chrome without a colour-scheme query; the asset pipeline strips embedded `<style>`, so a
`prefers-color-scheme` variant is not possible). Wordmark: "Bit" in `--fg` + "Gauge" in teal `--primary-text`, IBM Plex Sans 600,
as in the Nav and About screens. Use the `Logo` component; never redraw.

### Favicons and web manifest

The favicons, app icons and `site.webmanifest` are served from the **app's base path** (the
directory that serves `index.html`), not from an `assets/` subfolder. The manifest's `start_url`,
`scope` and `id` are `./` and its icon `src`s are bare filenames, so they resolve against the
manifest's own URL: the app root, under any base path. Head tags use relative paths for the same
reason. `favicon-16.png` and `favicon-32.png` are transparent renders of `favicon.svg` in the same
dual-ground mid-tones; the app icons (`apple-touch-icon.png`, `icon-192/512*.png`) keep their dark
tile, which carries its own ground:

```html
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="favicon-16.png" sizes="16x16" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
```

## License

BitGauge is free software under the GNU General Public License, version 3 or later (GPL-3.0-or-later), © 2026 Roberto Leinardi. The notice heads every component source, `colors_and_type.css` (so it is also in `components/bundle.css`), `components/bundle.js` and the SVG assets. Preview cards, `.d.ts` files, `components/styles/*.css`, JSON, PNG and generated files carry none. The IBM Plex fonts are under the SIL Open Font License 1.1.

## Files in this system

| Path | What it is |
| --- | --- |
| `tokens.json` | Every token value: colours (dark first, then light), shadows, type faces, families and the `ds-*` type styles, spacing, radii, sizes, layout, share image, chart strokes, opacity, z. Edit values here. |
| `tokens.css` | Generated from `tokens.json`: `@font-face`, the theme blocks, the scales and the `.ds-*` type classes. Never edit by hand. |
| `colors_and_type.css` | Imports `tokens.css`; keeps only what tokens can't express: `color-scheme`, values built from other tokens (`var()`, `color-mix()`, `calc()`), density, motion, the colour and casing of the `.ds-*` classes. |
| `components/bundle.js` | The compiled component bundle: one classic script assigning `window.BitGaugeDesignSystem_1ab699`. Needs React 18 and ReactDOM 18 loaded first. |
| `components/bundle.css` | `colors_and_type.css` (without the import), `base.css` and `components/styles/*.css` concatenated in cascade order. Load `tokens.css` first. **Canvas selector variants:** a Design canvas wraps every mounted component in `div.sc-host-x` (`display: contents`), which breaks child, sibling and structural selectors that cross a component boundary. The build adds, next to each such selector, a variant that also matches through the wrapper — `A > B` gains `A > :where(.sc-host-x) > B`; `A + B` gains `:where(.sc-host-x):has(> A) + B` forms; `:first-child`-style pseudos are guarded with `:where(:not(.sc-host-x) > *)` and get a variant on the wrapper. `:where()` keeps specificity unchanged, so outside a canvas nothing matches differently. Source CSS stays plain; the variants exist only in the bundle. |
| `components/index.d.ts` | Every component's props; each component's own file is `components/<Comp>/<Comp>.d.ts`. |
| `components/<Comp>/README.md`, `components/<Comp>/preview.html` | Guidelines and the live preview of each component. |
| `components/src/*.jsx` | Component sources, one file per component family. Each starts with the GPL notice; `bundle.js` carries it once at the top. |
| `components/States/preview.html` | The States pattern card. |
| `fonts/` | IBM Plex Sans, Sans Condensed and Mono woff2 files, named by `tokens.json` `type.fonts`. |

---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.BitGaugeDesignSystem_1ab699` (65 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens and fonts — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers, and fonts as “Fonts” below says.

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/ibm-plex-sans-400.woff2`, `fonts/ibm-plex-sans-500.woff2`, `fonts/ibm-plex-sans-600.woff2`, `fonts/ibm-plex-sans-700.woff2`, `fonts/ibm-plex-sans-condensed-500.woff2`, `fonts/ibm-plex-sans-condensed-600.woff2`, `fonts/ibm-plex-mono-400.woff2`, `fonts/ibm-plex-mono-500.woff2`, `fonts/ibm-plex-mono-600.woff2`, `fonts/ibm-plex-sans-ext-400.woff2`, `fonts/ibm-plex-sans-ext-500.woff2`, `fonts/ibm-plex-sans-ext-600.woff2`, `fonts/ibm-plex-sans-ext-700.woff2`, `fonts/ibm-plex-sans-condensed-ext-500.woff2`, `fonts/ibm-plex-sans-condensed-ext-600.woff2`, `fonts/ibm-plex-mono-ext-400.woff2`, `fonts/ibm-plex-mono-ext-500.woff2`, `fonts/ibm-plex-mono-ext-600.woff2`, `fonts/ibm-plex-sans-cyrillic-400.woff2`, `fonts/ibm-plex-sans-cyrillic-500.woff2`, `fonts/ibm-plex-sans-cyrillic-600.woff2`, `fonts/ibm-plex-sans-cyrillic-700.woff2`, `fonts/ibm-plex-sans-condensed-cyrillic-500.woff2`, `fonts/ibm-plex-sans-condensed-cyrillic-600.woff2`, `fonts/ibm-plex-mono-cyrillic-400.woff2`, `fonts/ibm-plex-mono-cyrillic-500.woff2` and `fonts/ibm-plex-mono-cyrillic-600.woff2` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/ibm-plex-sans-400.woff2` lands on `project/ds/<folder>/fonts/ibm-plex-sans-400.woff2`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| IBM Plex Sans | `fonts/ibm-plex-sans-400.woff2` (weight 400) | `read` the file with `project/` in front | `var(--font-sans)` | `ibm-plex-sans` |
| IBM Plex Sans Condensed | `fonts/ibm-plex-sans-condensed-500.woff2` (weight 500) | `read` the file with `project/` in front | `var(--font-cond)` | `ibm-plex-sans-condensed` |
| IBM Plex Mono | `fonts/ibm-plex-mono-400.woff2` (weight 400) | `read` the file with `project/` in front | `var(--font-mono)` | `ibm-plex-mono` |
| IBM Plex Sans Ext | `fonts/ibm-plex-sans-ext-400.woff2` (weight 400) | `read` the file with `project/` in front | `var(--font-sans)` | `ibm-plex-sans-ext` |
| IBM Plex Sans Condensed Ext | `fonts/ibm-plex-sans-condensed-ext-500.woff2` (weight 500) | `read` the file with `project/` in front | `var(--font-cond)` | `ibm-plex-sans-condensed-ext` |
| IBM Plex Mono Ext | `fonts/ibm-plex-mono-ext-400.woff2` (weight 400) | `read` the file with `project/` in front | `var(--font-mono)` | `ibm-plex-mono-ext` |
| IBM Plex Sans Cyrillic | `fonts/ibm-plex-sans-cyrillic-400.woff2` (weight 400) | `read` the file with `project/` in front | `var(--font-sans)` | `ibm-plex-sans-cyrillic` |
| IBM Plex Sans Condensed Cyrillic | `fonts/ibm-plex-sans-condensed-cyrillic-500.woff2` (weight 500) | `read` the file with `project/` in front | `var(--font-cond)` | `ibm-plex-sans-condensed-cyrillic` |
| IBM Plex Mono Cyrillic | `fonts/ibm-plex-mono-cyrillic-400.woff2` (weight 400) | `read` the file with `project/` in front | `var(--font-mono)` | `ibm-plex-mono-cyrillic` |

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`; stored assets and their paths: `api/assets/<Group>.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` is the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, fill, border, chart, palette, type, spacing, radius, shadow, font-size, line-height, font-weight, letter-spacing, layout, size, share, opacity, z-index. (35.6k)

**Icons and assets**

- `api/assets/Other.md` — 9 files, by path. (0.6k)

**Guidelines** (the rest of this brand book, a file each)

- `docs/components/charts.md` · `docs/components/gauge.md` · `docs/components/navigation.md` · `docs/components/notices.md` · `docs/components/phase-indicator.md` · `docs/components/save-bar.md` · `docs/components/share-panel.md` · `docs/components/tiles.md` · `tokens.md`

**Components** (`api/components/<Comp>.md`, 65)

- **Brand**: `Icon` — Lucide outline icon (1.75 px stroke, currentColor) from BitGauge's bundled glyph set — use for every UI glyph; never emoji · `Logo` — The BitGauge mark (and optional wordmark) — use in headers, splash and share images; never redraw it · `AppIcons` — AppIcons
- **Forms**: `Segmented` — Segmented control for 2–4 mutually exclusive settings · `Checkbox` — Checkbox and card radio for Settings · `Input` — Text/number input with focus ring and inline error · `Select` — Combobox button in the input shell; its listbox opens on demand (language, overhead presets, run-length unit) · `Switch` — On/off switch for boolean settings ("Auto-start", "Include label") · `Toggle` — Compact toggle button for an on/off option inline with other controls
- **Navigation**: `AppHeader` — Persistent app header and narrow-layout tab bar — pass server, host, status and the scoped nav items · `Nav` — The app's navigation for every screen: the desktop AppHeader, the compact header, or the TabBar docked to the bottom of a narrow layout, all fed by one BGPrefs…
- `TabBar` — TabBar · `ChoiceCard` — ChoiceCard — a card-style radio (preset picker): icon, title, optional badge, radio dot, mono description · `ChangedMark` — "changed" marker (dot + word, --primary-text) beside a setting that differs from the server default · `Modal` — Makes its element modal while active: the rest of the page is inert except its live regions, which keep announcing, focus moves inside and wraps, and on close… · `GradeBadge` — GradeBadge · `FieldError` — Inline error under a field · `LiveRegion` — Visually hidden polite announcer — one per screen, a direct child of  · `OptionRows` — OptionRows · `PopoverSeparator` — A hairline between sections of a popover (role="separator") · `PopoverFooter` — The button row at the bottom of a dialog popover (Cancel / Apply), right-aligned above a hairline · `Stat` — Stat · `ThemeSync` — ThemeSync · `PhaseIndicator` — PhaseIndicator · `ShareFormat` — The same helpers on the namespace: window.<Namespace>.ShareFormat.summary(props) etc · `LastResult` — LastResult · `SkeletonRows` — SkeletonRows · `Slot` — Fills a component's element prop from markup — what a Design canvas needs, since an x-import attribute cannot hold an element · `ToastRegion` — Fixed bottom-right slot for one toast, over the page; lifts above the mobile TabBar
- **Actions**: `Kbd` — Keycap hint for keyboard shortcuts · `Button` — Verb-first action button ("Start test", "Run again", "Download JSON") — primary for the one main action per view · `Link` — Standalone text link for small actions and docs — one weight and colour everywhere; never set them inline · `Popover` — Floating panel under its trigger, for History's Export menu and date-range picker; OptionRows gives it single-choice rows · `Menu` — Menu button with a popup of choices (context label picker) or actions (row menu) · `StartButton` — The Test screen's Start / Stop control — pass the role, never build it from a raw Button · `Tooltip` — Hover/focus tooltip for absolute timestamps, and disabled reasons
- **Layout**: `Card` — Card surface for grouped content (load card, quality list, history table) · `Disclosure` — A heading that opens and closes the section below it — Settings "Advanced" and Result detail's "Test parameters" on narrow layouts · `MetaList` — Label / value rows for meta and facts · `Snippet` — Terminal-surface snippet for CLI commands and config (About, base-path error) · `Table` — Data table for History results, Compare and the Result-detail chart tables; numeric columns are right-aligned mono, and it is the only place .tbl markup is wri… · `Tabs` — Underline tabs for switching views within a screen
- **Charts**: `Format` — Number formatting for every rate, latency, duration and byte count: 3 significant digits, unit steps at ×1000, bytes mode ÷ 8 · `Chart` — Live / per-phase throughput chart with warm-up band, phase separators, event marks and a summary label · `PhaseChart` — Result-detail chart card for one phase: stored series with null gaps, warm-up as a hatched excluded interval, event chips, latency under load dashed on its own…
- **Status**: `Chip` — Rounded chip for settings summary, label/context filters and suggested labels · `StatusPill` — Dot + UPPERCASE condensed status pill for connection and run state ("Connected", "Live", "Partial") · `GradeLetter` — The bufferbloat grade as a small tinted letter for lists: History's table and phone cards · `StatusBadge` — Icon + text result qualifier badge — every number's qualifier ("Low confidence", "Partial")
- **Dialog**: `Dialog` — Modal for confirm (Clear all), compare, share and import results
- **Feedback**: `EmptyState` — Empty state for first-run History and filtered-to-nothing views · `FullScreenError` — Full-screen deployment error (base path mismatch) · `Notice` — Inline notice for run conditions ("Low confidence result", "Server unreachable") — see docs/components/notices.md · `ProgressBar` — A determinate progress bar for work with a known size, such as importing a history file · `SaveBar` — Result status bar under the Test screen's instrument card — saved / unsaved / kept / complete · `Skeleton` — Initial-load skeleton matching the final layout (tiles, history rows, charts) · `Toast` — Toast confirming a completed action ("Summary copied.", "Result deleted." + Undo)
- **Measurement**: `Gauge` — The live speed gauge — the Test screen's hero · `LoadCard` — Bufferbloat / loaded-latency / RPM card (Test screen, Result detail) · `MetricTile` — Metric tile for download, upload, latency, jitter — the number always ships with its qualifier · `PhaseStep` — A phase row (idle latency → download → upload) with its state and progress; PhaseIndicator stacks 1–3 of them · `QualityList` — Quality-of-experience list (streaming, gaming, video calls) · `SharePreview` — The share image: 1200 × 630, always dark, laid out on a 480 × 252 box and scaled — fluid in the share panel, exact with size="full"; LastResult is the idle Tes… · `ShareStates` — ShareStates
- **Patterns**: `States` — States
