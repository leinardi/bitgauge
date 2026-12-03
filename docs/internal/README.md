# Internal Documentation

Documentation kept in the repository for maintainers and agents but not published on the
documentation site. "Internal" is not "private": the
repository is public, so secrets and personal data never belong here. Published pages never link
here with a relative link, which the site could not resolve; when they need a page here, they link
its GitHub URL (`https://github.com/leinardi/bitgauge/blob/main/docs/internal/...`). Pages here may
link to published ones.

The product and technical contract is the spec in [`features/`](../features/README.md). Technical
decisions are **locked** in
[`features/technical-stack/decisions.md`](../features/technical-stack/decisions.md); that file wins
over any summary elsewhere. Nothing here constrains the product: these are working notes, runbooks
and records.

| Document | What it is for |
| --- | --- |
| [`release.md`](release.md) | How releases are made: the lean release model, recovery, the scan gate, the one-time repository setup |
| [`design-export.md`](design-export.md) | Where the visual contract comes from: the two design artifacts, the pinned snapshot, the provenance rule and how the design is synced |
| [`accuracy-harness.md`](accuracy-harness.md) | The runbook for the manual floor and ceiling tiers of the accuracy harness: host setup, how to run each profile and the manual device runs, how to read a run, and where results are recorded |
| [`demo-parity.md`](demo-parity.md) | The demo parity harness: comparing the design kit's prototype with the Vue demo in every state, reading a run, the ratcheted baseline, where a difference belongs (the demo, the Vue app, the spec, or a note for the design artifacts); the working loop is the `demo-parity` skill |
| [`notes/design-system-upstream.md`](notes/design-system-upstream.md) | The notes for changes the design needs, worked off by editing the design artifacts (`design-sync` skill), since the snapshot is never edited here |
| [`history/going-public.md`](history/going-public.md) | Archived: the checklist for the day the repository stopped being private: revising the release model, required checks and rulesets, the scheduled scan's schedule, fork pull requests and the `dhi.io` images, and the license check |
| [`qa/harness-runs/`](qa/harness-runs/README.md) | One file per release, `<version>.md`, holding that release's floor and ceiling results (the harness's `report.md` from `dist/harness/`, committed by the maintainer), the real Safari and iOS checks, and the environmental notes, as required before tagging ([testing.md §5.1](../features/technical-stack/testing.md#51-implementation), [accuracy-harness.md §5](accuracy-harness.md#5-record-the-results)); the first is `0.1.0.md` |
| [`health-audit.md`](health-audit.md) | Optional, before a release: the dependency scan and its triage, the review prompts, the metrics that only mean something compared with the previous run, and the refresh of the harness image digests |
| [`qa/`](qa/2026-10-23-first-round.md) | One file per exploratory QA round, `<date>-<name>.md`: its setup, the findings with their IDs and status, the decisions it needed and the suggested split into fix plans; the method is the `qa-round` skill in `.agents/skills/`; the first is [`2026-10-23-first-round.md`](qa/2026-10-23-first-round.md) |
| [`history/rust-port.md`](history/rust-port.md) | The record of the port from Go to Rust; the current Rust design is [`rust.md`](../features/technical-stack/rust.md) |
| [`research/`](research/README.md) | How other speed tests work and which ideas BitGauge takes: background, ideas only. Where it disagrees with `features/`, `features/` wins |
| [`restructure/`](restructure/report.md) | The record of the 2026-12 documentation restructure: plan, report, mappings and review receipts |

Each archived file opens with a status line saying what it was, when, and what supersedes it.

## Planned Notes

| Document | What it will be for |
| --- | --- |
| `health-audits/<version>.md` | One file per milestone, holding that milestone's audit in the shape [health-audit.md](health-audit.md#where-the-audit-is-written-down) prescribes |

## Reading Order

1. [`features/product.md`](../features/product.md): what BitGauge is, and is not.
2. [`features/principles.md`](../features/principles.md): guiding principles, including the core
   invariant: the server never stores a result and never calls out.
3. [`features/glossary.md`](../features/glossary.md): the terms every other page uses.
4. [`features/measurement.md`](../features/measurement.md): how every number is produced.
5. [`features/architecture.md`](../features/architecture.md): the single binary, the Worker engine
   and the data flow.
6. [`features/technical-stack/decisions.md`](../features/technical-stack/decisions.md): locked
   technical decisions.
7. [Design Export](design-export.md): where the visual language comes from, when touching UI.
