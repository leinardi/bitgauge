A heading that opens and closes the section below it — Settings "Advanced" and Result detail's "Test parameters" on narrow layouts.

```jsx
<Disclosure icon="sliders" title="Advanced" summary="Warm-up, ping count, overhead compensation" expanded={open} controls="adv-body" onToggle={() => setOpen(!open)} />
{open ? <div id="adv-body">…</div> : null}
```

- The consumer owns `expanded` and renders the section; `controls` names its id so `aria-expanded`/`aria-controls` describe it.
- It is a heading (`h2` by default) containing one full-width button at least `--control-h-touch` tall; the chevron shows the state.
- Put it at the top of a `Card` with `padded={false}`; the section below separates itself with a hairline.
