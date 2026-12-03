# Verifying Releases

Every release publishes a signed container image and two static binaries. This page says what a
release contains, how versions and image tags behave, and how to check that what you run is what
the release workflow built.

## What a Release Contains

- **Binaries:** `bitgauge-linux-amd64` and `bitgauge-linux-arm64`, static musl builds with the web
  app embedded, and `checksums.txt` covering both, attached to the [GitHub
  release](https://github.com/leinardi/bitgauge/releases). Each binary has a build provenance
  attestation made by the release workflow.
- **Image:** `ghcr.io/leinardi/bitgauge:X.Y.Z`, multi-arch (`linux/amd64`, `linux/arm64`). Each
  platform's image binary is that platform's release binary, byte for byte. The image carries an
  SPDX SBOM and SLSA provenance for every platform and a keyless cosign signature made with the
  release workflow's own GitHub OIDC identity; no signing key exists.
- Before a version is tagged, CI has passed on its commit, and both platform images have passed a
  smoke test and a Trivy scan with no fixable `HIGH` or `CRITICAL` vulnerability outside the
  accepted list,
  [`.trivyignore.yaml`](https://github.com/leinardi/bitgauge/blob/main/.trivyignore.yaml).

## Versions

Versions follow semantic versioning and are derived from the commit messages since the last
release: a feature is a minor release, a fix a patch, a breaking change a major. Git tags are
`vX.Y.Z`; a pushed tag is never moved, deleted or reused, and every new version is higher than all
earlier ones.

## Image Tags

| Image tag | Points to | Moves on |
| --- | --- | --- |
| `ghcr.io/leinardi/bitgauge:X.Y.Z` | that release | never |
| `ghcr.io/leinardi/bitgauge:X` | the latest release of major `X` | every release of major `X` |
| `ghcr.io/leinardi/bitgauge:latest` | the latest release | every release |

Image tags have no `v` prefix, and only GHCR is published. Pinning `X.Y.Z` or a digest gives a
fixed image. A base-image fix arrives as a new version, so following `X` or `latest`, or upgrading,
is the way to receive it. Only the latest release receives security fixes
([security policy](https://github.com/leinardi/bitgauge/blob/main/SECURITY.md)).

## Verify the Image

The release workflow runs only on `main`, so the signing identity is always the one below. Verify
an image by digest with cosign v3; with cosign v2.6 or later, add `--new-bundle-format` to the
`cosign verify` command:

```bash
IMAGE=ghcr.io/leinardi/bitgauge
DIGEST=sha256:...   # from: docker buildx imagetools inspect ghcr.io/leinardi/bitgauge:<version>

cosign verify "$IMAGE@$DIGEST" \
  --certificate-identity https://github.com/leinardi/bitgauge/.github/workflows/release.yaml@refs/heads/main \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Inspect the SBOM and the provenance attached to the image index:

```bash
docker buildx imagetools inspect "$IMAGE@$DIGEST" --format '{{ json .SBOM }}'
docker buildx imagetools inspect "$IMAGE@$DIGEST" --format '{{ json .Provenance }}'
```

## Verify a Binary

Check a downloaded binary against the release's checksum file, then its build provenance
attestation, which ties it to this repository and the release workflow:

```bash
sha256sum --check --ignore-missing checksums.txt
gh attestation verify bitgauge-linux-amd64 --repo leinardi/bitgauge \
  --signer-workflow leinardi/bitgauge/.github/workflows/release.yaml
```
