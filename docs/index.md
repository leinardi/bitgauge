---
title: Home
template: home.html
hide: [navigation, toc]
home:
  tagline: Self-hosted, browser-based network speed test for LAN, homelab and VPN links.
  logo: assets/favicon.svg
  actions:
    - { text: Get started, link: getting-started/, primary: true }
    - { text: GitHub, link: https://github.com/leinardi/bitgauge }
---

<div class="rdt-showcase" markdown>

![A finished test: 598 Mbit/s down and 425 Mbit/s up on a LAN](assets/screenshots/result-light.png#only-light)
![A finished test: 598 Mbit/s down and 425 Mbit/s up on a LAN](assets/screenshots/result-dark.png#only-dark)

</div>

<div class="rdt-install" markdown>

```sh
docker run -d -p 8080:8080 ghcr.io/leinardi/bitgauge:0
```

</div>

## Features

<div class="grid cards" markdown>

- :lucide-gauge:{ .lg }

    **Honest numbers**

    A steady-window headline after a measured warm-up, the peak reported separately, no hidden
    overhead factor, and every number with its confidence and notices.

- :lucide-arrow-up-down:{ .lg }

    **Slow links to multi-Gbit**

    Requests sized to about one second at the observed rate, streams added only while they gain
    throughput, and upload timed by the server on a 100 ms grid.

- :lucide-plug:{ .lg }

    **Works with existing clients**

    Optional layers, each off by default, serve the OpenSpeedTest web UI, LibreSpeed clients and
    Apple's `networkQuality`.

- :lucide-shield-check:{ .lg }

    **Stores nothing, calls nobody**

    One stateless static binary in a read-only, non-root image. Results and history stay in your
    browser; the server never calls out.

</div>

## Screenshots

The screenshots come from the web app's demo build, on a simulated link. Open one to see the whole
page.

<div class="grid screenshots" markdown>

[![Download in progress, with the throughput and the latency under load](assets/screenshots/download-light.png#only-light)](assets/screenshots/download-light.png)
[![Download in progress, with the throughput and the latency under load](assets/screenshots/download-dark.png#only-dark)](assets/screenshots/download-dark.png)

[![The Result detail: bufferbloat grade, responsiveness and the share image](assets/screenshots/detail-light.png#only-light)](assets/screenshots/detail-light.png)
[![The Result detail: bufferbloat grade, responsiveness and the share image](assets/screenshots/detail-dark.png#only-dark)](assets/screenshots/detail-dark.png)

[![History, kept in the browser, with trends and filters](assets/screenshots/history-light.png#only-light)](assets/screenshots/history-light.png)
[![History, kept in the browser, with trends and filters](assets/screenshots/history-dark.png#only-dark)](assets/screenshots/history-dark.png)

</div>
