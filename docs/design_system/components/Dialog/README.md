Modal for confirm (Clear all), compare, share and import results.

```jsx
<Dialog tone="danger" icon="trash" title="Clear all history?" scope="Export first to keep a copy."
  footer={<><Button variant="ghost">Cancel</Button><Button variant="danger-solid">Clear 47 results</Button></>}>
  This removes <b>47</b> results from this browser. It can't be undone.
</Dialog>
```

Confirmation dialogs never write their words in a screen: build their props with the functions in `components/src/Dialogs.jsx` and spread them.

```jsx
<Dialog {...clearHistoryDialog({ count: 48, desktop, onConfirm: clearAll })} onClose={close} align={mobile ? 'top' : 'center'} footerStack={mobile} />
<Dialog {...resetSettingsDialog({ changed: ['Preset', 'Theme'], onCancel: close, onConfirm: reset })} onClose={close} />
<Dialog {...keepDurationsDialog({ custom: { dl: [12, 25], ul: [15, 25] }, preset: { name: 'Extended', dl: [20, 40], ul: [20, 40] }, onCancel, onUsePreset, onKeep })} onClose={onCancel} />
```

- Each builder takes the facts its text names (counts, setting names, durations) and the handlers its buttons call; none has sample defaults.
- A new confirmation gets a builder here first; destructive ones name the count and say it can't be undone.
