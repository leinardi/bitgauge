Dot + UPPERCASE condensed status pill for connection and run state ("Connected", "Live", "Partial").

```jsx
<StatusPill tone="ok">Connected</StatusPill>
<StatusPill tone="offline">Unreachable</StatusPill>
```

- Tones: ok, warn, danger, info, neutral, offline. The label always carries the meaning, not the colour.
- `icon` puts a glyph where the dot goes: context tags such as History's "VPN" (`<StatusPill size="sm" icon="shield">VPN</StatusPill>`).
- In table cells and on phone cards use `size="sm"`; `dot={false}` for a state that needs no marker ("Complete").
