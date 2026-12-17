# bitgauge — Core

Self-hosted browser speed test: one stateless Rust binary embedding a Vue SPA; the measurement engine
runs in the browser (Web Worker). Implemented, not yet released.

Everything an agent needs is in `AGENTS.md` at the repository root (layout, commands, validation,
commit types, project rules) and in the skills under `.agents/skills/`. The behavior contract is
`docs/features/`. Keep this memory short and point there rather than copying them.

Release and CI: `docs/internal/release.md` (lean release gated on CI's `ci-result`; the binaries
compiled in a read-only `build` job, the publishing `release` job builds none; the image's
`prebuilt` target from `make rust-release-dist`, tested by `make image-build-test`).
