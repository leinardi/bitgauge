# Documentation Restructure Report

Stage 1 of the documentation rework: `docs/` becomes a published set plus an unpublished
`docs/internal/`. The plan is [`plan.toml`](plan.toml). Status: **done.** Plan 1 and plan 2 approved
by the owner and applied; all 90 mappings reviewed by the owner; `plan verify` passes but for one
finding the owner accepted (below).

## Baselines

- Base commit: `8c8be02a9b9e5736fc54ca14a2d0a7fd4377d627` (`origin/main`, fetched 2026-12-03), on a
  clean tree.
- `blocks.json`: the content baseline of every Markdown file (`docstool inventory --blocks`).
- `urls.json`: source-derived, because the repository has no site yet. URL preservation can only be
  **partially verified**: GitHub paths and heading anchors are covered, built routes are not.
- `docstool check --site-planned` on the old tree: 26 links leave `docs/` (to `../../deployments`,
  `LICENSE`, `CONTRIBUTING.md` and the like); they are fixed in stage 2, when the site exists.

## Classification

Published means on the stage 2 site; "excluded" means it stays outside `internal/` because its
path is cited, but `exclude_docs` keeps it off the site.

| Path | Class | Lifecycle | Cited by | Outcome |
| --- | --- | --- | --- | --- |
| `features/` core: product, principles, glossary, measurement, architecture, wire-protocol, compatibility, configuration, deployment-example, edge-cases, security, README | published | living | ~2,000 code, test and skill citations by path and section number | stays, frozen paths and numbering |
| `features/ui/` | excluded (d4) | living | web/src, e2e, skills | stays |
| `features/technical-stack/` | excluded (d4) | living | Cargo.toml, workflows, meta-tests, skills | stays; gains `rust.md` |
| `research/browser-upload-limits.md` | published | living | the shipped SPA (`web/src/lib/links.ts`) | stays, frozen URL |
| `research/` (other 7) | internal | record | wire-compat skill, CONTRIBUTING, README | `internal/research/` |
| `README.md` (docs index) | internal (d3) | living | pre-commit, design-import.mjs, lint configs, AGENTS.md, skills | Design Export to `internal/design-export.md`, the rest to `internal/README.md` |
| `release.md` | internal (d1) | living | workflows (messages too), Dockerfile, dependabot, trivyignore, AGENTS.md, skills | `internal/release.md` |
| `rust-port.md` | mixed (d2) | living and record | ~45 code comments, clippy/deny tomls, Makefile, AGENTS.md | living part to `features/technical-stack/rust.md`; record to `internal/history/rust-port.md` |
| `engineering/README.md` | internal | index | none outside docs | merged into `internal/README.md`, then deleted (d6) |
| `engineering/accuracy-harness.md`, `demo-parity.md`, `health-audit.md` | internal | living runbooks | AGENTS.md, skills, web/harness, web/parity | `internal/` |
| `engineering/design-system-upstream.md` | internal | living notes | design skills | `internal/notes/` |
| `engineering/going-public.md` | internal | record, 9 items open | none outside docs | `internal/history/`, status line (d7) |
| `engineering/qa/*` (5 rounds) | internal | record | none outside docs | `internal/qa/` |
| `engineering/harness-runs/*` | internal | record | release.md, accuracy-harness skill | `internal/qa/harness-runs/` |
| `design_system/` | excluded | pinned snapshot | SOURCE.json, the design snapshot hook | frozen, never edited |

## New Layout

```text
docs/
  index.md                    landing page (stage 2)
  getting-started.md          new, from the README quick start (d4, G8)
  verifying-releases.md       new, the user-facing part of the release runbook (d1, G8)
  features/                   the spec, in place; ui/ and technical-stack/ off the site
    technical-stack/rust.md   the living half of rust-port.md
  research/browser-upload-limits.md
  design_system/              off the site
  internal/
    README.md                 the internal index (from docs/README.md and engineering/README.md)
    design-export.md          from docs/README.md, Design Export
    release.md  accuracy-harness.md  demo-parity.md  health-audit.md
    notes/design-system-upstream.md
    history/going-public.md  history/rust-port.md
    research/                 7 prior-art notes
    qa/                       5 QA rounds, harness-runs/
    restructure/              this record
```

## Owner Decisions

Recorded as `[[decision]]` entries d1 to d7 in the plan.

- **d1 (G3, G8, G10):** move the release runbook and rewrite every citation, the workflow error
  messages included; add `verifying-releases.md`.
- **d2 (G3, G10):** `rust-port.md` is mostly living (`tests/wire.rs` encodes its differences table
  by row; `make rust-pin-bump` rewrites its pin line through `RUST_PIN_DOCS`). The living sections
  (Crate Choices, Lint Boundary, Server Design, Intended Differences from Go, Reuse Ledger with
  Shared Crates) become `features/technical-stack/rust.md`; code comments cite it as `rust.md`, the
  way they cite `backend.md`. Decisions, Findings During the Port, API Map and Test Map become
  `internal/history/rust-port.md`.
- **d3 (G3, G10):** `docs/README.md` moves to internal; its map of published pages is replaced by
  the site nav (dropped blocks recorded in `mappings.toml`).
- **d4 (G2, G8):** published: the `features/` core, `browser-upload-limits.md`, a new Getting
  started. `features/ui/` and `features/technical-stack/` are not published; they cannot move
  (frozen), so stage 2 excludes them with `exclude_docs`, and published pages that link to them get
  GitHub URLs.
- **d5:** `.parity-baseline:6` is a comment the harness writes from `web/parity/baseline.ts`; both
  lines are edited identically, a deliberate exception to the make-only rule.
- **d6 (G5):** `engineering/README.md` is deleted by a follow-up plan once its blocks are proven to
  be in `internal/README.md`.
- **d7 (G7):** `going-public.md` is archived with a status line; its 9 open items are not carried
  over.

## What Apply Does, and What Follows by Hand

`plan apply` (dry run: 121 operations) moves or archives 22 files, splits two, and edits 61 files
outside `docs/`: 11 skills, AGENTS.md, README, CONTRIBUTING, SECURITY, the Serena memory (links),
and 79 `[[reference]]` line edits in workflows, tomls, the Makefile, the Dockerfile, scripts, Rust
and TypeScript comments. Twelve `[[reference]]` entries leave their line unchanged: they are bare
relative names in records (`release.md`, `accuracy-harness.md §5`) that stay correct after the move,
listed only so validate can account for them (G7: records keep their text).

After apply, by hand, each change recorded in `mappings.toml` for the owner's review:

1. Move Decisions, API Map and Test Map from `rust.md` into `internal/history/rust-port.md`
   (docstool applies only one split per source file); retitle `rust.md` "Rust Implementation" and
   rewrite its introduction.
2. Merge `engineering/README.md` into `internal/README.md` and rewrite it as the internal index.
3. Write `getting-started.md` and `verifying-releases.md`, every command and claim from the code.
4. Rewrap the 22 Markdown lines apply pushes past 100 columns, and the comment lines in workflows,
   tomls and Rust that the longer paths push past their wrap.
5. Correct the contradicted claims below, each rewording in `mappings.toml` (owner's choice, asked
   at the mappings review).

## Claims the Code Contradicts

Found by seven read-only audits of the published and excluded spec pages against the code (each
claim opened on both sides) and by `docstool drift`; rows marked "Checked" were reopened by hand.

| # | Claim | Code | Status |
| --- | --- | --- | --- |
| 1 | `wire-protocol.md:40`: `/metrics` is "Prometheus text, or OpenMetrics when `Accept` asks for it" | always OpenMetrics, `src/metrics/endpoint.rs:36`; the page's own §10 agrees | Checked |
| 2 | `wire-protocol.md:357`: the OpenAPI file is "(planned)" | `api/openapi.yaml` exists, 634 lines; §11's schema list also omits `DurationBounds` | Confirmed |
| 3 | `architecture.md:69`: assets "may be embedded precompressed (Brotli, gzip)" | no compression in `src/web*` or `web/vite.config.ts` | Checked |
| 4 | `build-packaging.md:22`: the `web` stage makes "precompressed assets" | plain `vite build`, `Dockerfile:51` | Confirmed |
| 5 | `architecture.md:27`, `decisions.md:25`: the SPA is built "at image build time" | true for the local `runtime` target only; the release image is `prebuilt` from `make rust-release-dist` | Confirmed |
| 6 | `build-packaging.md:20`: the stage table | omits `dist`, `base` and `prebuilt`, the stage the release ships | Confirmed |
| 7 | `deployment-example.md:151`: "watch the Prometheus process metrics" | no process collector, `src/metrics.rs`; `backend.md:224` says so | Checked |
| 8 | `build-packaging.md:96`: warm-up workflows run on push | also weekly cron and `workflow_dispatch` | Confirmed |
| 9 | `build-packaging.md:93`: `harness.yaml` runs "before a release" | nothing calls it; dispatched by hand | Confirmed |
| 10 | `decisions.md:46`: "BitGauge's own hyper-util accept loop" | rust-common's `service_kit::http::serve`, `src/server/http.rs:36` | Confirmed |
| 11 | `decisions.md:76`: the subscriber "built by the `logger` module" | built by rust-common's `tracing-setup` | Likely |
| 12 | `frontend.md:53`: `engine/messages.ts` "has two runtime exports" (lists three) | seven, `web/src/engine/messages.ts:31-49` | Confirmed |
| 13 | `frontend.md:125`: the app takes only three engine exports | also `validateDerivedResult`, `resolveSettings`, `browserIdentity`, `RAMP_SEQUENCE` | Confirmed |
| 14 | `frontend.md:281`: one locale file per screen | also `a11y`, `errors`, `notices`, `share` | Confirmed |
| 15 | `frontend.md:11`: the `src/` tree | omits `export/` | Confirmed |
| 16 | `security.md:90`: "a meta-test rejects" hyper client features | cargo-deny `[[bans.features]]` in `deny-shipped.toml:51`; no meta-test | Confirmed |
| 17 | `configuration-security.md:110`: a limiter entry has a "last-seen time" | `refilled_at` only; recency is the idle list, `src/ratelimit.rs:166` | Likely |
| 18 | `ui/url-params.md:65`: `lang` accepts `en` | `['en', 'it']`, `web/src/i18n/index.ts:40` | Checked |
| 19 | `edge-cases.md:165`: without IndexedDB a result exports as JSON or CSV | CSV only from History; the Test and Result screens offer JSON | Confirmed |
| 20 | `features/README.md:10`: "implemented, not yet released" | tags `v0.1.0` to `v0.1.2` | Checked |
| 21 | `measurement.md:1294`: latency shows one decimal below 10 ms | whole ms from 9.95 ms and on a coarse timer; "< resolution" below the resolution, `web/src/lib/format.ts:121` | Confirmed |
| 22 | `rust-port.md:174,552,594`: `make rust-image`, `make rust-bin` | no such targets | Record: historical, kept |

`docstool drift` leads dismissed: the `BITGAUGE_*__*` variables it reports unread are derived from
keys that exist (`src/config/decode.rs:106-179`); `BITGAUGE_PORT`, `BITGAUGE_SERVICE_HOST` and
`BITGAUGE_SERVER__LISTN` are the page's own examples of ignored and rejected variables; the paths in
`rust-port.md`'s Reuse Ledger and maps name files the port removed, on purpose. Pre-existing broken
citations: `web/src/components/test/SaveBar.vue:36` and `tiles.ts:80` cite headings that the design
export's `save-bar.md` and `tiles.md` do not have (the export is never edited here).

## Plan 2

[`plan-2.toml`](plan-2.toml) archives `docs/engineering/README.md`, merged into
`docs/internal/README.md` by plan 1, to `docs/internal/history/engineering-README.md`. Decision d6
said delete; `plan validate` refused, because the merge reworded three rows and left out the intro,
so the file is not an exact duplicate, and the owner chose to archive it instead.

## Edits Beyond the Plan

Made by hand after apply, under decisions d1 and d3, and covered by the reviewed mappings:

- directory mentions the inventory does not record as citations: `docs/engineering/qa/` and
  `docs/engineering/harness-runs/` in the qa-round and accuracy-harness skills, `testing.md` and two
  testenv comments; the docs layout line in AGENTS.md; four link labels that still spelled an old
  path;
- comment paragraphs in workflows, tomls, the Dockerfile, scripts and Rust rewrapped where the
  longer paths pushed a line past 100 columns. Workflow `echo` and `message=` strings stay on one
  line.

## Verification

- `docstool check`: 0 findings.
- `docstool plan verify --urls docs/internal/restructure/urls.json` against plan 1's baseline, which
  covers both plans: 7,969 baseline blocks, none unaccounted (49 excused by reviewed mappings), 188
  GitHub paths compared. One finding remains, accepted by the owner: `order-changed` for the
  engineering index's table rows, which moved into the internal index's table on purpose (mapping
  m89). A mapping cannot excuse an order finding.
- URL preservation partially verified: the repository had no site, so the baseline is
  source-derived; there were no site URLs to preserve.
- Every commit hook on the changed files: lychee, markdownlint, actionlint, yamllint, meta-tests,
  cargo fmt, clippy, doc, test and deny, eslint, vue-tsc.

## Toolkit Findings

- docstool 0.3.0 keeps only the last `[[split]]` per source file (`split_sources` is a dict keyed by
  source) and `plan validate` does not refuse the others; a plan with four splits of `rust-port.md`
  dry-ran with only one. This plan uses one split per file.
- `plan verify --plan plan-2.toml` reads the shared `mappings.toml` against plan 2's baseline and
  reports every plan 1 receipt invalid, so plan 2 was verified against plan 1's baseline instead.
- `[[freeze]]` did not stop link rewrites in `browser-upload-limits.md`; its path, which is what the
  SPA cites, does not change.

## Not Verifiable From the Code

- Browser, proxy and other tools' behavior the spec states (Safari, Firefox and Chromium timing,
  Traefik, Caddy and nginx defaults, OpenSpeedTest, LibreSpeed and networkQuality factors).
- Measurements: accuracy tolerances outcomes, Raspberry Pi figures, idle footprint, timings in the
  worked examples.
- Signing, SBOM, provenance and tag-movement behavior of `release.yaml` was only sampled.
- The audits sampled several sections (each audit lists its coverage); `measurement.md` §7.5-§7.8,
  the `ui/` per-state visuals and `testing.md` §1-§3 were not checked line by line. The internal
  pages (release runbook, QA rounds, research) were not audited; they move unchanged.
- Nothing was built or run beyond the commit hooks; the site does not exist until stage 2.
