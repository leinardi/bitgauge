The share image: 1200 × 630, always dark, laid out on a 480 × 252 box and scaled — fluid in the share panel, exact with `size="full"`; `LastResult` is the idle Test screen's last-test link.

```jsx
<SharePreview head="Home Wi-Fi" grade="B" idle="3.1 ms" jitter="0.8 ms"
  blocks={[{ dir: 'download', value: '612', unit: 'Mbit/s' }, { dir: 'upload', value: '438', unit: 'Mbit/s' }]}
  loaded={{ increase: '+39 ms', dir: 'upload' }} where="Basement NAS" when="Oct 8, 2026, 2:02 PM" />
<LastResult when="2 h ago" values="↓ 612 · ↑ 438 Mbit/s · 3.1 ms" label="Home Wi-Fi" href="#/result" />
```

- The consumer passes formatted values; the component never shows the client IP, note, browser or server URL.
- A direction status other than measured, or a confidence other than normal, becomes a qualifier under its number.
- `ShareFormat.summary(props)` builds the copied text from the same props as the image.
- Contract: docs/components/share-panel.md ("Share image layout").
