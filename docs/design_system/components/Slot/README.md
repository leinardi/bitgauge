Fills a component's element prop from markup — what a Design canvas needs, since an `x-import` attribute cannot hold an element.

```html
<x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Card" title="Server" icon="server">
  <x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Slot" name="actions">
    <x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Button" size="sm">Edit</x-import>
  </x-import>
  …card body…
</x-import>
```

- `name` is the prop it fills: `actions` (Card, Notice, Toast), `trigger` (Menu, Popover), `content` (Tooltip), `facts` / `hint` / `actions` (FullScreenError), `footer` (Dialog) — any prop that takes an element.
- Every component in the bundle accepts Slot children (the bundle wraps them once, after loading). A prop given directly wins over a slot of the same name; everything outside the slots stays `children`.
- Markup children that hold nothing — a false branch, an empty list — count as no children, so a component's optional parts (a Dialog description, an EmptyState body) stay out as they do in JSX.
- In JSX pass the element as the prop (`actions={<Button …/>}`); Slot renders nothing on its own.
