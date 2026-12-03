# Getting Started

BitGauge is one stateless server that serves the speed test to your browser. You run it next to the
devices you want to test from: on a NAS, a homelab box or a server you reach over a VPN.

## Run the Container

The image is `ghcr.io/leinardi/bitgauge`, for `linux/amd64` and `linux/arm64`. Save this as
`compose.yaml`; it is the repository's
[`deployments/examples/compose-alone/compose.yaml`](https://github.com/leinardi/bitgauge/blob/main/deployments/examples/compose-alone/compose.yaml):

```yaml
services:
  bitgauge:
    image: ghcr.io/leinardi/bitgauge:0
    ports:
      - "8080:8080"
    read_only: true # BitGauge writes nothing
    user: "65532:65532" # already the image default; stated for clarity
    cap_drop: [ALL]
    security_opt:
      - no-new-privileges:true
    environment:
      BITGAUGE_SERVER__DISPLAY_NAME: home
      # Uncomment to serve /metrics.
      # With no proxy to restrict it, anyone who reaches port 8080 can read /metrics.
      # BITGAUGE_METRICS__ENABLED: "true"
    # Optional: full configuration as a read-only file
    # volumes:
    #   - ./bitgauge.yaml:/etc/bitgauge/config.yaml:ro
    healthcheck:
      test: ["CMD", "/bitgauge", "healthcheck"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 5s
    restart: unless-stopped
```

Start it and open `http://<host>:8080/` in a browser on the device you want to test:

```bash
docker compose up -d
```

The tag `0` follows the latest `0.x` release; pin `X.Y.Z` or a digest for a fixed image
([Verifying releases](verifying-releases.md#image-tags)).

This setup serves plain HTTP on the LAN. The browser test works; Apple's `networkQuality` needs
HTTP/2 over TLS 1.3, which a reverse proxy provides.

## Run the Binary

Each release also attaches static binaries, `bitgauge-linux-amd64` and `bitgauge-linux-arm64`, with
the web app embedded. They need no libc and no Node:

```bash
chmod +x bitgauge-linux-amd64             # a downloaded file is not executable yet
./bitgauge-linux-amd64                    # serve, the default command
./bitgauge-linux-amd64 --config my.yaml   # with a configuration file
./bitgauge-linux-amd64 healthcheck        # ask the running server whether it answers
```

Without `--config` the server reads `/etc/bitgauge/config.yaml` when it exists. An invalid
configuration is refused at startup with exit status 2.

## Configure

Every setting is a key in the YAML file or a `BITGAUGE_` environment variable, with `__` between the
levels: `server.display_name` is `BITGAUGE_SERVER__DISPLAY_NAME`. The keys, defaults and ranges are
in [Configuration](features/configuration.md).

## Next Steps

- Put BitGauge behind your reverse proxy for TLS and HTTP/2:
  [Deployment](features/deployment-example.md) has Traefik, Caddy and nginx setups and what each
  proxy must not do.
- Let existing clients test against it: [Compatibility](features/compatibility.md) covers the
  OpenSpeedTest, LibreSpeed and `networkQuality` layers, each off by default.
- Keep it off the public internet: [Security](features/security.md) explains why.
- Read what each number means: [Measurement](features/measurement.md).
