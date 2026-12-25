# Rust Implementation

How the Rust server is put together: which crates it uses in place of the Go libraries it was
ported from, the lint boundary, the server design, the only differences from the Go binary that are
allowed, and what is reused from the sibling projects and rust-common. The record of the port
itself, with its decisions, findings and API and test maps, is
[`internal/history/rust-port.md`](https://github.com/leinardi/bitgauge/blob/main/docs/internal/history/rust-port.md).

The spec in [`features/`](../README.md) stays the behavior contract. Where this page and the spec
disagree, the spec wins, and [`decisions.md`](decisions.md) wins on technical choices.

## Crate Choices

| Go | Rust | Note |
| --- | --- | --- |
| net/http server, chi | axum 0.8 (`default-features = false`, no `ws`), hyper 1 http1 server, hyper-util (`tokio` only; no `server-graceful`), tower | service-kit's HTTP/1 server ([Connection Driver](#connection-driver)) |
| coder/websocket | tokio-tungstenite on `hyper::upgrade::on` | Handshake checked by hand, as in Go |
| log/slog | tracing + tracing-subscriber (`fmt`, `json`), built by rust-common's `tracing-setup` | tracing's default text and JSON, UTC timestamps; target and JSON span fields off |
| client_golang | prometheus-client | OpenMetrics text only; no `go_*` or `process_*` |
| koanf + yaml.v3 + mapstructure | rust-common's config-layer (serde-saphyr, spanned raw tree, environment overlay and scalar typing), with BitGauge's schema walker collecting every problem | serde derive stops at the first error, which the spec forbids |
| `time.ParseDuration` | `jiff::fmt::friendly::SpanParser` to `SignedDuration` |  |
| `net/url.Parse`, `unicode.IsPrint`, `time.Duration.String`, `%v` floats, `strconv.Quote` | `src/config/url.rs` ports `url.Parse` (it decides which values are decode problems); config-layer's `text` helpers keep the plain Rust formatting: `{:?}` quoting, `f64` `Display`, jiff's friendly duration, `char::is_control` | Problem lines read differently from the Go binary's (see [Shared Crates](#shared-crates)) |
| `flag` | clap 4 derive behind an argument pre-scan |  |
| `embed.FS` | include_dir | `web/dist/.gitkeep` keeps a clean checkout compiling |
| crypto/rand | getrandom |  |
| errors | thiserror, one enum per module |  |
| goroutines, `context` | tokio (hand-built multi-thread runtime), tokio-util `CancellationToken` and `TaskTracker` |  |
| `-ldflags -X` | rust-common's `service-kit` `buildinfo!("BITGAUGE", …)`: `option_env!` on `BITGAUGE_VERSION`, `_COMMIT`, `_DATE`; defaults `dev` and `unknown`, an empty stamp unstamped |  |
| depguard, forbidigo | `deny.toml` `[bans]` and clippy disallowed lists, scoped per crate | [Lint Boundary](#lint-boundary) |

## Lint Boundary

The security bans apply to **shipped production code only**: the `bitgauge` package's library
and binary, without `#[cfg(test)]`. Test infrastructure has its own rules.

- **Root `clippy.toml`**, which applies to the `bitgauge` package:
  - `disallowed-methods`: the `std::fs` writes (`write`, `File::create`, `OpenOptions::open`,
    `create_dir*`, `remove*`, `rename`); `std::net::TcpStream::connect*` and
    `tokio::net::TcpStream::connect`; `UdpSocket::bind`; `ToSocketAddrs::to_socket_addrs` and
    `tokio::net::lookup_host`; `SystemTime::now`, `std::time::Instant::now`,
    `jiff::Timestamp::now`, `jiff::ZonedDateTime::now`; `std::process::Command::new` and
    `tokio::process::Command::new`;
  - `disallowed-macros`: `print*`, `eprint*`, `dbg`;
  - `allow-unwrap-in-tests`, `allow-expect-in-tests`;
  - `tokio::time::Instant::now` stays allowed: it is the injected clock's source and follows the
    paused clock.
- **`meta/clippy.toml` and `testenv/clippy.toml`:** clippy reads the `clippy.toml` nearest to
  each crate's manifest. These carry only the test settings, with no I/O or clock bans, since
  those crates write reports, run Docker and dial test servers by design.
- **Allowed exemptions in the `bitgauge` package**, each an
  `#[expect(clippy::disallowed_methods, reason = "…")]` on one item:
  - `src/healthcheck.rs`: the single connect;
  - `src/test_support.rs`, which is `#[cfg(test)]`: `dial_loopback`, so unit tests can connect;
  - `tests/support/mod.rs`: `dial_loopback` for the integration tests;
  - the integration tests that run a child process: `bitgauge` and
    `unknown_environment_descendant_exits_two_in_either_order` in `tests/cli.rs`,
    `Server::start` in `tests/process_mode.rs` and `parent` in `tests/second_signal.rs`;
  - the `SystemClock` in `src/clock.rs`, only if a wall-clock read is ever needed. None is
    expected: the grid, the limiter and the deadlines use `tokio::time::Instant`, and tracing's
    timestamps are its own.
- **Pinned by a meta-test** (`meta/tests/test_support_boundary.rs`): `#[cfg(test)]` guards
  `src/test_support.rs`. Clippy fails an `expect` of `disallowed_methods`, `disallowed_macros` or
  `disallowed_types` that matches nothing; that every exemption sits in exactly the files and items
  above is review's to check.
- **Dependency graph and features** (`deny-shipped.toml`, run by the `cargo-deny-shipped` hook and
  the rust job as make-common's `make rust-deny-shipped`, over the Makefile's
  `RUST_DENY_SHIPPED := Cargo.toml:deny-shipped.toml`): the graph is the `bitgauge`
  package alone, dev-dependencies excluded, all targets and features, so the musl release view is
  covered;
  - neither `testenv` nor `meta` appears, and neither do the rust-common crates the binary does not
    ship (clock, docker-client, repo-meta, testenv-core); `deny.toml` bans the HTTP clients,
    databases and RPC frameworks for the whole workspace;
  - these features are not enabled: hyper's `client` and `http2`; hyper-util's `client`,
    `client-legacy` and `http2`; tokio's `fs` and `process`; axum's `ws` and `http2`.
  - cargo-deny cannot require that `service-kit` and `tracing-setup` are present, or that testenv
    is not a dev-dependency, so those are review's to check.
- **Negative control:** a scratch crate carrying the root `clippy.toml` with `std::fs::write` in
  a plain module fails clippy.

## Server Design

### Connection Driver

service-kit's `http::serve` (rust-common, feature `http`), configured in `src/server/http.rs`. It
was extracted from this repository's accept loop and driver, and replaced them. `serve` takes the
bound listener, the router and a `ServerConfig`, and owns the accept loop (with its backoff), one
tracked task per connection, `TCP_NODELAY`, hyper's `graceful_shutdown` on `stop`, and the drain
and cut. Each request carries a `Lifecycle` and a `Peer` in its extensions. `src/server/http.rs`
adds the one thing BitGauge needs on top: a response carrying `Abort` fails the service, so hyper
closes the connection without a status line.

| Setting | Value |
| --- | --- |
| Head | hyper's `header_read_timeout`, 10 s: the head must be complete 10 s after the accept, after the previous response (an idle keep-alive connection, pipelined or not) |
| Body | none at connection level; the handler owns it |
| Write stall | 30 s: a write that makes no progress ends the connection (service-kit's `StallIo`, under hyper, so a body streamed after the handler returned and an upgraded socket are covered) |
| Upgraded | no connection deadline; the WebSocket idle timer owns it |
| Head size | `max_header_size` 16 KiB and `max_headers` 100: hyper answers 431 |
| Shutdown | `drain` 10 s after `stop`, then `cut`, then 1 s for the tracker (`CUT_WAIT`) |

Behaviour that changed with the move to service-kit, and was accepted:

- there is no separate 120 s keep-alive idle timeout: an idle connection closes after the 10 s
  head timeout, as hyper arms it;
- a closing connection no longer reads and discards for 500 ms before it closes.

### Shutdown and Signals

- **Signals:** SIGTERM and SIGINT are blocked before the runtime starts and taken with `sigwait`
  on a std thread, because tokio's signal socketpair would trip the strace policy. The first
  signal cancels `stop`; a second restores the default action and re-raises.
- **One `TaskTracker`** owns every connection task and every WebSocket task. The accept loop is
  the only spawner of connection tasks.
- **The WebSocket task is registered before the 101.** After the Origin, handshake and limiter
  checks the handler takes `hyper::upgrade::on(&mut req)`, moves it and the limiter guard into
  `tracker.spawn(...)`, and only then returns the 101, so the tracker is never empty between the
  HTTP task ending and the socket task starting. The socket task first awaits the upgrade,
  selecting only on it and `cut` (a `stop` then only marks shutdown as pending); once upgraded it
  closes with 1001 at once if `stop` was seen, and otherwise runs the echo loop on the socket, the
  idle timer, `stop` (1001) and `cut` (drop).
- **On `stop`,** under one deadline `grace_end = now + 10 s`: the listener is dropped; every
  connection task calls `graceful_shutdown()` and every socket task closes with 1001;
  `tracker.close()`; `timeout_at(grace_end, tracker.wait())`. If the grace runs out, `cut` is
  cancelled, the tracker is given 1 s more, `runtime.shutdown_timeout(1 s)` is the backstop, and
  the process exits 1 with "grace exceeded". Otherwise it logs "stopped" and exits 0.

### Implementation Identity

`bitgauge -help` exited 0 with usage under Go, and exits 2 with the pre-scan refusal under Rust.
Every Docker suite requires `BITGAUGE_TEST_IMPL=rust`, with no default (`go` is refused since the
cutover), and before any test checks
that `/bitgauge -help` matches the expected implementation, that the image's
`org.opencontainers.image.revision` label is the expected commit, and that the copied binary's
sha256 matches the image layer. A mismatch fails the run and never skips it. The crossed control
still checks the Go binary's recorded answers (`testenv/src/identity.rs`) are refused.

Before the cutover the Rust candidate image was built from `deployments/docker/Dockerfile.rust` by
`make rust-image` as `bitgauge:rust-candidate`, and no workflow published it. The `meta` crate
stated both artifacts through one constant, `Transition::Candidate`; the cutover made
`Dockerfile.rust` the shipped `Dockerfile` and the constant `Transition::Done`, which left the
meta-tests holding the shipped image alone, and deleted the Go meta-tests. The module itself was
removed after the loop.

## Intended Differences from Go

These are the only differences from the Go binary that are allowed; any other one is a defect.
Each row is written into its owning pages as a marked "Rust implementation (from the cutover)"
note.

| # | Difference | Owning pages |
| --- | --- | --- |
| 1 | **Logs:** tracing's text and JSON rendering and timestamps. Messages, fields and levels are kept; invalid log settings still print as text on stderr. | configuration.md §2.5; configuration-security.md §2, §6; backend.md §1 |
| 2 | **CLI:** `--config` only (dash-prefixed values allowed); single-dash long forms refused (exit 2); help on stdout. | backend.md §1, §6; configuration.md §1 |
| 3 | **Durations:** jiff's friendly syntax; Go-only forms (`1µs`, `.5s`) may differ, and `1 minute` is now accepted. | configuration.md §1 |
| 4 | **Config problem wording:** library-originated texts are Rust's; our own rule texts are kept. | configuration-security.md §1–§2 |
| 5 | **`/metrics`:** OpenMetrics only, so no `Vary: Accept`, sent with a `Content-Length` rather than chunked; no `go_*` or `process_*`; `bitgauge_build_info{version,commit}` without `goversion`. Family names, types, labels and buckets are kept. | backend.md §7; wire-protocol.md (metrics); api/openapi.yaml; testing.md §1 |
| 6 | **Malformed requests:** hyper's empty-body 400, 414 and 431; at most 100 headers; an exact 16 KiB header limit. An unsupported `Transfer-Encoding` or HTTP version is a 400 (Go: 501, 505); a malformed `Host` is not rejected before routing. | wire-protocol.md §7; backend.md §3, §5 |
| 7 | **Stall rule:** 30 s without progress on any write, for every response and upgraded socket. | backend.md §2.1, §5; testing.md §1; edge-cases.md |
| 8 | **Transfer bytes:** counted when handed to hyper, up to about 400 KB ahead of the socket. | backend.md §7 |
| 9 | **Allocation:** "no per-request data buffer" replaces "no allocation per request"; tests check that every frame is a slice of the shared buffer. | backend.md §2.1–§2.3; testing.md §1 |
| 10 | **Upload reads:** follow hyper's read buffer; the grid counts per frame. | backend.md §2.2 |
| 11 | **WebSocket JSON:** case-sensitive keys; a duplicate key, a top-level `null` or invalid UTF-8 closes with 1007; raw values are echoed byte for byte. | wire-protocol.md §6; backend.md §2.3; testing.md §1 |
| 12 | **SPA:** HEAD allowed on SPA routes; unknown extensions are `application/octet-stream`; multi-range gets 200. | compatibility.md §5; backend.md §4; wire-protocol.md |
| 13 | **Connection deadlines:** service-kit's server keeps a 10 s head (an idle keep-alive wait included) and a 30 s write stall; Go's separate 120 s idle and pipelined-head states are gone ([Connection Driver](#connection-driver)). | backend.md §5 |
| 14 | **Go runtime variables** have no effect. | build-packaging.md |

## Reuse Ledger

Reused MIT and Apache-2.0 files, both compatible with the GPL, carry BitGauge's GPL-3.0-or-later
header plus one provenance line: "Adapted from \<repo\>/\<path\> at \<commit\>, \<license\>,
Copyright (c) \<year\> Roberto Leinardi", with the source's own license and year. Not reused:
swarm-scheduler-exporter's slog, Prometheus and net/http-wire ports: their job is done by
rust-common's `tracing-setup`, by prometheus-client and by service-kit's `http`.

| Source | Commit | What | Adaptation |
| --- | --- | --- | --- |
| swarm-rootless-docker | `253a99b` | Idiomatic crate picks (tracing, thiserror) | Choices only, no files |
| swarm-scheduler-exporter | `722b8a3` | `Cargo.toml` | Members `.`, `meta`, `testenv`; GPL license; `unsafe_code` forbidden; the three boundary lints denied; no dependencies yet |
| swarm-scheduler-exporter | `722b8a3` | `rust-toolchain.toml`, `rustfmt.toml` | Unchanged settings |
| swarm-scheduler-exporter | `722b8a3` | `clippy.toml` | The production bans of the lint boundary; `allow-invalid` for crates not yet depended on |
| swarm-scheduler-exporter | `722b8a3` | `deny.toml` | BitGauge's bans (HTTP clients, stores, RPC); `[licenses.private] ignore`; MIT only so far |
| swarm-scheduler-exporter | `722b8a3` | `.mk/rust.mk` | `BITGAUGE_*` stamps from the Go build's variables; no `rust-run` yet |
| swarm-scheduler-exporter | `722b8a3` | `scripts/hooks/rustfmt-on-edit.sh` | Unchanged logic |
| swarm-scheduler-exporter | `722b8a3` | `meta/src/repo.rs` | `tracked_or_new` (tracked and untracked, not ignored) in place of `tracked`; now rust-common's `repo-meta` ([Shared Crates](#shared-crates)) |
| swarm-scheduler-exporter | `722b8a3` | `meta/tests/workspace_lints.rs` | Became `meta/tests/lint_inheritance.rs`, with the clippy configuration checks and the scratch-crate control |
| swarm-scheduler-exporter | `b670952` | `src/server/framing.rs`, `src/server/framing/tests.rs` | Request framing for the pipelined-head deadline; since removed with that deadline, when the server moved to service-kit's `http` ([Shared Crates](#shared-crates)) |
| swarm-scheduler-exporter | `b670952` | `src/server/timeouts.rs` | The connection deadlines and the write stall; since extracted into service-kit's `http` (its `StallIo`) and removed here ([Connection Driver](#connection-driver)) |
| swarm-device-access | `4cd31c4` | `meta/tests/unsafe_allowlist.rs` | The pattern only, for the former `meta/tests/lint_exemptions.rs` (since removed); no file copied |
| swarm-scheduler-exporter | `e57d989` | `deployments/docker/Dockerfile` (MIT, 2025) | Became `deployments/docker/Dockerfile.rust`: the shipped Dockerfile's `web` and runtime stages; the same zig, cargo-zigbuild and `rust-std` pins; the `BITGAUGE_*` stamps; the cargo home and `rust-src` remapped as `.mk/rust-release.mk` remaps them |
| swarm-device-access | `4cd31c4` | `.mk/rust-release.mk` (Apache-2.0) | The same pins and static build; binaries into `dist/rust/`, after `web-build`; `rust-image` for the candidate |
| swarm-scheduler-exporter | `88394aa` | `deployments/docker/Dockerfile`, `meta/tests/dockerfiles.rs` | The `dist`, `base`, `prebuilt` and `runtime` stages, the `web` stage kept first; the stage rules with BitGauge's `/bitgauge` binary and three dhi.io bases |
| swarm-scheduler-exporter | `88394aa` | `.mk/image.mk`, `scripts/image-test.sh` (MIT, 2026) | `image-build-prebuilt` from `rust-release-binaries`'s `dist/`; the full tier adds the testenv image suites; the tiers check `/api/v1/info`, the healthcheck subcommand and the embedded SPA |
| swarm-scheduler-exporter | `88394aa` | `.github/workflows/release.yaml` (MIT, 2026) | Bare `X.Y.Z` image tags, the Rust and Node toolchains, the SPA built once, `make audit-deps`, no integration gate, the token passed to each remote tag read of a private repository |
| swarm-scheduler-exporter | `f373927` | `.github/workflows/release.yaml`, `meta/tests/release.rs` (MIT, 2026) | The unprivileged `build` job and the rules that keep a build out of the jobs that can write; here it also builds the SPA and records the Node version |

Rows are added by the phase that copies a file.

### Shared release and image snippets

The release and image recipes in the reuse ledger now come from make-common v1.14.1's
`rust-release.mk` and `image.mk`, fetched through `MK_COMMON_FILES`. Repository-authoritative
toolchain pins, target mappings, checksum coverage and output directory remain in the Makefile
with `:=` assignments, preserving their immunity to inherited environment variables.
`RUST_RELEASE_PREREQS := web-build` builds the embedded SPA once. `PREBUILT_IMAGE` keeps its
single-image override through the shared per-image setting, and `IMAGE_TEST_FULL_EXTRA` runs
the existing image/netguard suites against that same image in the full tier.

Application image tests, the Docker runner, accuracy harness and other repository-specific
targets remain local. The shared `image.mk` (make-common v1.14.1) rejects image gates with an
empty `DOCKER_TARGETS` rather than passing without testing anything. The toolchain meta-tests
inspect the Makefile's pins and retain their negative controls. Shared snippets are never edited
locally; toolchain bumps update the Makefile's settings, not the fetched defaults.

### Shared Crates

Code the sibling ports also carry is a dependency on
[leinardi/rust-common](https://github.com/leinardi/rust-common) instead, a git dependency pinned
by release tag (`tag`, with `version` the tag's `<major>.<minor>`) in `[workspace.dependencies]`;
its files carry rust-common's headers, not this ledger's. `make rust-pin-bump TAG=vX.Y.Z` moves
the pin and the line below.

The current pin is `v5.0.0`. <!-- rust-pin-current -->

A crate whose types cross rust-common's API comes through rust-common's re-export, never a
declaration of BitGauge's own: tokio-util and tower-service as `service_kit::tokio_util` and
`service_kit::tower_service`, tracing-subscriber as `tracing_setup::tracing_subscriber`. Two copies
compile apart and fail at the boundary with E0277 or E0308; `meta/tests/rust_common_boundary.rs`
holds each to one package, and CI runs it before the build. prometheus-client stays BitGauge's
own declaration: service-kit's `process-metrics`, which would bring rust-common's copy, is off.

| Crate | Replaces | What BitGauge parameterises |
| --- | --- | --- |
| `config-layer` | `src/config/raw.rs`, `text.rs`, and generic YAML/environment/scalar/duration handling in `load.rs`, `decode.rs` and `types.rs` | Quoted scalar parsing with exact boolean text; the `BITGAUGE_` / `__` environment profile, comma lists with trimmed items and empty lists; friendly durations. Schema, label entries, error wrappers, validation, warnings, effective config and `report.rs` stay local. Environment adapters retain literal-dot nesting and input order for repeated unknown paths. From `v5.0.0` a mixed-case boolean (`tRuE`) and a decimal with a leading zero (`08`) are text in the file. |
| `service-kit` (feature `http`) | The `option_env!` reads in `src/buildinfo.rs`; the accept loop, connection driver, deadlines and shutdown sequence of `src/server/` (the former `conn.rs` and `timeouts.rs`, with `http-framing`) | `buildinfo!("BITGAUGE", …)` with `dev`, `unknown`, `unknown` and an empty stamp unstamped; for the server, 10 s head, 30 s write stall, 16 KiB and 100 headers, upgrades, and the `Abort` wrapper in `src/server/http.rs`; the runtime, signals and exit codes stay BitGauge's |
| `tracing-setup` | The subscriber build in `src/logger.rs`; the unit tests' capture writer | Target and JSON span fields off; the log settings, `LogError`, the stdout or stderr choice and the fallback stay in `src/logger.rs`; the unit tests log into `tracing_setup::testing::Capture` (dev feature `testing`) |
| `repo-meta` (meta only) | `meta/src/repo.rs` and the Dockerfile reader | This repository's parameters for each check: the lint members, the vacuous flags, the toolchain and release pins (`one_value` over the files that write each), the stage and syntax rules of the image. The clippy configuration checks, the test-support `cfg` rule, the test images and the web pins stay local |
| `testenv-core` (feature `sync`; testenv only) | `testenv/src/runner.rs`, `run_filter.rs`, `gitenv.rs`; the generic halves of `toolgate.rs`, `envid.rs` and `identity.rs` | The `bitgauge-test-` temp-dir prefix; the tool `Gate` (`BITGAUGE_REQUIRE_TOOLS`, eslint and fallow under `web/node_modules/.bin`, the closed `Tool` enum); `EnvIds` (4 bytes, the envid label, `bitgauge-test`); the identity `Answer`s for each build (`RUST_ANSWER`, `GO_ANSWER`), quoted with `Quoting::Debug`; the labels, owner helpers and sweep stay BitGauge's |

The release graph ships `config-layer`, `service-kit` and `tracing-setup` only
([Lint Boundary](#lint-boundary)).
Neither the binary nor the test environment uses rust-common's `go-compat` any more. The
configuration's problem lines and effective list are written in plain Rust formatting, in
config-layer's `text` module; the harness's quoting, integer parsing, JSON floats, timestamps, line
scanning, errno text and path cleaning are std's, serde_json's and jiff's
(`testenv/src/harness/gofmt.rs`). The harness's report JSON writes a whole float as `299000.0`,
where the Go harness wrote `299000`; its quoted values use Rust's `Debug` escapes; a path error
carries std's error text. What reads differently in the configuration's output, from the Go binary
and from earlier Rust builds:

- a quoted value is Rust's `{:?}` (`"a\u{7f}"`), not `strconv.Quote` (`"a\x7f"`);
- a float is `f64`'s `Display`, which never uses an exponent (`1e+21` is `1000000000000000000000`)
  and takes the shortest digits that round-trip, so `951606.00048828125` is `951606.0004882813`
  where Go's `%v` took the even `…4882812` (`problem_float_ties_round_away`);
- a duration is jiff's friendly form: `1m 30s`, `1s 500ms`, `2h`, `1µs 500ns`, where Go wrote `1m30s`,
  `1.5s`, `2h0m0s`, `1.5µs` (`duration_text_forms`);
- the display-name rule rejects control characters (`char::is_control`) where Go's `IsPrint` also
  rejected unassigned code points and non-ASCII spaces other than U+0020, so a label such as
  `"a\u{a0}b"` is now accepted.

Which values are decode problems is unchanged: `url.Parse` is still ported, and the parsers that
decide a problem's kind are untouched.
