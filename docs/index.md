---
title: Home
template: home.html
hide: [navigation, toc]
home:
  text: Speeds you can trust, on your own network
  tagline: Self-hosted, browser-based network speed test for LAN, homelab and VPN links.
  logo: assets/favicon.svg
  actions:
    - { text: Get started, link: getting-started/, primary: true }
    - { text: GitHub, link: https://github.com/leinardi/bitgauge }
---

<div class="rdt-showcase" markdown>

**Within 5 % of iperf3 in Chromium, Firefox and WebKit, from 500 kbit/s to 1 Gbit/s.**

| Link, download / upload | iperf3 | BitGauge |
| --- | --- | --- |
| 500 kbit/s, 300 ms ping | 475 / 475 kbit/s | 467 / 477 kbit/s |
| 10 Mbit/s | 9.45 / 9.40 Mbit/s | 9.52 / 9.43 Mbit/s |
| 100 Mbit/s, 50 ms ping | 96.0 / 96.0 Mbit/s | 95.6 / 95.6 Mbit/s |
| 1 Gbit/s | 956 / 956 Mbit/s | 956 / 956 Mbit/s |

Chromium on emulated links, v0.1.0.
[See the full results](https://github.com/leinardi/bitgauge/blob/main/docs/internal/qa/harness-runs/0.1.0.md)

</div>

<div class="rdt-install" markdown>

```sh
docker run -d -p 8080:8080 ghcr.io/leinardi/bitgauge:0
```

Open `http://<host>:8080/` in any device's browser and press Start test. There is no login, so keep
it on your LAN or VPN, off the public internet.

</div>

## See what the speed alone hides

A fast link can still stutter once it is busy. BitGauge measures latency while the link is loaded,
grades bufferbloat, and tells you whether the link is good for streaming, gaming and video calls.

<div class="rdt-gallery" markdown>

![A finished test: download and upload speed, the throughput chart and the bufferbloat
grade](assets/screenshots/result-light.png){ .only-light }
![A finished test: download and upload speed, the throughput chart and the bufferbloat
grade, dark theme](assets/screenshots/result-dark.png){ .only-dark }
Speed and latency in one chart, here on the demo's simulated link. Open the image to see the full
result.

</div>

## Made for slow VPN links and fast LANs

At 500 kbit/s, a 30 MiB request takes about eight minutes. BitGauge sizes its requests to your
link instead, aiming for about a second each.

|  | BitGauge | OpenSpeedTest |
| --- | --- | --- |
| Request size | Adapts to your link | Fixed at 30 MiB |
| Upload is timed | By the server, as data arrives | By the browser, as data leaves |
| Added to your result by default | Nothing | 4 % |

Keep the clients you already use: optional [compatibility layers](features/compatibility.md) let the
OpenSpeedTest web UI, LibreSpeed clients and Apple's `networkQuality` test against BitGauge.

## Your results stay with you

The server stores nothing and never calls out: no accounts, no telemetry, no ads. Your history is
kept only in your browser, and you can export it as JSON or CSV.
