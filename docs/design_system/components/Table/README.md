Data table for History results, Compare and the Result-detail chart tables; numeric columns are right-aligned mono, and it is the only place `.tbl` markup is written.

```jsx
<Table columns={[{ key: 'when', label: 'When' }, { key: 'down', label: 'Download', num: true }]} rows={rows} onRowClick={open} />

// Sortable headers, selection, custom cells (History)
<Table rows={rows} selected={[0]} onRowClick={open} onSort={c => sortBy(c.key)} columns={[
  { key: 'sel', head: null, render: r => <Checkbox checked={r.sel} label={'Select ' + r.label} /> },
  { key: 'date', label: 'Date', sort: 'descending' },
  { key: 'down', label: 'Download', sort: 'none', num: true },
  { key: 'grade', label: 'Grade', sort: 'none', render: r => <GradeLetter grade={r.grade} /> },
]} />

// Row headers in groups (Compare)
<Table fixed groups={[{ label: 'Throughput', rows }]} columns={[{ key: 'k', head: 'Metric', rowHeader: true }, { key: 'a', label: 'A', num: true }]} />
```

- The consumer provides the data and the cell content; the table owns the markup, the header row and the striping, borders and selected tint.
- Use `label` when no visible heading names the table (a chart's data table).
- `flip` turns rows into a card list below `--breakpoint-tablet` (768 px); each cell shows its column `label` there.
- Don't write `<table className="tbl">` in a screen; add what's missing to Table instead.
