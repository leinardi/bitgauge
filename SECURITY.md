# Security Policy

## Threat Model

BitGauge is a speed test for LAN, homelab and VPN links. It runs behind a reverse proxy that
terminates TLS, on a network whose users the operator trusts to use bandwidth. It has no accounts,
no credentials and no stored data: **the server never stores a result and never calls out.** An
attacker who can reach it can make it move data at line rate, which is its purpose; per-client
limits bound that, but do not prevent it.

**Do not expose BitGauge to the public internet.** The full threat model is in
[docs/features/security.md](docs/features/security.md).

## Supported Versions

| Version | Supported |
| --- | --- |
| the latest release | yes |
| any older release | no |

Only the latest release receives security fixes; older releases are not patched. A published
version never changes: a fix, base-image fixes included, ships as a new release
([docs/internal/release.md](docs/internal/release.md#tags)).

## Reporting a Vulnerability

**Please do not open a public GitHub issue for security vulnerabilities.**

Report it privately through GitHub's
[private vulnerability reporting](https://github.com/leinardi/bitgauge/security/advisories/new),
not in a public issue, a pull request or a discussion. Include the version or image digest, how it
is deployed (proxy, base path, enabled compatibility layers), and the steps or input that trigger
the problem.

Expected response time: acknowledgment within 7 days, and a fix or mitigation plan within 30 days
for confirmed issues. The fix is credited in the advisory unless you prefer otherwise.

## Scope

In scope: the BitGauge binary and the web app it serves, the native API and the compatibility
layers, the container image published to GHCR (`ghcr.io/leinardi/bitgauge`), the release binaries,
and the workflows that build and publish them. Examples: a way to make the server store or send
data, an outbound connection, client-IP spoofing through forwarding headers from an untrusted peer,
a bypass of the per-client limits, a CSP bypass in the web app, or a leak of one client's data to
another.

## Out of Scope

- **Public-internet hardening:** no DDoS protection, global bandwidth budget or bot detection.
- **Denial of service from LAN or VPN peers:** a peer can saturate the link; per-address limits
  bound a single address only.
- **Missing authentication:** BitGauge has none by design; put forward-auth at the proxy if needed.
- **DNS rebinding against a port exposed directly over plain HTTP:** the mitigation is a
  `Host`-routing reverse proxy in front of BitGauge.
- **Results read by someone with access to the browser profile.**
- **Vulnerabilities in the reverse proxy, the browser or the base images**, which are reported
  upstream. A base-image vulnerability in the latest release is still worth reporting if no newer
  release has fixed it.
- **Numbers reported by third-party clients** through the compatibility layers, which follow those
  clients' own methodologies.

## Verifying a Release

Release images are signed with cosign and carry an SBOM and provenance; release binaries come with
a checksum file and a build provenance attestation. The commands to verify both before you trust
them are in [Verifying releases](docs/verifying-releases.md). How releases are built and signed:
[docs/internal/release.md](docs/internal/release.md).

<!-- Throwaway change for a CI check. -->
