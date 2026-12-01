Result-detail chart card for one phase: stored series with null gaps, warm-up as a hatched excluded interval, event chips, latency under load dashed on its own axis, and a Chart / Table toggle.

```jsx
<PhaseChart title="Download" icon="arrow-down" color="var(--series-download)" meta="10.0 s · 6 streams"
  summary="612 Mbit/s steady, warm-up 0–2.4 s excluded" pts={pts} lat={lat} xMax={10} width={760}
  warmup={{ t1: 2.4, label: 'Warm-up' }} view={view} onViewChange={setView}>
  <Table columns={cols} rows={rows} />
</PhaseChart>
```

- The consumer provides the data (`pts` as `[t, value | null]`; nulls are gaps, never interpolated), the measured `width`, and the table view as `children` (the chart's text alternative).
- `summary` is required: the plot is labelled "<title> chart: <summary>". Write the data, not the title.
- Marks (`marks`) are event chips (cancelled, cap, extended, lost) with their own line colour.
- Contract: docs/components/charts.md.
