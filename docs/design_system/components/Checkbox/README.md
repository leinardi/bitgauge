Checkbox and card radio for Settings.

```jsx
<Checkbox checked icon="arrow-down" iconColor="var(--series-download)">Download</Checkbox>
<div role="radiogroup" aria-label="Preset"><ChoiceCard selected icon="gauge" title="Standard" badge={<StatusPill size="sm" dot={false}>Default</StatusPill>}>Auto streams · 10–20 s down</ChoiceCard></div>
```
- Row selection (History table and cards): a bare box with `label` as its name — `<Checkbox checked={sel} label="Select Home Wi-Fi, 12 Oct" />`; on phone cards add `touch` for a 44 px target.
- Use it for every on/off choice with a label too ("Include label" under the share image), never a native `<input type="checkbox">`.
