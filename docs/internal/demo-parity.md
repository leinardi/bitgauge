# Demo Parity Harness

The design's prototype (`docs/design_system/prototype/`,
[docs/internal/design-export.md](design-export.md#design-export)) is a clickable kit of every screen
and state; the Vue app in demo mode (`VITE_DEMO=1`, [frontend.md
§9](../features/technical-stack/frontend.md#9-demo-build)) runs the real engine against a simulated
link. The harness drives both into the same states, compares what they show, and holds the known
differences in a committed baseline (`.parity-baseline`) that may only shrink. It finds two kinds of
drift: the Vue app moving away from the design, and gaps in the demo (its links, fixtures and
scenarios in `web/src/demo/`) that keep it from reaching the state the kit shows.

It runs on demand, never in CI, and never touches the image or `web/dist`. It needs no network: both
sides are served locally, and a request to anything but the two local servers is blocked.

## The Canvas Runtime

The prototype's boards run on the canvas runtime of their artifact type, which is not ours to
commit. `web/parity/prototypeServer.ts` serves the snapshot with a local copy of it at
`web/parity/.cache/canvas/dc-runtime.js` (gitignored), and refuses to start when the copy is missing
or its hash is not the one `docs/design_system/SOURCE.json` pins. The `design-sync` skill fills it,
so a fresh clone needs a session that can read the artifacts before its first run. The runtime
changes with the artifact type's releases: when the pinned version can no longer be downloaded, a
new sync moves the pin.

## Running It

```bash
make demo-parity                          # default project: light, 1440×900
make demo-parity SCENARIO=test/*          # scenario ids or prefix/*, comma-separated
make demo-parity-full                     # all four projects: {light,dark} × {1440×900,390×844}
make demo-parity-report                   # the HTML report of the last run
make demo-parity-update                   # drop baseline entries a complete run no longer finds
make demo-parity-accept REASON="..."      # accept a complete run's new differences, with a reason
make demo-parity-servers                  # both sides on the harness ports, to look at by hand
make demo-parity-browsers                 # install the pinned Chromium when it is missing
```

`MATRIX=full` works on every target. Playwright's own filters (`--grep`, `--project`, a file
argument, `--reporter`, `--last-failed`) are refused: the reporter judges a run against what the
selection says ran, so the selection has to be the harness's own. The 390×844 window is the kit's
mobile frame; both sides switch to their mobile layout below 1140 px.

A full-matrix run takes about two minutes on a 32-thread machine: the demo plays its runs in real
time, the longest a complete Standard test of about 28 s.

## What It Compares

Each scenario (`web/parity/scenarios.ts`) runs its steps on both sides: one per Test screen state
(`test/<state>`, its four Continuous states included), the share dialog of a complete result
(`share/complete`), one per kit History variant (`history/<variant>`), the Result detail in each of
the kit's states (`result`, `result/<state>`), Settings at its defaults and in each state its
controls reach (`settings`, `settings/<state>`), `about` and `about/unreachable`. Steps name states
and screens; how each side reaches them lives in `web/parity/drivers.ts`:

- **The prototype's choices** are the props its Main board declares (`data-props` in
  `Main.dc.html`), the ones its own editor offers. The driver sends them to the open page through
  the canvas runtime (`__dcSetProps`) and keeps them all, since a call replaces the one before.
- **A Test screen state** is forced on both sides. The prototype shows the state its props name
  instead of its run timeline. The Vue side picks the state in `DemoPanel`'s Force state control,
  which plays that state's scenario and holds it at the kit's instant. The one exception is
  `basepath`: the kit's state is the page-path mismatch, so the Vue demo, built for `/`, is opened
  under `/speed/`, where the page detects it before any request. The kit's idle states (`idle`,
  `param-ignored`) show the last result its history holds, so the Vue demo's panel seeds the kit's
  eight results before them.
- **A screen** is reached by its navigation item's name in the Primary navigation the window shows;
  the item marked current is the proof it landed.
- **A History variant** is a prop of the prototype. The Vue demo's panel seeds the history instead
  (the kit's eight results, none, unavailable, or never opened for `loading`), and the driver then
  uses the screen as a person would: selecting the kit's rows, opening Compare, Clear all, the
  export menu or the date range, searching, deleting the selection, or importing a file. Two states
  need a hand from the driver: `importing` reads a file that never finishes, and `safari` reports
  Apple's `navigator.vendor`.
- **A Result detail state** is the prototype's State and Demo choices. The Vue demo sets the
  kit's label in Settings (Result label), runs the kit's run, or the loaded-latency case the state
  names, and opens its Details; a saved result gets the kit's note. It then deletes the result or
  copies its summary with a clipboard that refuses; `not-found` sends the router to an id the
  history does not hold, and `history-unavailable` runs the test with history unavailable.
- **The page's scroll** goes back to the top after the History and Result detail steps, whose
  clicks and fields scroll it, since the kit's screens show each page from its top.
- **A Settings state** is reached the same way on both sides, through the screen's own controls:
  Advanced opened, the Quick preset chosen, a download minimum above the maximum, and Reset all.
- **An unreachable server** is the prototype's Server unreachable switch and the Vue demo's
  `offline` scenario.

Before reading anything, both pages are put in the same state: the wall clock fixed, UTC, en-US,
reduced motion, the project's color scheme, and the prototype's theme set to the product's default,
System, with its browser on Chrome, since the harness drives Chromium and the prototype defaults to
Firefox, and its page served over http, as the Vue demo is. Then the harness waits until the DOM has
stopped changing.

| Layer | Reads | Produces |
| --- | --- | --- |
| Content | The accessibility tree of each region: the header (the top bar, and on a narrow window the tab bar), the page itself, notices (alerts and statuses outside every landmark), open dialogs; an `inert` subtree is read as hidden, as assistive technology reads it, though Playwright's snapshot leaves out only `aria-hidden` ones | `missing` (only in the prototype), `extra` (only in Vue), `changed` (same element, different name or text), `attrs` (different state such as `disabled` or `level`) |
| Style | A bounded set of elements (headings, buttons, links, tabs, radios, column headers and statuses), paired by region, role, name and occurrence | One finding per computed property that differs: font, color, padding, gap, radius, border, size. Lengths within 1px are equal |
| Layout | Every drawn element with text of its own, every landmark, list, group, figure, image and canvas, and each region's root, paired as the style layer pairs | One finding per box edge that differs: `x`, `y`, `width`, `height`. Lengths within 1px are equal |
| Visual | Full-page screenshots of both sides and a heatmap | Report attachments only, never a finding |

`web/parity/normalize.ts` lists what is deliberately treated as equal, each with its reason:

- a link and a button;
- a paragraph and its text;
- decorative icons;
- empty live regions;
- each side's own page host: the Vue demo shows the origin it is served from and the prototype a
  mocked host, as the spec asks of both, so either reads as one token (never any other host), and
  the scheme before it is each server's (the demo's http, the prototype's mocked https), so either
  reads as one scheme;
- a measured value: the number of a rate, latency, responsiveness (RPM), size, duration or share,
  also where the gauge's note, a result tile or the stop notice words it without its unit (avg so
  far, peak, median, min, p90, a stopped upload's confirmed requests), the prefix of a data size,
  short or spoken (1.15 GB, 1.15 gigabytes), the number of streams in use, and the digits of a time
  of day. A range (a phase's estimated duration, a scale's bounds) is never measured, so it is
  compared as written.

Anything added there hides a class of difference for good, so it needs the same justification.
`web/parity/compare/style.ts` skips a property only where it cannot render: a border color where
neither side draws a border (no width, or a fully transparent color), a gap outside flex and grid,
and the padding, gap and weight of an icon-only button centered in a box of the same size on both
sides. A corner radius is compared as drawn, at most half the box's shorter side, so `9999px` and
`calc(infinity * 1px)` are the same pill. It skips an element shown to screen readers only, clipped
with an ancestor or by itself to a box of at most 1 px, since none of its style renders.

The layout layer (`web/parity/compare/layout.ts`) sees what the other two cannot: a line that wraps,
a row that grows, a box that moves. What it measures follows what is drawn, not the accessibility
tree: an element `checkVisibility` rejects with its visibility and opacity checks, an empty box or
one clipped to screen readers is left out, while decorative text hidden from screen readers (a
chart's axis labels) is measured. Each box is compared relative to the nearest ancestor both sides
have, so a wrapper only one side's markup has is never the reference, and a row that grows is
reported at the row rather than again on everything inside it; a region's root is compared against
the viewport, so a region that moves as a whole is reported once. Things below a box that grew still
move against their shared ancestor, so a fix upstream clears findings further down. An element that
shows a measured value has its `x` and `width` skipped, since they follow the number; its top and
height are compared.

The Vue demo's panel is never compared: the prototype has no panel of its own, since its choices are
made in the canvas editor.

### Why the Runs Repeat

The demo's clock runs in event time and its link draws from a seeded generator
([frontend.md §9](../features/technical-stack/frontend.md#9-demo-build)), so a scenario gives the
same numbers, and the same layout, on every run. A difference that comes and goes between two runs
of the same code is a harness fault to find, never one to baseline twice:

- The comparison still reads units, labels and qualifiers rather than measured numbers: the demo's
  numbers are its own measurement, not the kit's mock. Whether a number is right is the engine's
  and the demo's tests' business, not parity's.
- A run the Vue demo plays to its end (completion, a scripted stop, a failure) plays at the panel's
  4x, and so does a held Continuous run: in event time it reads the same instants at any speed.
  The other held runs, and the early error, play at 1x, because the page's own timers count real
  time (the 5 s live-region rate, the Duration row's elapsed time) and have to have run by the
  instant the kit shows.
- For a state that starts a run, the driver waits for Start to turn into Stop: before Start the
  page sits quiet while it loads, and a read then would show Idle. A run its scenario ends (a
  scripted stop, a failure, completion) has arrived once Stop is gone again; a page still showing
  Stop is a harness error, never a difference. A held run has arrived once the page has stayed
  quiet for 1.5 s: a running test changes it every couple of hundred milliseconds at most, and a
  held one never again.
- A scripted stop goes through the page: the demo asks the page to press Stop, as the user would
  ([frontend.md §9](../features/technical-stack/frontend.md#9-demo-build)), so the page's own stop
  path ends the run.
- The auto-start countdown runs in the page, where the demo's hold cannot stop it. It pauses while
  the page is hidden ([ui/flows.md §2](../features/ui/flows.md)), so the driver reports the page as
  hidden and the countdown stays at its start, as the prototype's forced one does.

## Reading a Run

The reporter prints a coverage table after every run:

```text
demo parity · run f9d1bbd8 · matrix full · scenarios all · complete · mode check
  expected  100 pairs (4 projects × 25 scenarios)
  compared  100
  baseline  4066 checked · not checked this run: 0 (project not selected), 0 (scenario filtered out), 0 (not compared)
```

A failed test is one of two different things:

- **A parity failure** lists differences missing from the baseline, or baseline entries that are no
  longer found. The pages rendered and were compared; they disagree with the baseline.
- **A harness error** (`harness: <side> <scenario> step <n>: ...`) means a step could not reach
  its target or a page never settled, so nothing was compared. Fix the driver or the scenario.
  Never accept your way past one; update and accept refuse to write while any exist.

The HTML report (`make demo-parity-report`) holds, per test:

- both screenshots and the heatmap;
- both raw accessibility snapshots of every region;
- `findings.json`.

## The Baseline

`.parity-baseline` is tab-separated, one line per difference:
`projects  scenario  layer  path  kind  detail  reason`. In the projects column, `*` means all
four. The harness writes the file; never edit it by hand.

- A normal run fails on a difference the baseline does not list, on a listed one that is gone, and
  on an entry naming a scenario or project that no longer exists.
- `update` only removes entries. `accept` also adds the run's new differences, with the given
  reason, and keeps the reason of entries already there.
- Both write only after a complete run: every expected pair compared, no harness error, nothing
  skipped or interrupted. Otherwise the file is left byte-identical. The write is atomic.
- Only the pairs a run compared are changed. A default-project or filtered run leaves every other
  entry as it is and reports it as "not checked".

Each entry keeps the reason it was accepted with. Run the full matrix after changing tokens, theme or
layout, and before accepting anything.

## Classifying a Difference

For each new difference, decide where it belongs, in this order:

1. **The demo** (`web/src/demo/`): its link, fixture or scenario does not reach the state the kit
   shows, for example a server name or a measured value the fixture gets wrong. Fix the demo.
2. **The Vue app** renders it differently: a missing label, a different weight, a wrong token. Fix
   the app.
3. **The spec.** A difference in behavior (what a state says or offers) is settled by
   [`docs/features/ui/`](../features/ui/README.md), which wins over the export on behavior: a gap
   there is a docs change first, and the code follows.
4. **The export** is wrong or out of date. It is never edited here
   ([docs/internal/design-export.md](design-export.md#design-export)): the export wins on visuals,
   so a visual difference where the export is at fault becomes an upstream note
   ([notes/design-system-upstream.md](notes/design-system-upstream.md)), worked off by editing the
   artifact, and the next sync carries the fix.
5. **Intentional.** Accept it with a reason that says why.

`make demo-parity-servers` serves both sides on the harness ports for looking at a difference by
hand: the prototype on `http://127.0.0.1:5183/Main.dc.html` and the Vue demo on
`http://127.0.0.1:5182/`. These ports are the Makefile's `PARITY_PROTO_PORT` and `PARITY_DEMO_PORT`,
off runhold's 5180 and 5181 so both projects can run the harness at once. Any parity target takes
other ones on the command line (`make demo-parity PARITY_DEMO_PORT=5290 PARITY_PROTO_PORT=5291`); a
port already in use fails the run rather than comparing another project's server.

## When a Feature Changes

The harness gates what it already visits. A change to anything a scenario compares fails
`make demo-parity`:

- **Stale differences** are fixes: drop them with `make demo-parity-update`.
- **New differences** fail the run until they are fixed or the maintainer accepts them. Which of the
  spec, the design and Vue is right is the maintainer's call.
- **A renamed heading or label** gives every difference under it a new identity, because the path
  is part of it. The old ones go stale and the same differences come back as new; confirm with the
  maintainer that it is the same decision before accepting them.

What no scenario visits is invisible to it. `web/parity/coverage.test.ts`, run by
`make demo-parity` (through `npm run test:parity`), closes the part of that gap that can be
enumerated. It fails when:

- a Vue page or a prototype screen has no row in its page table, or a row names one that is gone;
- a Test screen state of the prototype has no scenario, or a scenario names a state the kit dropped;
- a kit History variant, Result detail state or Settings state has no scenario, or the scenario
  lists disagree with the kit's;
- a choice of the prototype (Responsiveness, the Continuous run length, Compare B, the Result
  detail's Kind and Continuous length, the About switches) has no scenario, or the kit has grown
  one the harness does not drive;
- the Vue driver's list of states that start a run disagrees with the start flags of
  `DEMO_SCENARIOS`, or its list of states that hold their run disagrees with their holds.

Dialogs, menus and error states cannot be enumerated, so for every new or changed feature:

1. **A demo scenario first**, so the Vue demo can reach the new state at all.
2. **A parity scenario for every new screen, dialog or state**, with a driver method when the step
   is new.
3. **Run `make demo-parity`**, and `make demo-parity-full` after a token, theme or layout change.
4. **Place what is new** (§ Classifying a Difference). Never accept it in bulk.

## Extending It

- **A new scenario**: an entry in `scenarios.ts`, and a driver method when the step is new. When the
  two sides need different locators, that difference goes in the driver, never in the scenario.
- **A new step that cannot reach its target on one side** is a harness error, by design. Keep only
  targets both sides have; the content layer still reports what one side lacks.
- **The unit tests** (`web/parity/**/*.test.ts`, run by `make demo-parity` before the browsers
  start, or alone with `npm --prefix web run test:parity`) cover the parser, the comparisons, the
  normalization, the selection, the baseline rules, the capture and settle steps over fakes, and
  the scenario coverage. They need no browser.
