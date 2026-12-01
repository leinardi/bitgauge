/**
 * Nav — the app's navigation: AppHeader (desktop, compact) or TabBar (narrow, docked) fed by the BGPrefs context.
 * Extracted from the BitGauge web UI kit. Contract: docs/components/navigation.md.
 * ThemeSync — mirrors the active theme onto <html>.
 */
export interface NavPrefs { theme: 'light' | 'dark' | 'system'; server: string | null; host: string; }
/** Provide the app state Nav reads: <BGPrefs.Provider value={{ theme, server, host }}>. */
export declare const BGPrefs: React.Context<NavPrefs>;
export declare const NAV_ITEMS: Array<{ key: string; label: string; icon: string }>;
export interface NavProps {
  /** top: desktop header · mobile-top: compact header · mobile-bottom: the TabBar · mobile-dock: TabBar fixed to the viewport bottom with a --tabbar-h spacer. @default "top" */
  variant?: 'top' | 'mobile-top' | 'mobile-bottom' | 'mobile-dock';
  /** Key of the current screen. @default "test" */
  active?: 'test' | 'history' | 'settings' | 'about';
  /** "offline" counts as unreachable. @default "connected" */
  status?: 'connected' | 'unreachable' | 'offline';
}
export declare function Nav(props: NavProps): JSX.Element;
export interface ThemeSyncProps { theme: 'light' | 'dark'; }
export declare function ThemeSync(props: ThemeSyncProps): null;
