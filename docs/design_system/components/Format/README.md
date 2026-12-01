Number formatting for every rate, latency, duration and byte count: 3 significant digits, unit steps at ×1000, bytes mode ÷ 8.

```js
Format.rate(94.1e6)            // { n: "94.1", u: "Mbit/s" }
Format.rate(94.1e6, 'bytes')   // { n: "11.8", u: "MB/s" }
Format.rateStr(612e6)          // "612 Mbit/s"
Format.ms(3.14)                // "3.1"  · Format.ms(0.04) → "< 1" below the timer resolution
Format.bytes(1.23e9)           // "1.23 GB"
```

- It is the only implementation; screens and `Chart` call it. Never format a number by hand.
- The unit always comes back separately: render it as its own smaller span (`ds-unit`) after the number (`ds-num`).
- Latency: one decimal under 10 ms, whole ms from 10 ms, `< 1` below the timer resolution (`res`, default 0.1 ms).
- Durations are written `24.6 s`, `1 m 12 s`, `42:18` (Continuous); tokens.md "Number formatting" has the full rules.
