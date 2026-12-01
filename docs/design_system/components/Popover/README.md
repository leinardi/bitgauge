Floating panel under its trigger, for History's Export menu and date-range picker; `OptionRows` gives it single-choice rows.

```jsx
<Popover role="dialog" label="Date range" open={open} onClose={() => setOpen(false)}
  trigger={<Button size="sm" icon="calendar" iconAfter="chevron-down" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)}>Last 30 days</Button>}>
  <OptionRows label="Date range" selected="30d" onSelect={setRange}
    options={[{ value: '7d', label: 'Last 7 days', meta: '12' }, { value: '30d', label: 'Last 30 days', meta: '48' }]} />
</Popover>
```

- The consumer provides the trigger, and the trigger carries `aria-haspopup` ("menu" | "dialog") and `aria-expanded`; the panel takes `role` and `label`.
- Escape and a click outside call `onClose`; the consumer owns `open`.
- Non-modal by default (date range: the page stays readable, Tab can leave). Set `modal` for `role="menu"` (History's Export): the page goes inert (live regions keep announcing), focus moves in, is trapped, and returns to the trigger on close.
- `width` defaults to 300 px, `align` to "end". Looks come from `.pop` in the actions stylesheet; don't restyle it.
- Parts: `PopoverSeparator` between sections, `PopoverFooter` for the Cancel / Apply row of a dialog popover (History date range).
