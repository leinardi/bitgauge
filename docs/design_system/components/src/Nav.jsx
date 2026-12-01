/*
 * This file is part of BitGauge.
 *
 * Copyright (c) 2026 Roberto Leinardi
 *
 * BitGauge is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * BitGauge is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with BitGauge.  If not, see <http://www.gnu.org/licenses/>.
 */

/* Nav — the app's navigation, extracted from the BitGauge web UI kit (ui_kits/app/Nav.jsx and the ThemeSync helper
 * of ui_kits/app/Prototype.jsx). It composes AppHeader / TabBar with app state read from the BGPrefs context, so a
 * screen passes only where it is (`active`) and the server status. Variants: "top" (desktop header), "mobile-top"
 * (compact header), "mobile-bottom" (the TabBar alone) and "mobile-dock" (the TabBar docked to the bottom of the
 * viewport with a --tabbar-h spacer in the page flow — what every screen's narrow layout ends with).
 * ThemeSync mirrors the active theme onto <html> so content outside the app wrapper (scrollbars, panels) follows it.
 * Server name, host, theme and the navigation items come from the provider; nothing here defaults to sample data. */
import React from 'react';
import { AppHeader, TabBar } from './AppHeader.jsx';

export const BGPrefs = React.createContext({ theme: 'system', server: null, host: '' });
export const NAV_ITEMS = [
  { key: 'test', label: 'Test', icon: 'gauge' }, { key: 'history', label: 'History', icon: 'history' },
  { key: 'settings', label: 'Settings', icon: 'sliders' }, { key: 'about', label: 'About', icon: 'info' }
];
export function Nav({ variant = 'top', active = 'test', status = 'connected' }) {
  const p = React.useContext(BGPrefs);
  const items = NAV_ITEMS;
  const st = status === 'offline' || status === 'unreachable' ? 'unreachable' : 'connected';
  if (variant === 'mobile-bottom') return <TabBar items={items} active={active} />;
  if (variant === 'mobile-dock') return <div style={{ marginTop: "auto", height: "var(--tabbar-h)", flex: "none" }}><div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "var(--z-nav)" }}><TabBar items={items} active={active} /></div></div>;
  return <AppHeader compact={variant === 'mobile-top'} server={p.server} host={p.host} status={st} items={items} active={active} theme={p.theme} />;
}
export function ThemeSync({ theme }) { React.useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]); return null; }
