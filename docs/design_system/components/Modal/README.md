Makes its element modal while `active`: the rest of the page is inert except its live regions, which keep announcing, focus moves inside and wraps, and on close focus returns to the invoking control.

```jsx
<Modal as="section" role="dialog" aria-modal="true" aria-label="Compare results" onOutside={close}>
  …full-screen compare…
</Modal>
```

- Use it for custom dialogs only (History's full-screen mobile Compare). `Dialog` and `Popover` already carry the same behaviour.
- The consumer gives the element its role, `aria-modal` and a label. Modal has no looks of its own.
- Elements marked `data-modal-exempt` stay interactive: for kit debug scaffolding only, never product UI.
