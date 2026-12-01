The app's navigation for every screen: the desktop AppHeader, the compact header, or the TabBar docked to the bottom of a narrow layout, all fed by one `BGPrefs` provider.

```jsx
<BGPrefs.Provider value={{ theme: 'dark', server: 'Basement NAS', host: 'speed.home.lan' }}>
  <ThemeSync theme="dark" />
  <Nav variant="top" active="history" status="connected" />
  …screen…
  <Nav variant="mobile-dock" active="history" status="connected" />
</BGPrefs.Provider>
```

- The consumer provides `BGPrefs` once, at the app root: theme, the server's display name (`null` while `/info` fails) and host. Nav never defaults to sample data.
- A screen passes only `active` and the server status; "offline" shows as unreachable.
- Narrow layouts use `mobile-top` at the top and end with `mobile-dock`. The dock is fixed to the viewport bottom at `--z-nav` and leaves a `--tabbar-h` spacer in the page flow, so content never hides under it.
- `ThemeSync` sets `data-theme` on `<html>` so scrollbars and anything outside the app wrapper follow the theme. Render it once.
- The items are `NAV_ITEMS` (Test, History, Settings, About). Contract: docs/components/navigation.md.
