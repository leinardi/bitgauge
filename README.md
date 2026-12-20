<h1 align="center">
  <img alt="BitGauge logo" src="docs/assets/favicon.svg" width="96">
  <br>BitGauge
</h1>

<p align="center"><strong>Self-hosted, browser-based network speed test for LAN, homelab and VPN
links.</strong></p>

<p align="center">
  <a href="https://github.com/leinardi/bitgauge/actions/workflows/ci.yaml"><img alt="CI"
  src="https://img.shields.io/github/actions/workflow/status/leinardi/bitgauge/ci.yaml?branch=main&style=flat-square"></a>
  <a href="https://github.com/leinardi/bitgauge/releases/latest"><img alt="Release"
  src="https://img.shields.io/github/v/release/leinardi/bitgauge?style=flat-square"></a>
  <a href="https://github.com/leinardi/bitgauge/actions/workflows/docs.yaml"><img alt="Docs"
  src="https://img.shields.io/github/actions/workflow/status/leinardi/bitgauge/docs.yaml?branch=main&label=docs&style=flat-square"></a>
  <a href="LICENSE"><img alt="License"
  src="https://img.shields.io/github/license/leinardi/bitgauge?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://leinardi.github.io/bitgauge/">Documentation</a> ·
  <a href="#-installation">Install</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

BitGauge measures the link between a browser and a server you run yourself: a NAS on the LAN, a
homelab box behind Wi-Fi, or your home server reached over a VPN from a phone. It gives honest
numbers across the whole range those links span, from well under 1 Mbit/s on mobile over VPN to
multi-Gbit LAN. It ships as one stateless Rust binary with an embedded web app, and **the server
never stores a result and never calls out.**

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/screenshots/result-dark.png">
    <img alt="A finished test: 598 Mbit/s down and 425 Mbit/s up on a LAN, with the throughput
    chart, the metric cards and the bufferbloat grade"
    src="docs/assets/screenshots/result-light.png" width="800">
  </picture>
</p>

## ✨ Features

- **Honest numbers:** a steady-window headline after a measured warm-up, the peak reported
  separately, no hidden overhead factor, and every number with its confidence and notices.
- **Slow links to multi-Gbit:** requests sized to about one second at the observed rate, streams
  added only while they gain throughput, and upload timed by the server on a 100 ms grid.
- **Works with existing clients:** optional layers, each off by default, serve the OpenSpeedTest
  web UI, LibreSpeed clients and Apple's `networkQuality`.
- **Stores nothing, calls nobody:** one stateless static binary in a read-only, non-root image.
  Results and history stay in your browser; the server never calls out.
- **Speaks your language:** English, German, French, Spanish, Italian, Dutch, Brazilian
  Portuguese, Swedish, Polish, Czech, Russian, Ukrainian and Simplified Chinese, chosen from the
  browser or in Settings. Corrections to a translation are welcome.

## 📦 Installation

```sh
docker run -d -p 8080:8080 ghcr.io/leinardi/bitgauge:0
```

The image is for `linux/amd64` and `linux/arm64`, and the tag `0` follows the latest `0.x`
release. The [compose example](deployments/examples/compose-alone/compose.yaml) adds a read-only
root filesystem, dropped capabilities and a health check, and each
[release](https://github.com/leinardi/bitgauge/releases/latest) also attaches static binaries.
[Getting started][getting-started] covers both, and [Verifying releases][verifying-releases] how
to check an image or a binary before you run it.

## 🚀 Usage

Open `http://<host>:8080/` in a browser on the device you want to test, and press Start test. Every
setting is a key in a YAML file or a `BITGAUGE_` environment variable
([Configuration][configuration]). For TLS and HTTP/2, put BitGauge behind your reverse proxy:
[Deployment][deployment] has Traefik, Caddy, nginx and Tailscale setups and what each proxy must not
do.

## 📖 Documentation

The [documentation site](https://leinardi.github.io/bitgauge/) publishes everything below.

- [Getting started][getting-started]: run the container or the binary, then configure.
- [Feature specification][spec]: product, measurement, protocol, architecture.
- [Measurement methodology][measurement]: how every number is produced.
- [Compatibility layers][compatibility]: OpenSpeedTest, LibreSpeed and `networkQuality` clients.
- [Credits][credits]: the projects BitGauge learns from.
- [Contributing](CONTRIBUTING.md), the [issue tracker](https://github.com/leinardi/bitgauge/issues)
  and [how releases are cut](RELEASING.md).

## 🔒 Security

BitGauge is meant for networks whose users you trust; do not expose it to the public internet.
Report a vulnerability privately, as [SECURITY.md](SECURITY.md) describes.

## 📝 License

Licensed under [GPL-3.0-or-later](LICENSE).

[getting-started]: https://leinardi.github.io/bitgauge/getting-started/
[verifying-releases]: https://leinardi.github.io/bitgauge/verifying-releases/
[configuration]: https://leinardi.github.io/bitgauge/features/configuration/
[deployment]: https://leinardi.github.io/bitgauge/features/deployment-example/
[spec]: https://leinardi.github.io/bitgauge/features/
[measurement]: https://leinardi.github.io/bitgauge/features/measurement/
[compatibility]: https://leinardi.github.io/bitgauge/features/compatibility/
[credits]: https://leinardi.github.io/bitgauge/credits/
