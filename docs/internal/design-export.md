# Design Export

The visual contract is the BitGauge design, edited in two private claude.ai artifacts: the
**BitGauge Design System** (brand, tokens, component contracts and source) and the **BitGauge
prototype** (the app's screens, in every state). Git holds a pinned, unedited snapshot of both, which
these pages call the design export:

- `design_system/`: the design system's readme, token spec, component docs and source, and, in
  `design_system/prototype/`, the prototype's boards, called the app kit. Only the design system's
  generated `api/` and `manifest.json` and the prototype's own copy of the design system are left
  out.
- `web/design/`: the files the web app ships: `tokens.css`, `colors_and_type.css`, `base.css`,
  `fonts/` and `assets/` (icons, web manifest)
  ([frontend.md §8](../features/technical-stack/frontend.md#8-theming-hook)).
- `design_system/SOURCE.json`: the two artifacts, the retrieval date, and the source and hash of
  every file of the two trees. The `design snapshot` commit hook compares the trees with it
  (`node scripts/design-import.mjs --check`).

The demo parity harness compares the prototype with the Vue demo on demand
([runbook](demo-parity.md)). Changes the design still needs are written down
in [`notes/design-system-upstream.md`](notes/design-system-upstream.md).

## Provenance Rule

**Never hand-edit `design_system/` or `web/design/`.** A change is made in the artifact and arrives
here with the next sync. The export carries no spec pages: the product spec lives only in
[`features/`](../features/README.md).

## Precedence

- **Visuals:** the export is canonical for how things look: color, type, spacing, iconography,
  motion and layout details.
- **Behavior:** [`features/ui/`](../features/ui/README.md) is canonical for what each screen
  contains, which states it has and what each flow does; the numbers' meaning is in
  [`features/measurement.md`](../features/measurement.md).
- **Conflicts:** when the export disagrees with the UI spec on behavior, the disagreement is
  resolved in the spec first and then implemented. Technical decisions in
  [`features/technical-stack/decisions.md`](../features/technical-stack/decisions.md) win over both.
- **Accessibility:** the export must meet the contrast and focus requirements of
  [`features/ui/i18n-a11y.md`](../features/ui/i18n-a11y.md); a token that fails them is fixed in
  the design system artifact, not overridden in code.

## Syncing the Design

Only an agent session with the Artifact tool can read or edit the artifacts; the `design-sync`
skill in `.agents/skills/` holds both procedures.

1. Download both artifacts and run `node scripts/design-import.mjs <prototype-dir>
   <design-system-dir>`. It refuses a download that does not match the artifacts' own listing, and a
   prototype whose copy of the design system is not the design system's.
2. Read what it printed and the diff: a removed token that `web/src` still uses does not fail the
   build.
3. Run the gates and open a pull request with the snapshot and what the app needs to follow it.

The design is also corrected that way round: an upstream note is worked off by editing the artifact,
each batch of edits approved before it is published, and then synced.
