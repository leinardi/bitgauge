/* @ds-bundle: {"format":4,"namespace":"BitGaugeDesignSystem_1ab699","components":[{"name":"Icon","sourcePath":"components/src/Icon.jsx"},{"name":"Logo","sourcePath":"components/src/Logo.jsx"},{"name":"Segmented","sourcePath":"components/src/Segmented.jsx"},{"name":"AppHeader","sourcePath":"components/src/AppHeader.jsx"},{"name":"TabBar","sourcePath":"components/src/AppHeader.jsx"},{"name":"Kbd","sourcePath":"components/src/Kbd.jsx"},{"name":"Button","sourcePath":"components/src/Button.jsx"},{"name":"Card","sourcePath":"components/src/Card.jsx"},{"name":"Format","sourcePath":"components/src/Format.jsx"},{"name":"Chart","sourcePath":"components/src/Chart.jsx"},{"name":"Checkbox","sourcePath":"components/src/Checkbox.jsx"},{"name":"ChoiceCard","sourcePath":"components/src/Checkbox.jsx"},{"name":"Chip","sourcePath":"components/src/Chip.jsx"},{"name":"ChangedMark","sourcePath":"components/src/Chip.jsx"},{"name":"Modal","sourcePath":"components/src/Modal.jsx"},{"name":"Dialog","sourcePath":"components/src/Dialog.jsx"},{"name":"Disclosure","sourcePath":"components/src/Disclosure.jsx"},{"name":"EmptyState","sourcePath":"components/src/EmptyState.jsx"},{"name":"FullScreenError","sourcePath":"components/src/FullScreenError.jsx"},{"name":"Gauge","sourcePath":"components/src/Gauge.jsx"},{"name":"StatusPill","sourcePath":"components/src/StatusPill.jsx"},{"name":"GradeBadge","sourcePath":"components/src/LoadCard.jsx"},{"name":"LoadCard","sourcePath":"components/src/LoadCard.jsx"},{"name":"GradeLetter","sourcePath":"components/src/GradeLetter.jsx"},{"name":"Input","sourcePath":"components/src/Input.jsx"},{"name":"FieldError","sourcePath":"components/src/Input.jsx"},{"name":"Link","sourcePath":"components/src/Link.jsx"},{"name":"LiveRegion","sourcePath":"components/src/LiveRegion.jsx"},{"name":"Popover","sourcePath":"components/src/Popover.jsx"},{"name":"OptionRows","sourcePath":"components/src/Popover.jsx"},{"name":"PopoverSeparator","sourcePath":"components/src/Popover.jsx"},{"name":"PopoverFooter","sourcePath":"components/src/Popover.jsx"},{"name":"Menu","sourcePath":"components/src/Menu.jsx"},{"name":"MetaList","sourcePath":"components/src/MetaList.jsx"},{"name":"Stat","sourcePath":"components/src/MetaList.jsx"},{"name":"MetricTile","sourcePath":"components/src/MetricTile.jsx"},{"name":"Nav","sourcePath":"components/src/Nav.jsx"},{"name":"ThemeSync","sourcePath":"components/src/Nav.jsx"},{"name":"Notice","sourcePath":"components/src/Notice.jsx"},{"name":"PhaseChart","sourcePath":"components/src/PhaseChart.jsx"},{"name":"PhaseStep","sourcePath":"components/src/PhaseStep.jsx"},{"name":"PhaseIndicator","sourcePath":"components/src/PhaseStep.jsx"},{"name":"ProgressBar","sourcePath":"components/src/ProgressBar.jsx"},{"name":"StatusBadge","sourcePath":"components/src/StatusBadge.jsx"},{"name":"QualityList","sourcePath":"components/src/QualityList.jsx"},{"name":"SaveBar","sourcePath":"components/src/SaveBar.jsx"},{"name":"Select","sourcePath":"components/src/Select.jsx"},{"name":"ShareFormat","sourcePath":"components/src/SharePreview.jsx"},{"name":"SharePreview","sourcePath":"components/src/SharePreview.jsx"},{"name":"LastResult","sourcePath":"components/src/SharePreview.jsx"},{"name":"Skeleton","sourcePath":"components/src/Skeleton.jsx"},{"name":"SkeletonRows","sourcePath":"components/src/Skeleton.jsx"},{"name":"Slot","sourcePath":"components/src/Slot.jsx"},{"name":"Snippet","sourcePath":"components/src/Snippet.jsx"},{"name":"StartButton","sourcePath":"components/src/StartButton.jsx"},{"name":"Switch","sourcePath":"components/src/Switch.jsx"},{"name":"Table","sourcePath":"components/src/Table.jsx"},{"name":"Tabs","sourcePath":"components/src/Tabs.jsx"},{"name":"Toast","sourcePath":"components/src/Toast.jsx"},{"name":"ToastRegion","sourcePath":"components/src/Toast.jsx"},{"name":"Toggle","sourcePath":"components/src/Toggle.jsx"},{"name":"Tooltip","sourcePath":"components/src/Tooltip.jsx"}]} */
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
/* BitGauge Design System — components/bundle.js, built from components/src/*.jsx (48 files) with @babel/standalone preset-react. Do not edit: rebuild. */
(function () {
'use strict';
var React = window.React;
var NS = window.BitGaugeDesignSystem_1ab699 || (window.BitGaugeDesignSystem_1ab699 = {});
function put(name, value) { if (Object.hasOwn(NS, name) && NS[name] !== value) throw new Error('BitGaugeDesignSystem_1ab699.' + name + ' is defined twice'); NS[name] = value; }
// ---- components/src/Icon.jsx
(function () {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Lucide glyphs (outline, 24-grid), copied from the BitGauge kit's bg-lib.js.
const G = {
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  square: '<rect width="14" height="14" x="5" y="5" rx="2"/>',
  'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  'network': '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  'wifi-off': '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'circle-x': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  'circle-minus': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
  'circle-alert': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  'circle-dashed': '<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
  'circle-dot': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  tv: '<rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>',
  gamepad: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  'hard-drive': '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',
  'git-compare': '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><path d="M11 18H8a2 2 0 0 1-2-2V9"/>',
  filter: '<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'arrow-up-down': '<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
  'sort-desc': '<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/>',
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  infinity: '<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  'file-json': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"/><path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"/>',
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  enter: '<polyline points="9 10 4 15 9 20"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>',
  languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  signal: '<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
  ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  'list': '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
  'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  'share-2': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>',
  'undo-2': '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
  'server-off': '<path d="M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5"/><path d="M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z"/><path d="M22 17v-1a2 2 0 0 0-2-2h-1"/><path d="M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z"/><path d="M6 18h.01"/><path d="m2 2 20 20"/>'
};
const ICON_NAMES = Object.keys(G);
function Icon({
  name,
  size = 16,
  stroke = 1.75,
  style,
  className,
  ...rest
}) {
  const body = G[name] || '<rect x="4" y="4" width="16" height="16" rx="3" stroke-dasharray="2 2"/>';
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    className: className,
    style: {
      display: 'inline-block',
      flex: 'none',
      verticalAlign: 'middle',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: body
    }
  }, rest));
}
put("ICON_NAMES", ICON_NAMES);
put("Icon", Icon);
})();
// ---- components/src/Logo.jsx
(function () {
const FULL = (d, u, l) => '<path d="M14.32 53.68 A25 25 0 1 1 49.68 53.68" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="5" stroke-linecap="round"/>' + '<path d="M14.32 53.68 A25 25 0 1 1 53.65 23.5" fill="none" style="stroke:' + d + '" stroke-width="5" stroke-linecap="round"/>' + '<path d="M19.98 48.02 A17 17 0 0 1 32 19" fill="none" style="stroke:' + u + '" stroke-width="5" stroke-linecap="round"/>' + '<path d="M25.64 42.36 A9 9 0 0 1 27.5 28.21" fill="none" style="stroke:' + l + '" stroke-width="4" stroke-dasharray="2.6 3"/>';
const SMALL = (d, u) => '<path d="M15.03 48.97 A24 24 0 1 1 48.97 48.97" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="7" stroke-linecap="round"/>' + '<path d="M15.03 48.97 A24 24 0 1 1 54.35 23.24" fill="none" style="stroke:' + d + '" stroke-width="7" stroke-linecap="round"/>' + '<path d="M23.51 40.49 A12 12 0 0 1 32 20" fill="none" style="stroke:' + u + '" stroke-width="7" stroke-linecap="round"/>';
// Wordmark text size per mark size (header 28 → lg, compact header 26 → md, About 40 → xl, share image 15 → sm).
const WM = s => s >= 36 ? 'xl' : s >= 27 ? 'lg' : s >= 20 ? 'md' : 'sm';
// The mark is hidden from assistive technology whenever a visible name sits next to it (wordmark, or `decorative`).
// mark={false} with wordmark: the word alone (About page heading).
function Logo({
  size = 28,
  variant = 'color',
  geometry,
  wordmark = false,
  wordmarkSize,
  mark: showMark = true,
  href,
  label = 'BitGauge home',
  decorative = false,
  style
}) {
  const g = geometry || (size <= 20 ? 'small' : 'full');
  const hidden = wordmark || decorative;
  const c = variant === 'mono' ? ['currentColor', 'currentColor', 'currentColor'] : ['var(--series-download)', 'var(--series-upload)', 'var(--series-latency)'];
  const mark = /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    "aria-hidden": hidden ? 'true' : undefined,
    role: hidden ? undefined : 'img',
    "aria-label": hidden ? undefined : 'BitGauge',
    style: {
      display: 'block',
      flex: 'none',
      color: variant === 'mono' ? undefined : 'var(--fg)'
    },
    dangerouslySetInnerHTML: {
      __html: g === 'small' ? SMALL(c[0], c[1]) : FULL(...c)
    }
  });
  if (!wordmark) return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      lineHeight: 0,
      ...style
    }
  }, mark);
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, showMark ? mark : null, /*#__PURE__*/React.createElement("span", null, "Bit", /*#__PURE__*/React.createElement("span", {
    className: "g"
  }, "Gauge")));
  const cls = 'wm ' + (wordmarkSize || WM(size));
  return href ? /*#__PURE__*/React.createElement("a", {
    className: cls,
    href: href,
    "aria-label": label,
    style: style
  }, inner) : /*#__PURE__*/React.createElement("span", {
    className: cls,
    style: style
  }, inner);
}
put("Logo", Logo);
})();
// ---- components/src/Segmented.jsx
(function () {
var Icon = NS.Icon;
function Segmented({
  options,
  value,
  onChange,
  size = 'md',
  block = false,
  ariaLabel
}) {
  const iconOnly = options.every(o => typeof o === 'object' && o.icon && o.iconOnly);
  return /*#__PURE__*/React.createElement("div", {
    className: 'seg' + (size === 'sm' ? ' seg-sm' : '') + (iconOnly ? ' seg-icon' : '') + (block ? ' block' : ''),
    role: "radiogroup",
    "aria-label": ariaLabel
  }, options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    const on = opt.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.value,
      type: "button",
      role: "radio",
      "aria-checked": on,
      "aria-label": opt.iconOnly ? opt.label : undefined,
      className: 'seg-btn' + (on ? ' on' : ''),
      onClick: () => onChange && onChange(opt.value)
    }, opt.icon ? /*#__PURE__*/React.createElement(Icon, {
      name: opt.icon,
      size: 14,
      stroke: opt.color ? 2 : 1.75,
      style: opt.color ? {
        color: opt.color
      } : undefined
    }) : null, opt.iconOnly ? null : opt.label);
  }));
}
put("Segmented", Segmented);
})();
// ---- components/src/AppHeader.jsx
(function () {
var Icon = NS.Icon;
var Logo = NS.Logo;
var Segmented = NS.Segmented;
const THEMES = [{
  value: 'light',
  label: 'Light',
  icon: 'sun',
  iconOnly: true
}, {
  value: 'dark',
  label: 'Dark',
  icon: 'moon',
  iconOnly: true
}, {
  value: 'system',
  label: 'Follow system',
  icon: 'monitor',
  iconOnly: true
}];
// Server identity: name from GET /info when known, the page's host always; status as dot + text.
function Server({
  name,
  host,
  down
}) {
  const [ann, setAnn] = React.useState('');
  const last = React.useRef(undefined);
  React.useEffect(() => {
    const s = down ? 'unreachable' : 'connected';
    if (last.current !== undefined && last.current !== s) setAnn(down ? 'Server unreachable' : 'Server connected');
    last.current = s;
  }, [down]);
  return /*#__PURE__*/React.createElement("div", {
    className: 'srv' + (down ? ' down' : ''),
    title: down ? 'Server unreachable' : 'Server connected'
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot",
    "aria-hidden": "true"
  }), name ? /*#__PURE__*/React.createElement("span", {
    className: "nm"
  }, name) : null, /*#__PURE__*/React.createElement("span", {
    className: "sr-only"
  }, down ? ', unreachable' : ', connected'), down ? /*#__PURE__*/React.createElement("span", {
    className: "st",
    "aria-hidden": "true"
  }, name ? 'Unreachable' : 'Unreachable ·') : null, /*#__PURE__*/React.createElement("span", {
    className: "host"
  }, host), /*#__PURE__*/React.createElement("span", {
    className: "sr-only",
    role: "status",
    "aria-live": "polite"
  }, ann));
}
function AppHeader({
  compact = false,
  server,
  host,
  status = 'connected',
  items = [],
  active,
  theme = 'system',
  onThemeChange,
  onNavigate
}) {
  const down = status === 'unreachable';
  const nav = (e, it) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(it.key);
    }
  };
  if (compact) {
    const cur = THEMES.find(t => t.value === theme) || THEMES[2];
    const next = THEMES[(THEMES.indexOf(cur) + 1) % 3].value;
    return /*#__PURE__*/React.createElement("header", {
      className: "hdr compact"
    }, /*#__PURE__*/React.createElement(Logo, {
      size: 26,
      decorative: true
    }), /*#__PURE__*/React.createElement("div", {
      className: "hdr-id"
    }, /*#__PURE__*/React.createElement("span", {
      className: "wm md"
    }, /*#__PURE__*/React.createElement("span", null, "Bit", /*#__PURE__*/React.createElement("span", {
      className: "g"
    }, "Gauge"))), /*#__PURE__*/React.createElement(Server, {
      name: server,
      host: host,
      down: down
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn ghost icon touch hdr-theme",
      "aria-label": 'Theme: ' + cur.label,
      onClick: () => onThemeChange && onThemeChange(next)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: cur.icon,
      size: 18
    })));
  }
  return /*#__PURE__*/React.createElement("header", {
    className: "hdr"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hdr-in"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 28,
    wordmark: true,
    href: "#"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hdr-sep",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement(Server, {
    name: server,
    host: host,
    down: down
  }), /*#__PURE__*/React.createElement("nav", {
    className: "nav",
    "aria-label": "Primary"
  }, items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it.key,
    href: it.href || '#',
    className: "nav-l",
    "aria-current": it.key === active ? 'page' : undefined,
    onClick: e => nav(e, it)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 15
  }), it.label))), /*#__PURE__*/React.createElement(Segmented, {
    size: "sm",
    ariaLabel: "Theme",
    options: THEMES,
    value: theme,
    onChange: onThemeChange
  })));
}
function TabBar({
  items = [],
  active,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: "tabbar",
    "aria-label": "Primary"
  }, items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it.key,
    href: it.href || '#',
    className: "tab-l",
    "aria-current": it.key === active ? 'page' : undefined,
    onClick: e => {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(it.key);
      }
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 20
  }), it.label)));
}
put("AppHeader", AppHeader);
put("TabBar", TabBar);
})();
// ---- components/src/Kbd.jsx
(function () {
/** Keycap hint. One keycap per array item; a string is a single keycap. Decorative — see Kbd.d.ts. */
function Kbd({
  keys,
  className
}) {
  const list = Array.isArray(keys) ? keys : [keys];
  const cls = 'kbd-group' + (className ? ' ' + className : '');
  if (list.length === 1) return /*#__PURE__*/React.createElement("span", {
    className: 'kbd' + (className ? ' ' + className : ''),
    "aria-hidden": "true"
  }, list[0]);
  return /*#__PURE__*/React.createElement("span", {
    className: cls,
    "aria-hidden": "true"
  }, list.map((k, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "kbd"
  }, k)));
}
put("Kbd", Kbd);
})();
// ---- components/src/Button.jsx
(function () {
var Icon = NS.Icon;
var Kbd = NS.Kbd;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
const ICON = {
  sm: 14,
  md: 15,
  lg: 16,
  xl: 16
};
let n = 0;
function Button({
  variant = 'secondary',
  size = 'md',
  icon,
  iconAfter,
  iconOnly = false,
  kbd,
  block = false,
  touch = false,
  href,
  disabled = false,
  disabledReason,
  tipAlign = 'center',
  children,
  className,
  ...rest
}) {
  const [tipId] = React.useState(() => 'bg-tip-' + ++n);
  const soft = !!disabledReason && disabled;
  const cls = cx('btn', variant, size !== 'md' && size, iconOnly && 'icon', block && 'block', touch && 'touch', className);
  const isz = ICON[size] || 15;
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: isz,
    stroke: size === 'xl' ? 2 : 1.75
  }) : null, iconOnly ? null : children, iconAfter ? /*#__PURE__*/React.createElement(Icon, {
    name: iconAfter,
    size: isz - 1
  }) : null, kbd ? /*#__PURE__*/React.createElement(Kbd, {
    keys: kbd
  }) : null);
  const a11y = {
    'aria-keyshortcuts': kbd || undefined,
    'aria-disabled': soft ? 'true' : undefined,
    'aria-describedby': soft ? tipId : undefined
  };
  const el = href && !disabled ? /*#__PURE__*/React.createElement("a", _extends({
    className: cls,
    href: href
  }, a11y, rest), inner) : /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    disabled: disabled && !soft
  }, a11y, rest), inner);
  if (!soft) return el;
  return /*#__PURE__*/React.createElement("span", {
    className: cx('has-tip', tipAlign === 'end' && 'tip-end', block && 'block')
  }, el, /*#__PURE__*/React.createElement("span", {
    className: "tip",
    role: "tooltip",
    id: tipId
  }, disabledReason));
}
put("Button", Button);
})();
// ---- components/src/Card.jsx
(function () {
var Icon = NS.Icon;
let n = 0;
function Card({
  title,
  icon,
  actions,
  children,
  padded = true,
  clip = true,
  as = 'div',
  headingLevel = 2,
  label,
  labelledBy,
  titleId,
  className,
  style
}) {
  const [autoId] = React.useState(() => 'bg-card-' + ++n);
  const hid = titleId || autoId;
  const T = as,
    H = 'h' + Math.min(6, Math.max(1, headingLevel));
  // A titled <section> is a region named by its heading unless a label is given.
  const named = labelledBy || (!label && title && as === 'section' ? hid : undefined);
  return /*#__PURE__*/React.createElement(T, {
    className: 'card' + (clip ? ' clip' : '') + (className ? ' ' + className : ''),
    "aria-label": label,
    "aria-labelledby": named,
    style: style
  }, title ? /*#__PURE__*/React.createElement("div", {
    className: "card-h"
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "ico"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 15
  })) : null, /*#__PURE__*/React.createElement(H, {
    className: "t",
    id: hid
  }, title), actions ? /*#__PURE__*/React.createElement("span", {
    className: "right"
  }, actions) : null) : null, padded ? /*#__PURE__*/React.createElement("div", {
    className: "card-b"
  }, children) : children);
}
put("Card", Card);
})();
// ---- components/src/Format.jsx
(function () {
// tokens.md "Number formatting" — the one implementation. Production: Intl.NumberFormat with the same rules.
const sig = x => x >= 99.95 ? Math.round(x).toString() : x >= 9.995 ? x.toFixed(1) : x >= 0.9995 ? x.toFixed(2) : x.toPrecision(3);
function scaled(v, U) {
  let i = Math.max(0, Math.min(U.length - 1, Math.floor(Math.log10(Math.max(v, 1)) / 3) - 1)),
    x = v / Math.pow(10, 3 * (i + 1));
  if (x >= 999.5 && i < U.length - 1) {
    i++;
    x /= 1000;
  }
  return {
    n: sig(x),
    u: U[i]
  };
}
function rate(bps, units) {
  const b = units === 'bytes';
  return scaled(b ? bps / 8 : bps, b ? ['kB/s', 'MB/s', 'GB/s'] : ['kbit/s', 'Mbit/s', 'Gbit/s']);
}
const rateStr = (bps, units) => {
  const r = rate(bps, units);
  return r.n + ' ' + r.u;
};
// Latency / jitter: one decimal below 10 ms, whole ms from 10, "< res" below the timer resolution.
const ms = (v, res = 0.1) => v < res ? '< ' + (res >= 1 ? String(Math.round(res)) : String(+res.toFixed(2))) : res >= 1 || v >= 9.95 ? Math.round(v).toString() : v.toFixed(1);
const bytes = b => {
  const r = scaled(b, ['kB', 'MB', 'GB', 'TB']);
  return r.n + ' ' + r.u;
};
const Format = {
  sig,
  rate,
  rateStr,
  ms,
  jitter: ms,
  bytes
};
put("Format", Format);
})();
// ---- components/src/Chart.jsx
(function () {
var Format = NS.Format;
// Top-row label placement, shared by Chart and PhaseChart. Each label prefers one side of its line on row 1. If it would
// cross a label already placed there (or leave the plot): the other side when that fits and is free, else the next row
// down on its preferred side. gap = --chart-label-gap, rows are counted from 1; the caller turns rows into offsets.
function placeTopLabels(items, {
  taken = [],
  gap,
  pl,
  pr,
  maxRows = 6
}) {
  const placed = taken.slice(),
    hit = (x0, x1, r) => placed.some(b => b.r === r && x0 < b.x1 + gap && x1 > b.x0 - gap);
  const box = (x, w, right, r) => right ? {
    x0: x + gap,
    x1: x + gap + w,
    r,
    right
  } : {
    x0: x - gap - w,
    x1: x - gap,
    r,
    right
  };
  const fits = b => b.x0 >= pl && b.x1 <= pr;
  return items.map(it => {
    const pref = box(it.x, it.w, it.side === 'right', 1),
      alt = box(it.x, it.w, it.side !== 'right', 1);
    let p = fits(pref) && !hit(pref.x0, pref.x1, 1) ? pref : fits(alt) && !hit(alt.x0, alt.x1, 1) ? alt : null;
    if (!p) {
      const s = fits(pref) || !fits(alt) ? pref : alt;
      let r = 2;
      while (r < maxRows && hit(s.x0, s.x1, r)) r++;
      p = {
        ...s,
        r
      };
    }
    placed.push(p);
    return p;
  });
}
// Label metrics read from the rendered labels: the two tokens plus each label's box, keyed "<key>|<text>".
function useLabelMetrics(ref, sel) {
  const [m, setM] = React.useState({
    gap: 6,
    row: 12,
    w: {},
    h: {}
  });
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cs = getComputedStyle(el),
      px = (n, d) => {
        const v = parseFloat(cs.getPropertyValue(n));
        return isFinite(v) ? v : d;
      };
    const next = {
      gap: px('--chart-label-gap', 6),
      row: px('--chart-label-row', 12),
      w: {},
      h: {}
    };
    Object.entries(sel).forEach(([k, q]) => el.querySelectorAll(q).forEach(s => {
      next.w[k + '|' + s.textContent] = s.offsetWidth;
      next.h[k + '|' + s.textContent] = s.offsetHeight;
    }));
    const eq = (a, b) => Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(k => a[k] === b[k]);
    if (next.gap !== m.gap || next.row !== m.row || !eq(next.w, m.w) || !eq(next.h, m.h)) setM(next);
  });
  return m;
}
// ms axis labels: the top value takes Format.ms precision (whole ms from 10, one decimal below); every tick takes its decimals.
const msAxis = top => {
  const t = Format.ms(top),
    d = (t.split('.')[1] || '').length;
  return f => f === 0 ? '0' : f === 1 ? t + ' ms' : (top * f).toFixed(d);
};
function niceMax(v) {
  const e = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * e >= v) return m * e;
  return 10 * e;
}
// Geometry: pure function of the data and the plot size (charts.md). Production: uPlot with the same series and hooks.
function chartGeometry(o) {
  const all = o.series.map(s => s.pts).flat();
  const ym = o.yMax || niceMax(Math.max(1, ...all.map(p => p[1])) * 1.08);
  // Every tick reads in the top label's unit with the top label's decimals (rate: three significant digits; ms: msAxis).
  const lab = o.ms ? msAxis(ym) : (() => {
    const top = Format.rate(ym, o.units),
      div = {
        k: 1e3,
        M: 1e6,
        G: 1e9
      }[top.u[0]] * (o.units === 'bytes' ? 8 : 1),
      d = (top.n.split('.')[1] || '').length;
    return f => f === 0 ? '0' : f === 1 ? top.n + ' ' + top.u : (ym * f / div).toFixed(d);
  })();
  const CH = 6.7,
    fit = (min, s) => Math.max(min, Math.ceil(s.length * CH) + 14);
  const pl = fit(44, lab(1));
  const lm = o.lat ? o.latMax || niceMax(Math.max(...o.lat.map(p => p[1])) * 1.9) : 0;
  const latLab = o.lat ? msAxis(lm) : null;
  const pr = o.lat ? fit(40, latLab(1)) : 12,
    pt = 10,
    pb = 22,
    W = o.w - pl - pr,
    H = o.h - pt - pb;
  const X = t => pl + W * t / o.xMax,
    Y = v => pt + H * (1 - v / ym);
  const grid = [0, 0.25, 0.5, 0.75, 1].map(f => ({
    y: Y(ym * f),
    x1: pl,
    x2: pl + W,
    t: lab(f),
    ly: Y(ym * f) + 3.5,
    lx: pl - 8
  }));
  const xt = [];
  let stepX = o.xStep || niceMax(o.xMax / 6);
  if (!(stepX > 0) || !isFinite(stepX)) stepX = o.xMax > 0 ? o.xMax : 1;
  for (let t = 0; t <= o.xMax + 1e-9; t += stepX) xt.push({
    x: X(t),
    y: o.h - 6,
    t: o.xLabel ? o.xLabel(t) : Math.round(t * 10) / 10 + 's'
  });
  const line = pts => pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('');
  const series = o.series.map(s => {
    const l = line(s.pts),
      last = s.pts[s.pts.length - 1];
    return {
      ...s,
      line: l,
      area: l + 'L' + X(last[0]).toFixed(1) + ' ' + Y(0) + 'L' + X(s.pts[0][0]).toFixed(1) + ' ' + Y(0) + 'Z',
      endX: X(last[0]),
      endY: Y(last[1])
    };
  });
  const LY = v => pt + H * (1 - v / lm);
  const lat = o.lat ? {
    line: o.lat.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + LY(p[1]).toFixed(1)).join(''),
    ticks: [0, 0.5, 1].map(f => ({
      y: LY(lm * f) + 3.5,
      x: pl + W + 8,
      t: latLab(f)
    }))
  } : null;
  // Top-row labels: gap from the line = --chart-label-gap, row pitch = --chart-label-row. Widths are measured by Chart
  // (o.labelW, keyed "sp|text" / "mk|text"); the estimate covers the first render.
  const gap = o.labelGap ?? 6,
    row = o.labelRow ?? 12,
    lw = (k, s) => o.labelW && o.labelW[k + '|' + s] || s.length * (k === 'sp' ? 7 : 6.6);
  const seps = (o.seps || []).map(q => ({
    x: X(q.t),
    lx: X(q.t) + gap,
    ly: pt + row,
    t: q.label
  }));
  const wins = (o.wins || []).map(q => ({
    x: X(q.t0),
    w: X(q.t1) - X(q.t0),
    lx: X(q.t0) + 4,
    ly: pt + H - 8,
    t: q.label
  }));
  // Mark labels prefer the left of their line; phase labels (right of their separator) are placed first.
  const mk = o.marks || [];
  const pos = placeTopLabels(mk.map(q => ({
    x: X(q.t),
    w: lw('mk', q.label),
    side: 'left'
  })), {
    taken: seps.map(s => ({
      x0: s.lx,
      x1: s.lx + lw('sp', s.t),
      r: 1
    })),
    gap,
    pl,
    pr: pl + W
  });
  // Row 1 sits --chart-label-row below the plot top; further rows are --chart-label-row apart, or a label's measured height
  // when that is taller, so a second-row label never reaches into the first.
  const lh = Math.max(0, ...Object.values(o.labelH || {})),
    pitch = Math.max(row, lh);
  const marks = mk.map((q, i) => {
    const x = X(q.t),
      p = pos[i];
    return {
      x,
      t: q.label,
      c: q.c || null,
      lx: p.right ? x + gap : x - gap,
      ly: pt + row + (p.r - 1) * pitch,
      right: p.right
    };
  });
  const bands = (o.bands || []).filter(q => q.t1 > q.t0).map(q => ({
    x: X(q.t0),
    w: X(q.t1) - X(q.t0),
    x1: X(q.t1)
  }));
  return {
    grid,
    xt,
    series,
    lat,
    seps,
    wins,
    marks,
    bands,
    pl,
    pr: pl + W,
    pt,
    pb: pt + H,
    nowX: o.now != null ? X(o.now) : null
  };
}
function Chart({
  title,
  meta,
  legend = [],
  summary,
  empty,
  data,
  height = 300,
  compact = false,
  markColor = 'var(--fg-muted)',
  endDot = true,
  units = 'bits'
}) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(compact ? 311 : 672);
  const lbRef = React.useRef(null);
  const lm = useLabelMetrics(lbRef, {
    sp: '.sp',
    mk: '.mk'
  });
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.ResizeObserver) return;
    const ro = new ResizeObserver(([e]) => {
      const x = Math.floor(e.contentRect.width);
      if (x > 0) setW(x);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const h = compact ? 150 : height;
  const g = chartGeometry({
    units,
    ...data,
    series: data.series || [],
    w,
    h,
    labelGap: lm.gap,
    labelRow: lm.row,
    labelW: lm.w,
    labelH: lm.h,
    xStep: data.xStep || (compact && data.xMax > 20 ? data.xMax > 40 ? 18 : 8 : null)
  });
  const last = g.series[g.series.length - 1];
  const dot = endDot && last ? last : null;
  return /*#__PURE__*/React.createElement("div", {
    className: "chart"
  }, /*#__PURE__*/React.createElement("div", {
    className: "chart-h"
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "lg"
  }, legend.map((l, i) => {
    const sw = /*#__PURE__*/React.createElement("span", {
      className: "sw",
      style: {
        borderTop: '2px ' + (l.dashed ? 'dashed' : 'solid') + ' ' + l.color,
        opacity: l.faint || l.onToggle && !l.pressed ? 0.4 : 1
      }
    });
    return l.onToggle ? /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "tg",
      "aria-pressed": l.pressed ? 'true' : 'false',
      onClick: l.onToggle
    }, sw, l.label) : /*#__PURE__*/React.createElement("span", {
      key: i
    }, sw, l.label);
  }), g.bands.length ? /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "sw band"
  }), "Warm-up") : null), meta ? /*#__PURE__*/React.createElement("span", {
    className: "meta"
  }, meta) : null), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: "chart-plot"
  }, /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: h,
    role: "img",
    "aria-label": summary
  }, g.bands.map((b, i) => /*#__PURE__*/React.createElement("g", {
    key: 'b' + i
  }, /*#__PURE__*/React.createElement("rect", {
    x: b.x,
    y: g.pt,
    width: b.w,
    height: g.pb - g.pt,
    style: {
      fill: 'var(--chart-band)'
    }
  }), /*#__PURE__*/React.createElement("line", {
    x1: b.x,
    y1: g.pt,
    x2: b.x,
    y2: g.pb,
    className: "edge"
  }), /*#__PURE__*/React.createElement("line", {
    x1: b.x1,
    y1: g.pt,
    x2: b.x1,
    y2: g.pb,
    className: "edge"
  }))), g.grid.map((l, i) => /*#__PURE__*/React.createElement("line", {
    key: 'g' + i,
    x1: l.x1,
    y1: l.y,
    x2: l.x2,
    y2: l.y,
    className: "grid"
  })), g.seps.map((s, i) => /*#__PURE__*/React.createElement("line", {
    key: 's' + i,
    x1: s.x,
    y1: g.pt,
    x2: s.x,
    y2: g.pb,
    className: "sep"
  })), g.wins.map((s, i) => /*#__PURE__*/React.createElement("rect", {
    key: 'w' + i,
    x: s.x,
    y: g.pt,
    width: s.w,
    height: g.pb - g.pt,
    className: "win"
  })), g.series.map((s, i) => /*#__PURE__*/React.createElement("g", {
    key: 'l' + i
  }, /*#__PURE__*/React.createElement("path", {
    d: s.area,
    style: {
      fill: s.color,
      fillOpacity: s.faint ? 0 : 0.1,
      stroke: 'none'
    }
  }), /*#__PURE__*/React.createElement("path", {
    d: s.line,
    style: {
      fill: 'none',
      stroke: s.color,
      strokeOpacity: s.faint ? 0.4 : 1,
      strokeWidth: 1.75,
      strokeLinejoin: 'round'
    }
  }))), g.lat ? /*#__PURE__*/React.createElement("path", {
    d: g.lat.line,
    className: "lat"
  }) : null, g.marks.map((m, i) => /*#__PURE__*/React.createElement("line", {
    key: 'm' + i,
    x1: m.x,
    y1: g.pt,
    x2: m.x,
    y2: g.pb,
    className: "mark",
    style: {
      stroke: m.c || markColor
    }
  })), g.nowX != null ? /*#__PURE__*/React.createElement("line", {
    x1: g.nowX,
    y1: g.pt,
    x2: g.nowX,
    y2: g.pb,
    className: "now"
  }) : null, dot ? /*#__PURE__*/React.createElement("circle", {
    cx: dot.endX,
    cy: dot.endY,
    r: "4",
    style: {
      fill: 'var(--surface-2)',
      stroke: dot.color,
      strokeWidth: 2
    }
  }) : null), /*#__PURE__*/React.createElement("div", {
    ref: lbRef,
    className: "chart-lb",
    "aria-hidden": "true"
  }, g.grid.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 'g' + i,
    className: "y",
    style: {
      left: l.lx,
      top: l.ly
    }
  }, l.t)), g.xt.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 'x' + i,
    className: "x",
    style: {
      left: l.x,
      top: l.y
    }
  }, l.t)), g.seps.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 's' + i,
    className: "sp",
    style: {
      left: l.lx,
      top: l.ly
    }
  }, l.t)), g.lat ? g.lat.ticks.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 't' + i,
    className: "lt",
    style: {
      left: l.x,
      top: l.y
    }
  }, l.t)) : null, g.wins.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 'w' + i,
    className: "wn",
    style: {
      left: l.lx,
      top: l.ly
    }
  }, l.t)), g.marks.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 'm' + i,
    className: l.right ? 'mk r' : 'mk',
    style: {
      left: l.lx,
      top: l.ly,
      color: l.c || markColor
    }
  }, l.t))), empty ? /*#__PURE__*/React.createElement("div", {
    className: "chart-empty",
    style: {
      top: g.pt,
      left: g.pl,
      width: g.pr - g.pl,
      height: g.pb - g.pt
    }
  }, /*#__PURE__*/React.createElement("span", null, empty)) : null));
}
put("placeTopLabels", placeTopLabels);
put("useLabelMetrics", useLabelMetrics);
put("chartGeometry", chartGeometry);
put("Chart", Chart);
})();
// ---- components/src/Checkbox.jsx
(function () {
var Icon = NS.Icon;
// Checkbox — role="checkbox" button (Reka UI Checkbox): 16 px box, teal when checked, optional glyph before the label.
// label: the accessible name when there is no visible text (a row-selection box).
// touch: a 44 px target around the box (selection boxes on phone cards).
function Checkbox({
  checked = false,
  onChange,
  disabled = false,
  icon,
  iconColor,
  size = 'md',
  touch = false,
  label,
  children
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "checkbox",
    "aria-checked": checked,
    "aria-label": label,
    disabled: disabled,
    className: 'cbx' + (size === 'sm' ? ' sm' : '') + (touch ? ' touch' : children == null || children === false ? ' bare' : ''),
    onClick: () => onChange && onChange(!checked)
  }, /*#__PURE__*/React.createElement("span", {
    className: 'box' + (checked ? ' on' : ''),
    "aria-hidden": "true"
  }, checked ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 3
  }) : null), icon ? /*#__PURE__*/React.createElement("span", {
    className: "ic",
    style: iconColor ? {
      color: iconColor
    } : undefined
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14,
    stroke: 2
  })) : null, children != null && children !== false ? /*#__PURE__*/React.createElement("span", null, children) : null);
}
// ChoiceCard — one option of a card radio group (preset picker). Put several in a role="radiogroup".
// disabledReason: shown but not selectable (aria-disabled, stays focusable so the tooltip is reachable).
function ChoiceCard({
  selected = false,
  icon,
  title,
  badge,
  children,
  onSelect,
  disabledReason
}) {
  const tipId = React.useId(),
    dis = !!disabledReason;
  const pick = dis ? undefined : onSelect;
  const el = /*#__PURE__*/React.createElement("div", {
    role: "radio",
    "aria-checked": selected && !dis,
    "aria-disabled": dis || undefined,
    "aria-describedby": dis ? tipId : undefined,
    tabIndex: 0,
    className: 'choice' + (selected && !dis ? ' on' : ''),
    onClick: pick,
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        pick && pick();
      }
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "choice-h"
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16
  })) : null, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, title), badge, /*#__PURE__*/React.createElement("span", {
    className: "rd",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", null))), children ? /*#__PURE__*/React.createElement("span", {
    className: "choice-d"
  }, children) : null);
  if (!dis) return el;
  return /*#__PURE__*/React.createElement("span", {
    className: "has-tip block"
  }, el, /*#__PURE__*/React.createElement("span", {
    className: "tip",
    role: "tooltip",
    id: tipId
  }, disabledReason));
}
put("Checkbox", Checkbox);
put("ChoiceCard", ChoiceCard);
})();
// ---- components/src/Chip.jsx
(function () {
var Icon = NS.Icon;
function Chip({
  selected = false,
  changed = false,
  icon,
  count,
  sort = false,
  size = 'md',
  onClick,
  children
}) {
  const cls = 'chip' + (selected ? ' on' : '') + (changed ? ' changed' : '') + (sort ? ' sort' : '') + (size === 'sm' ? ' sm' : '');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: size === 'sm' ? 12 : 14,
    stroke: size === 'sm' ? 2 : 1.75
  }) : null, children, count != null ? /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, count) : null);
  return onClick ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: cls,
    "aria-pressed": sort ? undefined : selected,
    onClick: onClick
  }, inner) : /*#__PURE__*/React.createElement("span", {
    className: cls
  }, inner);
}
// "changed" marker next to a setting that differs from the server default (screens.md §4).
function ChangedMark() {
  return /*#__PURE__*/React.createElement("span", {
    className: "chgd"
  }, /*#__PURE__*/React.createElement("span", {
    className: "d",
    "aria-hidden": "true"
  }), "changed");
}
put("Chip", Chip);
put("ChangedMark", ChangedMark);
})();
// ---- components/src/Modal.jsx
(function () {
// Modal behaviour shared by Dialog, Popover and custom full-screen dialogs (i18n-a11y.md §2, screens.md §3).
const FOCUSABLE = 'a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),iframe,summary,[contenteditable]:not([contenteditable="false"]),[tabindex]:not([tabindex="-1"])';
const SKIP = /^(SCRIPT|STYLE|LINK|META|TEMPLATE|NOSCRIPT)$/;
const HAS_INERT = typeof HTMLElement !== 'undefined' && 'inert' in HTMLElement.prototype;
const tabbables = el => [...el.querySelectorAll(FOCUSABLE)].filter(n => !n.closest('[inert]') && n.getClientRects().length && getComputedStyle(n).visibility !== 'hidden');
const LIVE = '[aria-live]:not([aria-live="off"]),[role="status"],[role="alert"],[role="log"]';
const exempt = n => !!(n && n.closest && n.closest('[data-modal-exempt]'));
// While `active`: everything outside the element is inert (every sibling of the element and of each ancestor up to
// <body>; aria-hidden where `inert` is unsupported) except the live regions, which keep announcing: an ancestor of one
// stays, and what surrounds the region inside it is inert. Focus moves inside and Tab / Shift+Tab wrap within it. On
// deactivation both are restored and focus returns to the control that had it. Elements marked data-modal-exempt
// (kit debug scaffolding) are left alone. `onOutside` fires on a click outside the element.
function useModal(ref, active = true, {
  onOutside
} = {}) {
  const cb = React.useRef(null);
  cb.current = onOutside;
  React.useEffect(() => {
    const el = ref.current;
    if (!active || !el) return undefined;
    const prev = document.activeElement,
      hidden = [];
    const hide = s => {
      if (SKIP.test(s.tagName) || s.hasAttribute('data-modal-exempt') || s.inert || s.getAttribute('aria-hidden') === 'true' || s.matches(LIVE)) return;
      if (s.querySelector(LIVE)) {
        for (const c of s.children) hide(c);
        return;
      }
      if (HAS_INERT) s.inert = true;else s.setAttribute('aria-hidden', 'true');
      hidden.push(s);
    };
    for (let n = el; n.parentElement && n !== document.body; n = n.parentElement) {
      for (const s of n.parentElement.children) if (s !== n) hide(s);
    }
    const into = last => {
      const t = tabbables(el);
      const f = last ? t[t.length - 1] : t[0];
      if (f) f.focus({
        preventScroll: true
      });else {
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({
          preventScroll: true
        });
      }
    };
    if (!el.contains(document.activeElement)) into(false);
    const key = e => {
      if (e.key !== 'Tab' || e.defaultPrevented) return;
      const a = document.activeElement;
      if (exempt(a)) return;
      const t = tabbables(el);
      if (!el.contains(a) || !t.length) {
        e.preventDefault();
        into(e.shiftKey);
        return;
      }
      if (e.shiftKey && (a === t[0] || a === el)) {
        e.preventDefault();
        t[t.length - 1].focus();
      } else if (!e.shiftKey && a === t[t.length - 1]) {
        e.preventDefault();
        t[0].focus();
      }
    };
    const click = e => {
      if (cb.current && !el.contains(e.target) && !exempt(e.target)) cb.current(e);
    };
    document.addEventListener('keydown', key, true);
    document.addEventListener('click', click, true);
    return () => {
      document.removeEventListener('keydown', key, true);
      document.removeEventListener('click', click, true);
      hidden.forEach(s => {
        if (HAS_INERT) s.inert = false;else s.removeAttribute('aria-hidden');
      });
      const a = document.activeElement;
      if (prev && prev.isConnected && prev.focus && (!a || a === document.body || el.contains(a))) prev.focus({
        preventScroll: true
      });
    };
  }, [active]);
}
// Non-modal dismissal: `onOutside` fires on a click outside the element while `active` (non-modal Popover).
function useDismiss(ref, active, onOutside) {
  const cb = React.useRef(null);
  cb.current = onOutside;
  React.useEffect(() => {
    if (!active) return undefined;
    const click = e => {
      const el = ref.current;
      if (cb.current && el && !el.contains(e.target) && !exempt(e.target)) cb.current(e);
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, [active]);
}
// Element form of useModal for custom dialogs (e.g. a full-screen mobile sheet). Set role / aria-modal / a label on it.
function Modal({
  as = 'div',
  active = true,
  onOutside,
  children,
  ...rest
}) {
  const ref = React.useRef(null);
  useModal(ref, active, {
    onOutside
  });
  return React.createElement(as, Object.assign({
    ref
  }, rest), children);
}
put("useModal", useModal);
put("useDismiss", useDismiss);
put("Modal", Modal);
})();
// ---- components/src/Dialog.jsx
(function () {
var Icon = NS.Icon;
var useModal = NS.useModal;
let n = 0;
function Dialog({
  open = true,
  inline = false,
  tone = 'primary',
  icon,
  title,
  children,
  body,
  scope,
  footer,
  footerStack = false,
  wide = false,
  size,
  flush = false,
  onClose,
  closeLabel = 'Close',
  align = 'center'
}) {
  const [id] = React.useState(() => 'bg-dlg-' + ++n);
  const ref = React.useRef(null);
  useModal(ref, open && !inline);
  if (!open) return null;
  const box = /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: 'modal' + (wide || size === 'wide' ? ' wide' : '') + (size === 'xl' ? ' xl' : '') + (inline ? ' static' : ''),
    role: tone === 'danger' ? 'alertdialog' : 'dialog',
    "aria-modal": inline ? undefined : 'true',
    "aria-labelledby": id + '-t',
    "aria-describedby": children ? id + '-d' : undefined,
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "mh"
  }, icon ? /*#__PURE__*/React.createElement("div", {
    className: 'mi ' + tone
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18
  })) : null, /*#__PURE__*/React.createElement("div", {
    className: "mtx"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "mt",
    id: id + '-t'
  }, title), children ? /*#__PURE__*/React.createElement("div", {
    className: "desc",
    id: id + '-d'
  }, children) : null), onClose ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn ghost sm icon mx",
    "aria-label": closeLabel,
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 16
  })) : null), body ? /*#__PURE__*/React.createElement("div", {
    className: 'mbody' + (flush ? ' flush' : '')
  }, body) : null, scope ? /*#__PURE__*/React.createElement("div", {
    className: "scope"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ico"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 14
  })), scope) : null, footer ? /*#__PURE__*/React.createElement("div", {
    className: 'mf' + (footerStack ? ' stack' : '')
  }, footer) : null);
  if (inline) return box;
  return /*#__PURE__*/React.createElement("div", {
    className: 'dlg-layer' + (align === 'top' ? ' top' : ''),
    onClick: onClose,
    onKeyDown: e => {
      if (e.key === 'Escape' && onClose) {
        e.stopPropagation();
        onClose();
      }
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "scrim"
  }), box);
}
put("Dialog", Dialog);
})();
// ---- components/src/Dialogs.jsx
(function () {
var Button = NS.Button;
/* Dialogs — the words and buttons of every confirmation dialog, as Dialog props, so no screen writes dialog
 * text inline. Extracted from the BitGauge web UI kit: History "Clear all history?", Settings "Reset all
 * settings?" and "Keep your custom durations?". Use: <Dialog {...clearHistoryDialog({ count: 48 })}
 * onClose={…} align={…} footerStack={…} />. Each builder takes the facts the text names and the handlers its
 * buttons call; none defaults to sample data. */

const range = r => r[0] + '–' + r[1] + ' s';
function clearHistoryDialog({
  count,
  desktop = true,
  onExport,
  onCancel,
  onConfirm
}) {
  const n = count + ' results';
  return {
    tone: 'danger',
    icon: 'trash',
    title: 'Clear all history?',
    footer: desktop ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      icon: "download",
      onClick: onExport
    }, "Export JSON first"), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "1"
      }
    }), /*#__PURE__*/React.createElement(Button, {
      onClick: onCancel
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger-solid",
      icon: "trash",
      onClick: onConfirm
    }, 'Clear ' + n)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      touch: true,
      onClick: onCancel
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      icon: "download",
      touch: true,
      onClick: onExport
    }, "Export JSON first"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger-solid",
      icon: "trash",
      touch: true,
      onClick: onConfirm
    }, 'Clear ' + n)),
    children: /*#__PURE__*/React.createElement(React.Fragment, null, "This removes ", /*#__PURE__*/React.createElement("b", null, n), " with their labels and notes from this browser. This cannot be undone. Export first if you want a copy.")
  };
}
function resetSettingsDialog({
  changed,
  onCancel,
  onConfirm
}) {
  return {
    tone: 'danger',
    icon: 'rotate-ccw',
    title: 'Reset all settings?',
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      onClick: onCancel
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger",
      icon: "rotate-ccw",
      onClick: onConfirm
    }, "Reset all")),
    children: (changed.length === 1 ? '1 setting returns to its default: ' : changed.length + ' settings return to their defaults: ') + changed.join(', ') + '. Your test history is not affected.'
  };
}
function keepDurationsDialog({
  custom,
  preset,
  onCancel,
  onUsePreset,
  onKeep
}) {
  return {
    icon: 'timer',
    title: 'Keep your custom durations?',
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: onCancel
    }, "Cancel"), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "1"
      }
    }), /*#__PURE__*/React.createElement(Button, {
      onClick: onUsePreset
    }, 'Use ' + preset.name + ' durations'), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: onKeep
    }, "Keep custom durations")),
    children: 'You set download ' + range(custom.dl) + ' and upload ' + range(custom.ul) + '. ' + preset.name + ' uses ' + range(preset.dl) + ' down and ' + range(preset.ul) + ' up.'
  };
}
put("clearHistoryDialog", clearHistoryDialog);
put("resetSettingsDialog", resetSettingsDialog);
put("keepDurationsDialog", keepDurationsDialog);
})();
// ---- components/src/Disclosure.jsx
(function () {
var Icon = NS.Icon;
// Disclosure — a heading that is a button opening a section below it (Settings "Advanced", Result-detail "Test
// parameters" on narrow layouts). Extracted from the BitGauge web UI kit. The consumer owns `expanded` and the
// section; `controls` names the section's id. Looks: `.disclosure` in components/styles/layout.css.

function Disclosure({
  icon,
  title,
  titleId,
  summary,
  expanded = false,
  controls,
  onToggle,
  headingLevel = 2,
  headingId,
  iconColor,
  style
}) {
  const H = 'h' + headingLevel;
  return /*#__PURE__*/React.createElement(H, {
    id: headingId,
    style: {
      margin: "0",
      font: "inherit"
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "disclosure",
    "aria-expanded": expanded ? 'true' : 'false',
    "aria-controls": controls,
    onClick: onToggle,
    style: style
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "ic",
    style: iconColor ? {
      color: iconColor
    } : undefined
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 15
  })) : null, /*#__PURE__*/React.createElement("span", {
    className: "t",
    id: titleId
  }, title), summary ? /*#__PURE__*/React.createElement("span", {
    className: "sum"
  }, summary) : null, /*#__PURE__*/React.createElement("span", {
    className: "chev"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: expanded ? 'chevron-up' : 'chevron-down',
    size: 16
  }))));
}
put("Disclosure", Disclosure);
})();
// ---- components/src/EmptyState.jsx
(function () {
var Icon = NS.Icon;
function EmptyState({
  icon = 'history',
  title,
  headingLevel = 2,
  children,
  actions,
  style
}) {
  const H = 'h' + Math.min(6, Math.max(1, headingLevel));
  return /*#__PURE__*/React.createElement("div", {
    className: "empty-state",
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    className: "eg"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 20
  })), /*#__PURE__*/React.createElement(H, {
    className: "et"
  }, title), children ? /*#__PURE__*/React.createElement("div", {
    className: "em"
  }, children) : null, actions ? /*#__PURE__*/React.createElement("div", {
    className: "ea"
  }, actions) : null);
}
put("EmptyState", EmptyState);
})();
// ---- components/src/FullScreenError.jsx
(function () {
var Icon = NS.Icon;
var Logo = NS.Logo;
// Full-screen error (base path mismatch): nothing else loads, so it carries its own wordmark.
function FullScreenError({
  eyebrow = 'Deployment error',
  title,
  children,
  facts,
  hint,
  actions,
  compact = false
}) {
  return /*#__PURE__*/React.createElement("main", {
    role: "alert",
    "aria-labelledby": "fse-title",
    className: 'fse' + (compact ? ' compact' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "fse-in"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 22,
    wordmark: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "fse-h"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ds-eyebrow fse-eb"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-alert",
    size: 13,
    stroke: 2.25
  }), eyebrow), /*#__PURE__*/React.createElement("h1", {
    id: "fse-title",
    className: "fse-t"
  }, title), children ? /*#__PURE__*/React.createElement("p", {
    className: "fse-d"
  }, children) : null), facts, hint, actions ? /*#__PURE__*/React.createElement("div", {
    className: "fse-a"
  }, actions) : null));
}
put("FullScreenError", FullScreenError);
})();
// ---- components/src/Gauge.jsx
(function () {
var Icon = NS.Icon;
const A0 = 135,
  SW = 270,
  HOLD_MS = 2000,
  SHIFT_MS = 280;
const KR = {
  bits: {
    min: 4,
    max: 6,
    start: 6
  },
  bytes: {
    min: 3,
    max: 6,
    start: 5
  }
};
const pt = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
function arc(cx, cy, r, f0, f1) {
  f0 = Math.max(0, Math.min(1, f0));
  f1 = Math.max(f0 + 0.0005, Math.min(1, f1));
  const a0 = A0 + SW * f0,
    a1 = A0 + SW * f1,
    p0 = pt(cx, cy, r, a0),
    p1 = pt(cx, cy, r, a1);
  return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
}
const tickLabel = v => v >= 1e9 ? v / 1e9 + 'G' : v >= 1e6 ? v / 1e6 + 'M' : v >= 1e3 ? v / 1e3 + 'k' : String(v);
const rateLabel = (v, units) => {
  const u = units === 'bytes' ? 'B/s' : 'bit/s';
  const s = v >= 1e9 ? [1e9, 'G'] : v >= 1e6 ? [1e6, 'M'] : v >= 1e3 ? [1e3, 'k'] : [1, ''];
  return v / s[0] + ' ' + s[1] + u;
};
function useReducedMotion() {
  const q = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const [r, setR] = React.useState(q ? q.matches : false);
  React.useEffect(() => {
    if (!q) return;
    const h = e => setR(e.matches);
    q.addEventListener('change', h);
    return () => q.removeEventListener('change', h);
  }, []);
  return r;
}
// Window picker: pure function of the value stream and the clock. The engine never supplies the window.
function useGaugeWindow(value, mode, units, startDecade, onWindowChange) {
  const R = KR[units] || KR.bits;
  const start = startDecade ?? R.start,
    key = units + '|' + start;
  // A new unit or start window applies in the same render (derived), never one stale frame later.
  const [st, setSt] = React.useState({
    key,
    k: start
  });
  const k = st.key === key ? st.k : start;
  const setK = n => setSt({
    key,
    k: n
  });
  const hold = React.useRef({
    zone: 0,
    timer: null
  });
  const clear = () => {
    clearTimeout(hold.current.timer);
    hold.current = {
      zone: 0,
      timer: null
    };
  };
  React.useEffect(() => {
    clear();
    if (st.key !== key) setSt({
      key,
      k: start
    });
  }, [key]);
  React.useEffect(() => {
    if (mode === 'ms' || value == null) {
      clear();
      return;
    }
    const zone = value < Math.pow(10, k + 1) && k > R.min ? -1 : value > Math.pow(10, k + 3) && k < R.max ? 1 : 0;
    if (zone === hold.current.zone) return;
    clear();
    if (zone) hold.current = {
      zone,
      timer: setTimeout(() => {
        hold.current = {
          zone: 0,
          timer: null
        };
        setK(k + zone);
        onWindowChange && onWindowChange(k + zone);
      }, HOLD_MS)
    };
  }, [value, k, mode, units]);
  React.useEffect(() => clear, []);
  return k;
}
// Window shift: tween the decade k over 280 ms, ease-out, in log space (ticks, labels, arc and dot move together).
// prefers-reduced-motion, a unit change or a new start window jumps.
function useTweenK(k, reduce, resetKey) {
  const [kd, setKd] = React.useState(k);
  const cur = React.useRef(k),
    raf = React.useRef(0),
    key = React.useRef(resetKey);
  // First render after a unit, mode or start-window change: draw at the new window at once (no stale frame).
  const fresh = key.current !== resetKey;
  React.useEffect(() => {
    cancelAnimationFrame(raf.current);
    const from = cur.current,
      jump = reduce || key.current !== resetKey || typeof requestAnimationFrame === 'undefined';
    key.current = resetKey;
    if (jump || from === k) {
      cur.current = k;
      setKd(k);
      return;
    }
    const t0 = performance.now();
    const step = now => {
      const f = Math.min(1, (now - t0) / SHIFT_MS),
        v = from + (k - from) * (1 - Math.pow(1 - f, 3));
      cur.current = v;
      setKd(v);
      if (f < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [k, reduce, resetKey]);
  return {
    kd: fresh ? k : kd,
    fresh
  };
}
const TEXT_STATES = {
  idle: 1,
  connecting: 1,
  cancelled: 1,
  error: 1,
  offline: 1
};
const ST_COLOR = {
  cancelled: 'var(--fg-subtle)',
  error: 'var(--danger)',
  offline: 'var(--danger)'
};
// gauge.md — modes (rate, ms) × states (live, countdown, idle, connecting, cancelled, error, offline).
function Gauge({
  size,
  compact = false,
  value,
  mode = 'rate',
  units = 'bits',
  state = 'live',
  startDecade,
  onWindowChange,
  bandLo,
  bandHi,
  peak,
  inner,
  innerLabel,
  innerNote,
  color = 'var(--series-download)',
  eyebrow,
  eyebrowIcon,
  readout,
  unit,
  note,
  sub,
  captionNote,
  title,
  message,
  detail,
  icon,
  action,
  countdownTotal = 3,
  countdownLeft
}) {
  size = size || (compact ? 272 : 300);
  const reduce = useReducedMotion();
  const live = state === 'live',
    cd = state === 'countdown',
    textual = !!TEXT_STATES[state];
  const k = useGaugeWindow(live ? value : null, mode, units, startDecade, onWindowChange);
  const {
    kd,
    fresh
  } = useTweenK(k, reduce, units + '|' + mode + '|' + (startDecade ?? ''));
  const shifting = kd !== k;
  const cx = size / 2,
    cy = size / 2,
    r = size / 2 - 10;
  const lo = mode === 'ms' ? 1 : Math.pow(10, k),
    hi = mode === 'ms' ? 1000 : Math.pow(10, k + 4);
  const dlo = mode === 'ms' ? lo : Math.pow(10, kd),
    dhi = mode === 'ms' ? hi : Math.pow(10, kd + 4);
  const caption = (mode === 'ms' ? 'log scale · 1 – 1000 ms' : 'log scale · ' + rateLabel(lo, units) + ' – ' + rateLabel(hi, units) + ' · auto') + (captionNote ? ' · ' + captionNote : '');
  const L0 = Math.log10(dlo),
    L1 = Math.log10(dhi);
  const f = v => (Math.log10(Math.min(Math.max(v, dlo), dhi)) - L0) / (L1 - L0);
  const ticks = [],
    labels = [];
  for (let d = Math.floor(L0 + 1e-9); d <= Math.ceil(L1 - 1e-9); d++) {
    const base = Math.pow(10, d);
    [1, 2, 5].forEach(m => {
      const v = base * m;
      if (v > dhi * 1.0001 || v < dlo * 0.9999) return;
      const major = m === 1,
        a = A0 + SW * f(v),
        p1 = pt(cx, cy, r - 14, a),
        p2 = pt(cx, cy, r - (major ? 22 : 18), a);
      ticks.push({
        x1: p1[0],
        y1: p1[1],
        x2: p2[0],
        y2: p2[1],
        w: major ? 1.5 : 1,
        o: major ? 1 : 0.6
      });
      if (major && size >= 220) {
        const pl = pt(cx, cy, r - 36, a);
        labels.push({
          x: pl[0],
          y: pl[1] + 4,
          t: mode === 'ms' ? String(v) : tickLabel(v)
        });
      }
    });
  }
  // Countdown: the ring drains linearly; under reduced motion it steps once per second with the number.
  const left = Math.max(0, countdownLeft ?? countdownTotal),
    secs = Math.max(1, Math.ceil(left - 1e-9));
  const cdFrac = Math.max(0.002, (reduce ? secs : left) / countdownTotal);
  const has = value != null && (live || state === 'cancelled'),
    fv = has ? f(value) : 0;
  const dot = has && live ? pt(cx, cy, r, A0 + SW * fv) : null;
  const pk = has && live && peak != null ? [pt(cx, cy, r + 8, A0 + SW * f(peak)), pt(cx, cy, r - 8, A0 + SW * f(peak))] : null;
  // Each sample tweens the arc's length along the ring (stroke-dasharray on a static full-track path, pathLength 1);
  // tweening `d` moved the endpoint along a chord and drew a ring off the dial's centre. Only a window shift and
  // reduced motion drop the transition. A value at the window floor (fv 0) draws nothing.
  const tween = reduce || shifting ? undefined : 'stroke-dasharray var(--dur-base) var(--ease-out)';
  const stc = ST_COLOR[state] || 'var(--fg-subtle)';
  return /*#__PURE__*/React.createElement("div", {
    className: 'gauge' + (compact ? ' compact' : ''),
    style: {
      width: size
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gauge-dial",
    style: {
      width: size,
      height: size
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    "aria-hidden": "true",
    focusable: "false"
  }, /*#__PURE__*/React.createElement("path", {
    d: arc(cx, cy, r, 0, 1),
    style: {
      fill: 'none',
      stroke: 'var(--surface-3)',
      strokeWidth: 10,
      strokeLinecap: 'round'
    }
  }), ticks.map((t, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: t.x1,
    y1: t.y1,
    x2: t.x2,
    y2: t.y2,
    style: {
      stroke: 'var(--fg-faint)',
      strokeWidth: t.w,
      opacity: t.o
    }
  })), cd ? /*#__PURE__*/React.createElement("path", {
    d: arc(cx, cy, r, 0, cdFrac),
    style: {
      fill: 'none',
      stroke: 'var(--primary)',
      strokeWidth: 10,
      strokeLinecap: 'round'
    }
  }) : null, has && live && bandLo != null ? /*#__PURE__*/React.createElement("path", {
    d: arc(cx, cy, r, f(bandLo), f(bandHi)),
    style: {
      fill: 'none',
      stroke: color,
      strokeOpacity: 0.2,
      strokeWidth: 22
    }
  }) : null, has ? /*#__PURE__*/React.createElement("path", {
    d: arc(cx, cy, r, 0, 1),
    pathLength: "1",
    strokeDasharray: fv + ' 1',
    style: {
      fill: 'none',
      stroke: color,
      strokeWidth: 10,
      strokeLinecap: 'round',
      transition: tween
    }
  }) : null, has && inner != null ? /*#__PURE__*/React.createElement("path", {
    d: arc(cx, cy, r - 10, 0, f(inner)),
    style: {
      fill: 'none',
      stroke: 'var(--series-upload)',
      strokeWidth: 4,
      strokeLinecap: 'round'
    }
  }) : null, pk ? /*#__PURE__*/React.createElement("line", {
    x1: pk[0][0],
    y1: pk[0][1],
    x2: pk[1][0],
    y2: pk[1][1],
    style: {
      stroke: 'var(--fg-muted)',
      strokeWidth: 2,
      strokeLinecap: 'round'
    }
  }) : null, dot ? /*#__PURE__*/React.createElement("circle", {
    cx: dot[0],
    cy: dot[1],
    r: "7",
    style: {
      fill: 'var(--surface-2)',
      stroke: color,
      strokeWidth: 3
    }
  }) : null), labels.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    "aria-hidden": "true",
    className: "gauge-tick",
    style: {
      left: l.x,
      top: l.y
    }
  }, l.t)), /*#__PURE__*/React.createElement("div", {
    className: "gauge-rd"
  }, textual ? /*#__PURE__*/React.createElement(React.Fragment, null, icon ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-st-ic",
    style: {
      color: stc
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 22
  })) : null, /*#__PURE__*/React.createElement("span", {
    className: "gauge-title"
  }, title), message ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-msg"
  }, message) : null, detail ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-detail"
  }, detail) : null, action ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-act"
  }, action) : null) : /*#__PURE__*/React.createElement(React.Fragment, null, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-eb",
    style: {
      color: cd ? 'var(--primary-text)' : color
    }
  }, eyebrowIcon ? /*#__PURE__*/React.createElement(Icon, {
    name: eyebrowIcon,
    size: 13,
    stroke: 2.25
  }) : null, eyebrow) : null, /*#__PURE__*/React.createElement("span", {
    className: 'gauge-num' + (cd || value != null ? '' : ' none')
  }, cd ? String(secs) : readout ?? (value != null ? '' : '—')), unit ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-unit"
  }, cd && typeof unit === 'object' ? secs === 1 ? unit[0] : unit[1] : unit) : null, note ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-note"
  }, note) : null, innerLabel ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up",
    size: 12,
    stroke: 2.25
  })), innerLabel) : null))), innerNote ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-inner-note"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up",
    size: 12,
    stroke: 2.25
  })), innerNote) : null, /*#__PURE__*/React.createElement("span", {
    className: "gauge-cap"
  }, caption), sub ? /*#__PURE__*/React.createElement("span", {
    className: "gauge-sub"
  }, sub) : null);
}
put("Gauge", Gauge);
})();
// ---- components/src/StatusPill.jsx
(function () {
var Icon = NS.Icon;
// icon: a glyph in place of the dot (context tags such as "VPN"); dot={false} drops the marker.
function StatusPill({
  tone = 'neutral',
  size = 'md',
  dot = true,
  icon,
  dashed = false,
  children
}) {
  const mark = icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: size === 'sm' ? 11 : 12,
    stroke: 2
  }) : dot ? /*#__PURE__*/React.createElement("span", {
    className: "d",
    "aria-hidden": "true"
  }) : null;
  return /*#__PURE__*/React.createElement("span", {
    className: 'pill ' + tone + (size === 'sm' ? ' sm' : '') + (mark ? '' : ' nodot') + (dashed ? ' dashed' : '')
  }, mark, children);
}
put("StatusPill", StatusPill);
})();
// ---- components/src/LoadCard.jsx
(function () {
var Icon = NS.Icon;
var StatusPill = NS.StatusPill;
// tiles.md LoadCard — grade letter + words (never colour alone) + basis, loaded latency per direction, RPM (optional).
const GRADES = {
  'A+': {
    tone: 'ok',
    text: 'Minimal bufferbloat'
  },
  A: {
    tone: 'ok',
    text: 'Low bufferbloat'
  },
  B: {
    tone: 'ok',
    text: 'Mild bufferbloat'
  },
  C: {
    tone: 'warn',
    text: 'Moderate bufferbloat'
  },
  D: {
    tone: 'warn',
    text: 'High bufferbloat'
  },
  F: {
    tone: 'danger',
    text: 'Severe bufferbloat'
  }
};
const DIR = {
  download: ['arrow-down', 'var(--series-download)'],
  upload: ['arrow-up', 'var(--series-upload)']
};
function GradeBadge({
  grade,
  text,
  ended = false
}) {
  const G = grade ? GRADES[grade] : null;
  const words = text || (G ? G.text : 'Graded after upload');
  return /*#__PURE__*/React.createElement("div", {
    className: "grade"
  }, /*#__PURE__*/React.createElement("span", {
    className: 'grade-l ' + (G ? G.tone : 'none'),
    role: "img",
    "aria-label": G ? 'Bufferbloat grade ' + grade + ', ' + words : ended ? 'Bufferbloat not graded' : 'Bufferbloat grade pending'
  }, grade || '—'), /*#__PURE__*/React.createElement("div", {
    className: "grade-s"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grade-strip",
    "aria-hidden": "true"
  }, Object.keys(GRADES).map(g => /*#__PURE__*/React.createElement("span", {
    key: g,
    className: g === grade ? 'on ' + GRADES[g].tone : undefined
  }, g))), /*#__PURE__*/React.createElement("span", {
    className: "grade-t"
  }, words)));
}
function NumU({
  value,
  unit,
  live,
  uncertain
}) {
  const none = value == null || value === '—';
  return /*#__PURE__*/React.createElement("span", {
    className: 'num-u' + (none ? ' none' : live ? ' live' : uncertain ? ' uncertain' : '')
  }, none ? '—' : value, !none && unit ? /*#__PURE__*/React.createElement("span", {
    className: "u"
  }, unit) : null);
}
function LoadCard({
  grade,
  gradeText,
  ended = false,
  basis,
  rows = [],
  responsiveness,
  compact = false,
  className,
  style
}) {
  const r = responsiveness;
  // A region named "Bufferbloat" (i18n-a11y.md §2); the visible title stays the small caps label, not a heading.
  return /*#__PURE__*/React.createElement("section", {
    "aria-label": "Bufferbloat",
    className: 'card tile load' + (compact ? ' compact' : '') + (className ? ' ' + className : ''),
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    className: "load-g"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ds-eyebrow"
  }, "Bufferbloat"), /*#__PURE__*/React.createElement(GradeBadge, {
    grade: grade,
    text: gradeText,
    ended: ended
  }), basis ? /*#__PURE__*/React.createElement("span", {
    className: "grade-b"
  }, basis) : null), /*#__PURE__*/React.createElement("div", {
    className: "load-r"
  }, rows.map((x, i) => /*#__PURE__*/React.createElement("div", {
    className: "lrow",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic",
    style: {
      color: DIR[x.dir][1]
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: DIR[x.dir][0],
    size: 14,
    stroke: 2
  })), /*#__PURE__*/React.createElement("div", {
    className: "lb"
  }, /*#__PURE__*/React.createElement("span", null, x.label), /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, x.sub)), /*#__PURE__*/React.createElement(NumU, {
    value: x.value,
    unit: "ms",
    live: x.live
  }))), r ? /*#__PURE__*/React.createElement("div", {
    className: "rpm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rpm-h"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic",
    style: {
      color: 'var(--fg-subtle)',
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gauge",
    size: 14,
    stroke: 2
  })), /*#__PURE__*/React.createElement("div", {
    className: "lb"
  }, /*#__PURE__*/React.createElement("span", null, "HTTP loaded responsiveness \u2014 connection sharing not verifiable"), r.note ? /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, r.note) : null), /*#__PURE__*/React.createElement("div", {
    className: "tags"
  }, r.tag ? /*#__PURE__*/React.createElement(StatusPill, {
    size: "sm",
    tone: "warn"
  }, r.tag) : null, r.protocol ? /*#__PURE__*/React.createElement("span", {
    className: "proto"
  }, r.protocol) : null)), /*#__PURE__*/React.createElement("div", {
    className: "rpm-d"
  }, (r.dirs || []).map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "sr-only"
  }, d.dir === 'upload' ? 'Upload ' : 'Download '), /*#__PURE__*/React.createElement("span", {
    className: "ic",
    "aria-hidden": "true",
    style: {
      color: DIR[d.dir][1]
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: DIR[d.dir][0],
    size: 12,
    stroke: 2.25
  })), d.value != null ? /*#__PURE__*/React.createElement(NumU, {
    value: d.value,
    unit: "RPM",
    uncertain: d.uncertain
  }) : /*#__PURE__*/React.createElement("span", {
    className: "txt"
  }, d.text || '—'), d.detail ? /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, d.detail) : null)))) : null));
}
put("GRADES", GRADES);
put("GradeBadge", GradeBadge);
put("LoadCard", LoadCard);
})();
// ---- components/src/GradeLetter.jsx
(function () {
var GRADES = NS.GRADES;
// GradeLetter — the bufferbloat grade as a small tinted letter (History rows and cards). The full GradeBadge
// (letter, strip and words) is for the result itself; this one is for lists. Named "Grade B · Mild bufferbloat".
function GradeLetter({
  grade
}) {
  const G = grade ? GRADES[grade] : null;
  const name = G ? 'Grade ' + grade + ' · ' + G.text : 'No grade';
  return /*#__PURE__*/React.createElement("span", {
    className: 'grade-m ' + (G ? G.tone : 'none'),
    role: "img",
    "aria-label": name,
    title: name
  }, grade || '—');
}
put("GradeLetter", GradeLetter);
})();
// ---- components/src/Input.jsx
(function () {
var Icon = NS.Icon;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
function Input({
  icon,
  suffix,
  mono = false,
  size = 'md',
  invalid = false,
  error,
  label,
  className,
  style,
  ...rest
}) {
  const shell = /*#__PURE__*/React.createElement("div", {
    className: cx('input', mono && 'mono', size === 'sm' && 'sm', (invalid || error) && 'invalid', className),
    style: style
  }, icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: size === 'sm' ? 13 : 15
  }) : null, /*#__PURE__*/React.createElement("input", _extends({
    "aria-invalid": invalid || !!error || undefined
  }, rest)), suffix ? /*#__PURE__*/React.createElement("span", {
    className: "sfx"
  }, suffix) : null);
  if (!label && !error) return shell;
  return /*#__PURE__*/React.createElement("label", {
    className: "field"
  }, label ? /*#__PURE__*/React.createElement("span", {
    className: "field-l"
  }, label) : null, shell, error ? /*#__PURE__*/React.createElement("span", {
    className: "fmsg"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-alert",
    size: 12
  }), error) : null);
}
// Inline field error, linked from its input with aria-describedby (the input keeps focus; Tab leaves as usual).
function FieldError({
  id,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "fmsg",
    id: id,
    style: style
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-alert",
    size: 12
  }), children);
}
put("Input", Input);
put("FieldError", FieldError);
})();
// ---- components/src/Link.jsx
(function () {
var Icon = NS.Icon;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Link({
  href = '#',
  icon,
  external = false,
  children,
  className,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    className: 'link' + (className ? ' ' + className : '')
  }, rest), icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 13
  }) : null, children, external ? /*#__PURE__*/React.createElement(Icon, {
    name: "external-link",
    size: 12
  }) : null);
}
put("Link", Link);
})();
// ---- components/src/LiveRegion.jsx
(function () {
// The one place a screen's spoken status lives: visually hidden, polite, not the 10 Hz readout.
function LiveRegion({
  message,
  assertive = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "sr-only",
    role: assertive ? 'alert' : 'status',
    "aria-live": assertive ? 'assertive' : 'polite',
    "aria-atomic": "true"
  }, message || '');
}
put("LiveRegion", LiveRegion);
})();
// ---- components/src/Popover.jsx
(function () {
var Icon = NS.Icon;
var useModal = NS.useModal;
var useDismiss = NS.useDismiss;
// Floating panel anchored under its trigger (export menu, date range). role "menu" or "dialog"; named by label.
// Escape and a click outside call onClose. Non-modal by default; `modal` (menus) makes the page inert and traps focus.
// Slides an open floating panel horizontally so it stays at least --space-4 inside the screen's edges.
function useKeepInView(ref, open) {
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    const fit = () => {
      el.style.setProperty('--shift-x', '0px');
      const r = el.getBoundingClientRect(),
        vw = document.documentElement.clientWidth;
      const gap = parseFloat(getComputedStyle(el).getPropertyValue('--space-4')) || 16;
      const dx = r.left < gap ? gap - r.left : r.right > vw - gap ? Math.max(gap - r.left, vw - gap - r.right) : 0;
      el.style.setProperty('--shift-x', Math.round(dx) + 'px');
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [open]);
}
function Popover({
  trigger,
  open = false,
  role = 'dialog',
  label,
  width = 300,
  align = 'end',
  modal = false,
  onClose,
  children
}) {
  const ref = React.useRef(null),
    wrap = React.useRef(null);
  useModal(ref, open && modal, {
    onOutside: onClose
  });
  useDismiss(wrap, open && !modal, onClose);
  useKeepInView(ref, open);
  return /*#__PURE__*/React.createElement("span", {
    ref: wrap,
    className: "pop-wrap",
    onKeyDown: e => {
      if (e.key === 'Escape' && open && onClose) {
        e.stopPropagation();
        onClose();
      }
    }
  }, trigger, open ? /*#__PURE__*/React.createElement("div", {
    ref: ref,
    role: role,
    "aria-label": label,
    "aria-modal": modal && role === 'dialog' ? 'true' : undefined,
    className: 'pop' + (align === 'start' ? ' start' : ''),
    style: {
      width
    }
  }, children) : null);
}
// Single-choice rows (role="radio") with an optional mono count and a check on the selected row.
function OptionRows({
  label,
  options = [],
  selected,
  onSelect
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    "aria-label": label,
    className: "optrows"
  }, options.map(o => {
    const on = o.value === selected;
    return /*#__PURE__*/React.createElement("button", {
      key: o.value,
      type: "button",
      role: "radio",
      "aria-checked": on,
      className: "menu-item",
      onClick: () => onSelect && onSelect(o.value)
    }, /*#__PURE__*/React.createElement("span", {
      className: "lb"
    }, o.label), o.meta != null ? /*#__PURE__*/React.createElement("span", {
      className: "mt"
    }, o.meta) : null, /*#__PURE__*/React.createElement("span", {
      className: "ck"
    }, on ? /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 14,
      stroke: 2.25
    }) : null));
  }));
}
// Popover parts: a hairline between sections, and the button row at the bottom of a dialog popover.
function PopoverSeparator() {
  return /*#__PURE__*/React.createElement("div", {
    role: "separator",
    className: "pop-sep"
  });
}
function PopoverFooter({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "pop-foot"
  }, children);
}
put("useKeepInView", useKeepInView);
put("Popover", Popover);
put("OptionRows", OptionRows);
put("PopoverSeparator", PopoverSeparator);
put("PopoverFooter", PopoverFooter);
})();
// ---- components/src/Menu.jsx
(function () {
var Icon = NS.Icon;
var useModal = NS.useModal;
var useKeepInView = NS.useKeepInView;
// Menu button + menu of single-choice (menuitemradio) or action (menuitem) rows. Modal while open
// (i18n-a11y.md §2): page inert, focus in the menu; Escape, a choice or a click outside closes it.
function Menu({
  label,
  value,
  icon,
  hint,
  options = [],
  selected,
  onSelect,
  open: openProp,
  onOpenChange,
  align = 'start',
  placement = 'bottom',
  footer,
  trigger,
  style
}) {
  const [openState, setOpenState] = React.useState(false);
  const open = openProp ?? openState;
  const setOpen = o => {
    if (openProp == null) setOpenState(o);
    onOpenChange && onOpenChange(o);
  };
  const btn = React.useRef(null),
    wrap = React.useRef(null),
    menu = React.useRef(null);
  useModal(menu, open, {
    onOutside: () => setOpen(false)
  });
  useKeepInView(menu, open);
  // After the menu unmounts and the page is no longer inert.
  const focusTrigger = () => setTimeout(() => {
    const b = btn.current || wrap.current && wrap.current.querySelector('button, a[href]');
    b && b.focus();
  }, 0);
  const close = () => {
    setOpen(false);
    focusTrigger();
  };
  const radio = selected !== undefined;
  const name = label + (value != null ? ': ' + value : '') + (hint ? ', ' + hint : '');
  return /*#__PURE__*/React.createElement("span", {
    ref: wrap,
    className: "menu-wrap",
    style: style,
    onKeyDown: e => {
      if (e.key === 'Escape' && open) {
        e.stopPropagation();
        close();
      }
    }
  }, trigger ? React.cloneElement(trigger, {
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    onClick: () => setOpen(!open)
  }) : /*#__PURE__*/React.createElement("button", {
    ref: btn,
    type: "button",
    className: "menu-trigger",
    "aria-haspopup": "menu",
    "aria-expanded": open,
    "aria-label": name,
    onClick: () => setOpen(!open)
  }, icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 12,
    stroke: 2
  }) : null, value, /*#__PURE__*/React.createElement("span", {
    className: "chev"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 12,
    stroke: 2
  }))), hint && !trigger ? /*#__PURE__*/React.createElement("span", {
    className: "menu-hint",
    "aria-hidden": "true"
  }, hint) : null, open ? /*#__PURE__*/React.createElement("div", {
    ref: menu,
    role: "menu",
    "aria-label": label,
    className: 'menu' + (align === 'end' ? ' end' : '') + (placement === 'top' ? ' up' : '')
  }, options.map(o => {
    const on = radio && o.value === selected;
    return /*#__PURE__*/React.createElement("button", {
      key: o.value,
      type: "button",
      role: radio ? 'menuitemradio' : 'menuitem',
      "aria-checked": radio ? on : undefined,
      className: 'menu-item' + (o.danger ? ' danger' : ''),
      onClick: () => {
        onSelect && onSelect(o.value);
        if (!o.keepOpen) close();
      }
    }, o.icon ? /*#__PURE__*/React.createElement("span", {
      className: "ic"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: o.icon,
      size: 14
    })) : null, /*#__PURE__*/React.createElement("span", {
      className: "lb"
    }, o.label), on ? /*#__PURE__*/React.createElement("span", {
      className: "ck"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 14,
      stroke: 2
    })) : null);
  }), footer ? /*#__PURE__*/React.createElement("div", {
    className: "menu-foot"
  }, footer) : null) : null);
}
put("Menu", Menu);
})();
// ---- components/src/MetaList.jsx
(function () {
var Icon = NS.Icon;
// Label / value rows. Values are mono; "—" renders in --fg-subtle.
function MetaList({
  rows = [],
  columns = 1,
  title,
  compact = false,
  facts = false,
  className,
  style
}) {
  const list = /*#__PURE__*/React.createElement("dl", {
    className: 'mlist' + (facts ? ' facts' : ''),
    style: columns > 1 ? {
      gridTemplateColumns: 'repeat(' + columns + ', minmax(0, 1fr))'
    } : undefined
  }, rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    className: "mrow",
    key: r.key || i
  }, r.icon ? /*#__PURE__*/React.createElement("span", {
    className: "ic",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.icon,
    size: 15
  })) : null, /*#__PURE__*/React.createElement("dt", {
    className: "lb"
  }, /*#__PURE__*/React.createElement("span", null, r.label), r.sub ? /*#__PURE__*/React.createElement("span", {
    className: "sub"
  }, r.sub) : null), /*#__PURE__*/React.createElement("dd", {
    className: 'val' + (r.value == null || r.value === '—' ? ' empty' : '') + (r.tone === 'danger' ? ' danger' : '')
  }, r.value ?? '—'))));
  if (!title) return list;
  return /*#__PURE__*/React.createElement("div", {
    className: 'card tile' + (compact ? ' compact' : '') + (className ? ' ' + className : ''),
    style: style
  }, /*#__PURE__*/React.createElement("span", {
    className: "ds-eyebrow"
  }, title), list);
}
// One labelled value in a horizontal strip (connection info): eyebrow label, mono value, subtle qualifier.
function Stat({
  label,
  value,
  sub,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ds-eyebrow"
  }, label), children || /*#__PURE__*/React.createElement("span", {
    className: "stat-v"
  }, value, sub ? /*#__PURE__*/React.createElement("span", {
    className: "stat-s"
  }, sub) : null));
}
put("MetaList", MetaList);
put("Stat", Stat);
})();
// ---- components/src/MetricTile.jsx
(function () {
var Icon = NS.Icon;
var StatusPill = NS.StatusPill;
// tiles.md — the number always ships with its qualifier; some states never show a number.
const NO_NUMBER = {
  empty: 1,
  'warming-up': 1,
  error: 1,
  'insufficient-data': 1,
  skipped: 1
};
const TAG = {
  live: ['info', 'Live'],
  'warming-up': ['info', 'Live'],
  partial: ['warn', 'Partial'],
  'insufficient-data': ['warn', 'Insufficient data'],
  'low-confidence': ['warn', 'Low confidence'],
  error: ['danger', 'Error']
};
const Q = {
  partial: 'warn',
  'insufficient-data': 'warn',
  'low-confidence': 'warn',
  error: 'danger'
};
const WORD = {
  partial: 'partial',
  'insufficient-data': 'insufficient data',
  'low-confidence': 'low confidence',
  skipped: 'skipped',
  error: 'error'
};
function MetricTile({
  label,
  icon,
  accent,
  value,
  unit,
  note,
  notes,
  state = 'done',
  tag,
  compact = false,
  className,
  style
}) {
  const none = NO_NUMBER[state] || value == null;
  const t = TAG[state];
  const q = note ?? WORD[state] ?? '';
  return /*#__PURE__*/React.createElement("div", {
    className: 'card tile' + (compact ? ' compact' : '') + (className ? ' ' + className : ''),
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    className: "tile-h"
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "ic",
    style: accent ? {
      color: accent
    } : undefined
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14,
    stroke: 2
  })) : null, /*#__PURE__*/React.createElement("span", {
    className: "ds-eyebrow"
  }, label), t || tag ? /*#__PURE__*/React.createElement(StatusPill, {
    size: "sm",
    tone: t ? t[0] : 'neutral'
  }, tag || t[1]) : null), /*#__PURE__*/React.createElement("div", {
    className: "tile-v"
  }, state === 'warming-up' ? /*#__PURE__*/React.createElement("span", {
    className: "w"
  }, "warming up") : /*#__PURE__*/React.createElement("span", {
    className: 'n' + (none ? ' none' : '')
  }, none ? '—' : value), !none && unit ? /*#__PURE__*/React.createElement("span", {
    className: "u"
  }, unit) : null), /*#__PURE__*/React.createElement("span", {
    className: 'tile-q' + (Q[state] ? ' ' + Q[state] : '')
  }, q), (notes || []).map((x, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "tile-q"
  }, x)));
}
put("MetricTile", MetricTile);
})();
// ---- components/src/Nav.jsx
(function () {
var AppHeader = NS.AppHeader;
var TabBar = NS.TabBar;
/* Nav — the app's navigation, extracted from the BitGauge web UI kit (ui_kits/app/Nav.jsx and the ThemeSync helper
 * of ui_kits/app/Prototype.jsx). It composes AppHeader / TabBar with app state read from the BGPrefs context, so a
 * screen passes only where it is (`active`) and the server status. Variants: "top" (desktop header), "mobile-top"
 * (compact header), "mobile-bottom" (the TabBar alone) and "mobile-dock" (the TabBar docked to the bottom of the
 * viewport with a --tabbar-h spacer in the page flow — what every screen's narrow layout ends with).
 * ThemeSync mirrors the active theme onto <html> so content outside the app wrapper (scrollbars, panels) follows it.
 * Server name, host, theme and the navigation items come from the provider; nothing here defaults to sample data. */

const BGPrefs = React.createContext({
  theme: 'system',
  server: null,
  host: ''
});
const NAV_ITEMS = [{
  key: 'test',
  label: 'Test',
  icon: 'gauge'
}, {
  key: 'history',
  label: 'History',
  icon: 'history'
}, {
  key: 'settings',
  label: 'Settings',
  icon: 'sliders'
}, {
  key: 'about',
  label: 'About',
  icon: 'info'
}];
function Nav({
  variant = 'top',
  active = 'test',
  status = 'connected'
}) {
  const p = React.useContext(BGPrefs);
  const items = NAV_ITEMS;
  const st = status === 'offline' || status === 'unreachable' ? 'unreachable' : 'connected';
  if (variant === 'mobile-bottom') return /*#__PURE__*/React.createElement(TabBar, {
    items: items,
    active: active
  });
  if (variant === 'mobile-dock') return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      height: "var(--tabbar-h)",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      left: "0",
      right: "0",
      bottom: "0",
      zIndex: "var(--z-nav)"
    }
  }, /*#__PURE__*/React.createElement(TabBar, {
    items: items,
    active: active
  })));
  return /*#__PURE__*/React.createElement(AppHeader, {
    compact: variant === 'mobile-top',
    server: p.server,
    host: p.host,
    status: st,
    items: items,
    active: active,
    theme: p.theme
  });
}
function ThemeSync({
  theme
}) {
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  return null;
}
put("BGPrefs", BGPrefs);
put("NAV_ITEMS", NAV_ITEMS);
put("Nav", Nav);
put("ThemeSync", ThemeSync);
})();
// ---- components/src/Notice.jsx
(function () {
var Icon = NS.Icon;
const DEF = {
  info: 'info',
  warn: 'triangle-alert',
  danger: 'circle-x',
  ok: 'circle-check',
  neutral: 'circle-minus'
};
function Notice({
  tone = 'info',
  icon,
  title,
  children,
  actions,
  live = true,
  attached = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'signal ' + tone + (attached ? ' attached' : ''),
    role: tone === 'danger' ? 'alert' : live ? 'status' : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon || DEF[tone],
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    className: "body"
  }, /*#__PURE__*/React.createElement("span", {
    className: "st"
  }, title), children ? /*#__PURE__*/React.createElement("span", {
    className: "sd"
  }, children) : null), actions ? /*#__PURE__*/React.createElement("div", {
    className: "sa"
  }, actions) : null);
}
put("Notice", Notice);
})();
// ---- components/src/PhaseChart.jsx
(function () {
var Icon = NS.Icon;
var chartGeometry = NS.chartGeometry;
var placeTopLabels = NS.placeTopLabels;
var useLabelMetrics = NS.useLabelMetrics;
// charts.md — Result-detail per-phase chart: stored series with null gaps, warm-up as a hatched excluded interval,
// event chips, latency under load dashed on its own axis, and the Chart / table toggle. A region named by its title heading.
let pcN = 0;
function PhaseChart({
  title,
  headingLevel = 2,
  icon,
  color,
  meta,
  summary,
  pts = [],
  lat,
  xMax,
  ms = false,
  xStep,
  xLabel,
  units = 'bits',
  width,
  height = 170,
  warmup,
  marks = [],
  gapLabel = 'No known data',
  view = 'chart',
  onViewChange,
  className,
  style,
  children
}) {
  const [hid] = React.useState(() => 'bg-pc-' + ++pcN),
    HTag = 'h' + Math.min(6, Math.max(1, headingLevel));
  const lbRef = React.useRef(null),
    lm = useLabelMetrics(lbRef, {
      ev: '.chip-ev'
    });
  const known = pts.filter(p => p[1] != null),
    latK = lat ? lat.filter(p => p[1] != null) : null;
  const top = (() => {
    const n = known.length ? Math.max(...known.map(p => p[1])) * 1.08 : 1;
    const e = Math.pow(10, Math.floor(Math.log10(n)));
    for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * e >= n) return m * e;
    return 10 * e;
  })();
  const g = chartGeometry({
    units,
    w: width,
    h: height,
    xMax,
    yMax: top,
    ms,
    xStep,
    xLabel,
    series: [{
      pts: known.length ? known : [[0, 0]],
      color
    }],
    lat: latK
  });
  const X = t => g.pl + (g.pr - g.pl) * t / xMax,
    Y = v => g.pb - (g.pb - g.pt) * v / top;
  const path = s => s.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('');
  // A gap spans exactly its null cells; the series before it holds its last value to the gap start.
  const S = [],
    gaps = [];
  let cur = [],
    g0 = null;
  pts.forEach(p => {
    if (p[1] == null) {
      if (g0 == null) {
        g0 = p[0];
        if (cur.length) {
          cur.push([p[0], cur[cur.length - 1][1]]);
          S.push(cur);
          cur = [];
        }
      }
    } else {
      if (g0 != null) {
        gaps.push([g0, p[0]]);
        g0 = null;
      }
      cur.push(p);
    }
  });
  if (cur.length) S.push(cur);
  // Event chips follow Chart's top-row rules (placeTopLabels): right of their line by preference, the left when that
  // crosses another chip or leaves the plot, else a further row. Rows are --chart-label-row apart, or a chip's height
  // when that is taller, so stacked chips never touch.
  const cw = m => lm.w['ev|' + m.label] || m.label.length * 6 + 22,
    chH = Math.max(0, ...marks.map(m => lm.h['ev|' + m.label] || 16));
  const pitch = Math.max(lm.row, chH + lm.gap / 2);
  const pos = placeTopLabels(marks.map(m => ({
    x: X(m.t),
    w: cw(m),
    side: 'right'
  })), {
    gap: lm.gap,
    pl: g.pl,
    pr: g.pr
  });
  const chips = marks.map((m, i) => {
    const x = X(m.t),
      q = pos[i];
    return Object.assign({
      x,
      lx: q.right ? x + lm.gap : x - lm.gap,
      ly: g.pt + 2 + (q.r - 1) * pitch,
      left: !q.right
    }, m);
  });
  const H = g.pb - g.pt;
  return /*#__PURE__*/React.createElement("section", {
    className: 'card pchart' + (className ? ' ' + className : ''),
    style: style,
    "aria-labelledby": hid
  }, /*#__PURE__*/React.createElement("div", {
    className: "pchart-h"
  }, /*#__PURE__*/React.createElement(HTag, {
    className: "t",
    id: hid
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic",
    style: {
      color
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14,
    stroke: 2
  })), title), meta ? /*#__PURE__*/React.createElement("span", {
    className: "meta"
  }, meta) : null, lat && view === 'chart' ? /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sw"
  }), "Latency under load") : null, /*#__PURE__*/React.createElement("div", {
    className: "seg seg-sm",
    role: "radiogroup",
    "aria-label": title + ' view'
  }, ['chart', 'table'].map(k => /*#__PURE__*/React.createElement("button", {
    key: k,
    type: "button",
    role: "radio",
    "aria-checked": view === k,
    className: 'seg-btn' + (view === k ? ' on' : ''),
    onClick: () => onViewChange && onViewChange(k)
  }, k === 'chart' ? 'Chart' : 'Table')))), view === 'chart' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "chart-plot",
    style: {
      alignSelf: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    role: "img",
    "aria-label": title + ' chart' + (summary ? ': ' + summary : '')
  }, g.grid.map((l, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: l.x1,
    y1: l.y,
    x2: l.x2,
    y2: l.y,
    className: "grid"
  })), S.map((s, i) => {
    const l = path(s);
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("path", {
      d: l + 'L' + X(s[s.length - 1][0]).toFixed(1) + ' ' + g.pb + 'L' + X(s[0][0]).toFixed(1) + ' ' + g.pb + 'Z',
      style: {
        fill: color,
        fillOpacity: 0.1
      }
    }), /*#__PURE__*/React.createElement("path", {
      d: l,
      style: {
        fill: 'none',
        stroke: color,
        strokeWidth: 1.5,
        strokeLinejoin: 'round'
      }
    }));
  }), g.lat ? /*#__PURE__*/React.createElement("path", {
    d: g.lat.line,
    className: "lat"
  }) : null, chips.map((m, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: m.x,
    y1: g.pt,
    x2: m.x,
    y2: g.pb,
    className: "mark",
    style: {
      stroke: m.c
    }
  }))), /*#__PURE__*/React.createElement("div", {
    ref: lbRef,
    className: "chart-lb",
    "aria-hidden": "true"
  }, warmup ? /*#__PURE__*/React.createElement("span", {
    className: "hatch",
    style: {
      left: g.pl,
      top: g.pt,
      width: Math.max(2, X(warmup.t1) - g.pl),
      height: H
    }
  }) : null, gaps.map(([a, b], i) => /*#__PURE__*/React.createElement("span", {
    key: 'g' + i,
    className: "gap",
    style: {
      left: X(a),
      top: g.pt,
      width: X(b) - X(a),
      height: H
    }
  })), g.grid.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 'y' + i,
    className: "y",
    style: {
      left: l.lx,
      top: l.ly
    }
  }, l.t)), g.xt.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 'x' + i,
    className: "x",
    style: {
      left: l.x,
      top: l.y
    }
  }, l.t)), g.lat ? g.lat.ticks.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: 't' + i,
    className: "lt",
    style: {
      left: l.x,
      top: l.y
    }
  }, l.t)) : null, chips.map((m, i) => /*#__PURE__*/React.createElement("span", {
    key: 'c' + i,
    className: 'chip-ev' + (m.left ? ' left' : ''),
    style: {
      left: m.lx,
      top: m.ly,
      borderColor: m.bd,
      color: m.fg
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: m.icon,
    size: 10,
    stroke: 2.25
  }), m.label)))), warmup || gaps.length ? /*#__PURE__*/React.createElement("div", {
    className: "pchart-k"
  }, warmup ? /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "sw hatch"
  }), warmup.label) : null, gaps.length ? /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "sw gap"
  }), gapLabel) : null) : null) : children);
}
put("PhaseChart", PhaseChart);
})();
// ---- components/src/PhaseStep.jsx
(function () {
var Icon = NS.Icon;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// phase-indicator.md — icon + "state · detail" carry the state, never colour alone.
const ST = {
  pending: {
    icon: 'circle-dashed',
    c: 'var(--fg-subtle)'
  },
  done: {
    icon: 'circle-check',
    c: 'var(--ok)'
  },
  failed: {
    icon: 'circle-x',
    c: 'var(--danger)'
  },
  cancelled: {
    icon: 'circle-minus',
    c: 'var(--fg-subtle)'
  },
  skipped: {
    icon: 'circle-minus',
    c: 'var(--fg-subtle)'
  },
  capped: {
    icon: 'triangle-alert',
    c: 'var(--fg-subtle)'
  }
};
const DIR = {
  download: {
    icon: 'arrow-down',
    c: 'var(--series-download)'
  },
  upload: {
    icon: 'arrow-up',
    c: 'var(--series-upload)'
  },
  latency: {
    icon: 'activity',
    c: 'var(--series-latency)'
  }
};
const NAME = {
  latency: 'Idle latency',
  download: 'Download',
  upload: 'Upload'
};
const BAR = {
  failed: 'var(--danger)',
  capped: 'var(--fg-subtle)',
  cancelled: 'var(--fg-subtle)'
};
function PhaseStep({
  phase = 'download',
  label,
  state = 'pending',
  progress = 0,
  detail,
  stacked = false,
  as = 'div'
}) {
  const s = state === 'active' ? DIR[phase] : ST[state];
  const fill = state === 'pending' || state === 'skipped' ? 0 : state === 'done' ? 1 : Math.max(0, Math.min(1, progress));
  const T = as;
  return /*#__PURE__*/React.createElement(T, {
    className: 'ph' + (stacked ? ' stacked' : ''),
    "aria-current": state === 'active' ? 'step' : undefined
  }, /*#__PURE__*/React.createElement("div", {
    className: "ph-r"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ic",
    style: {
      color: s.c
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    className: "nm"
  }, label || NAME[phase]), /*#__PURE__*/React.createElement("span", {
    className: "mt"
  }, state, detail ? ' · ' + detail : '')), /*#__PURE__*/React.createElement("div", {
    className: "ph-bar",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: Math.round(fill * 100) + '%',
      background: BAR[state] || DIR[phase].c
    }
  })));
}
function PhaseIndicator({
  steps = [],
  compact = false
}) {
  return /*#__PURE__*/React.createElement("ol", {
    className: 'phases' + (compact ? ' compact' : ''),
    "aria-label": "Test phases",
    style: {
      gridTemplateColumns: 'repeat(' + Math.max(1, steps.length) + ', minmax(0, 1fr))'
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement(PhaseStep, _extends({
    key: s.phase + i
  }, s, {
    stacked: compact,
    as: "li"
  }))));
}
put("PhaseStep", PhaseStep);
put("PhaseIndicator", PhaseIndicator);
})();
// ---- components/src/ProgressBar.jsx
(function () {
// ProgressBar — a determinate bar (import progress). Looks: `.ph-bar` (measurement stylesheet), the PhaseStep track.
// value of max; color is the fill (default --primary). Named by label.
function ProgressBar({
  value = 0,
  max = 100,
  label,
  color = 'var(--primary)',
  style
}) {
  const pct = Math.max(0, Math.min(100, max ? value / max * 100 : 0));
  return /*#__PURE__*/React.createElement("span", {
    role: "progressbar",
    "aria-label": label,
    "aria-valuemin": "0",
    "aria-valuemax": max,
    "aria-valuenow": value,
    className: "ph-bar",
    style: {
      display: 'block',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: Math.round(pct) + '%',
      background: color
    }
  }));
}
put("ProgressBar", ProgressBar);
})();
// ---- components/src/StatusBadge.jsx
(function () {
var Icon = NS.Icon;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEF = {
  ok: 'circle-check',
  warn: 'triangle-alert',
  danger: 'circle-x',
  info: 'info',
  neutral: 'circle-dashed'
};
function StatusBadge({
  tone = 'neutral',
  icon,
  size = 'md',
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: 'sbadge ' + tone + (size === 'sm' ? ' sm' : '')
  }, rest), /*#__PURE__*/React.createElement(Icon, {
    name: icon || DEF[tone],
    size: size === 'sm' ? 12 : 13,
    stroke: 2
  }), children);
}
put("StatusBadge", StatusBadge);
})();
// ---- components/src/QualityList.jsx
(function () {
var Icon = NS.Icon;
var StatusBadge = NS.StatusBadge;
// tiles.md QualityList — band name + icon, never colour alone.
const QUALITY = {
  Great: {
    tone: 'ok',
    icon: 'circle-check'
  },
  Good: {
    tone: 'ok',
    icon: 'check'
  },
  Average: {
    tone: 'warn',
    icon: 'circle-minus'
  },
  Poor: {
    tone: 'warn',
    icon: 'circle-alert'
  },
  Bad: {
    tone: 'danger',
    icon: 'circle-x'
  }
};
const ROWS = [['Streaming', 'tv'], ['Gaming', 'gamepad'], ['Video calls', 'video']];
function QualityList({
  bands = [],
  missing = [],
  basis,
  compact = false,
  className,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'card tile qlist' + (compact ? ' compact' : '') + (className ? ' ' + className : ''),
    style: style
  }, /*#__PURE__*/React.createElement("span", {
    className: "ds-eyebrow"
  }, "Good for", basis ? /*#__PURE__*/React.createElement("span", {
    className: "chip sm"
  }, basis) : null), ROWS.map(([label, icon], i) => {
    const b = bands[i];
    const Q = b ? QUALITY[b] : null;
    return /*#__PURE__*/React.createElement("div", {
      className: "qrow",
      key: label
    }, /*#__PURE__*/React.createElement("span", {
      className: "ic"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 16
    })), /*#__PURE__*/React.createElement("span", {
      className: "lb"
    }, label), Q ? /*#__PURE__*/React.createElement(StatusBadge, {
      tone: Q.tone,
      icon: Q.icon
    }, b) : /*#__PURE__*/React.createElement("span", {
      className: "none"
    }, (Array.isArray(missing) ? missing[i] : missing) || '—'));
  }), /*#__PURE__*/React.createElement("span", {
    className: "foot"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 12
  }), "Upper bound: packet loss is not measured"));
}
put("QUALITY", QUALITY);
put("QualityList", QualityList);
})();
// ---- components/src/SaveBar.jsx
(function () {
var Icon = NS.Icon;
var Chip = NS.Chip;
const ST = {
  saved: ['circle-check', 'ok'],
  kept: ['circle-check', 'ok'],
  complete: ['circle-check', 'ok'],
  unsaved: ['circle-minus', 'muted']
};
function SaveBar({
  status = 'saved',
  title,
  time,
  message,
  label,
  actions
}) {
  const s = ST[status] || ST.saved;
  return /*#__PURE__*/React.createElement("section", {
    className: "card savebar",
    "aria-label": "Result status"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sb-st",
    role: "status"
  }, /*#__PURE__*/React.createElement("span", {
    className: 'ic ' + s[1]
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s[0],
    size: 16
  })), title, time ? /*#__PURE__*/React.createElement("span", {
    className: "tm"
  }, time) : null), message ? /*#__PURE__*/React.createElement("span", {
    className: "sb-msg"
  }, message) : null, label ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("label", {
    className: "input sb-in"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "tag",
    size: 14
  }), /*#__PURE__*/React.createElement("input", {
    "aria-label": "Result label",
    value: label.value || '',
    placeholder: label.placeholder || 'Add a label, e.g. Home Wi-Fi',
    onChange: label.onChange
  })), label.suggestions && label.suggestions.length ? /*#__PURE__*/React.createElement("div", {
    className: "sb-chips",
    role: "group",
    "aria-label": "Suggested labels"
  }, label.suggestions.map(c => /*#__PURE__*/React.createElement(Chip, {
    key: c,
    size: "sm",
    onClick: () => label.onSuggest && label.onSuggest(c)
  }, c))) : null) : null, actions ? /*#__PURE__*/React.createElement("div", {
    className: "sb-act"
  }, actions) : null);
}
put("SaveBar", SaveBar);
})();
// ---- components/src/Select.jsx
(function () {
var Icon = NS.Icon;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Select — combobox button in the Input shell (36 px; sm 28) whose listbox opens on demand (Reka UI Select).
// Options: strings or { value, label }. Controlled with value, or uncontrolled from defaultValue.
// onValueChange(value); onChange gets { target: { value } } so native-style handlers keep working.
function Select({
  icon,
  options = [],
  size = 'md',
  mono = false,
  className,
  style,
  value,
  defaultValue,
  onChange,
  onValueChange,
  disabled = false,
  placeholder,
  id,
  ...rest
}) {
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const uid = React.useId(),
    lid = (id || uid) + '-lb';
  const [inner, setInner] = React.useState(defaultValue !== undefined ? defaultValue : opts[0] && opts[0].value);
  const cur = value !== undefined ? value : inner;
  const selIdx = Math.max(0, opts.findIndex(o => String(o.value) === String(cur)));
  const [open, setOpen] = React.useState(false),
    [act, setAct] = React.useState(selIdx);
  const wrap = React.useRef(null),
    btn = React.useRef(null),
    list = React.useRef(null),
    typed = React.useRef({
      s: '',
      t: 0
    });
  const show = i => {
    setAct(i == null ? selIdx : i);
    setOpen(true);
  };
  const close = refocus => {
    setOpen(false);
    if (refocus && btn.current) btn.current.focus();
  };
  const pick = i => {
    const o = opts[i];
    if (!o) return;
    close(true);
    if (String(o.value) === String(cur)) return;
    if (value === undefined) setInner(o.value);
    onValueChange && onValueChange(o.value);
    onChange && onChange({
      target: {
        value: o.value
      },
      currentTarget: {
        value: o.value
      }
    });
  };
  React.useEffect(() => {
    if (!open) return;
    const off = e => {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', off);
    return () => document.removeEventListener('pointerdown', off);
  }, [open]);
  React.useEffect(() => {
    if (!open || !list.current) return;
    const el = list.current.children[act];
    if (el) {
      const l = list.current;
      if (el.offsetTop < l.scrollTop) l.scrollTop = el.offsetTop;else if (el.offsetTop + el.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTop = el.offsetTop + el.offsetHeight - l.clientHeight;
    }
  }, [open, act]);
  const ahead = ch => {
    const t = typed.current,
      now = Date.now();
    t.s = (now - t.t > 600 ? '' : t.s) + ch.toLowerCase();
    t.t = now;
    const from = open ? act : selIdx,
      n = opts.length;
    const start = t.s.length > 1 ? from : from + 1;
    for (let k = 0; k < n; k++) {
      const j = (start + k) % n;
      if (String(opts[j].label).toLowerCase().startsWith(t.s)) return j;
    }
    return -1;
  };
  const onKey = e => {
    const n = opts.length,
      k = e.key;
    if (!open) {
      if (k === 'Enter' || k === ' ' || k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault();
        show();
      } else if (k.length === 1 && /\S/.test(k)) {
        const j = ahead(k);
        if (j >= 0) pick(j);
      }
      return;
    }
    if (k === 'ArrowDown') {
      e.preventDefault();
      setAct(Math.min(n - 1, act + 1));
    } else if (k === 'ArrowUp') {
      e.preventDefault();
      setAct(Math.max(0, act - 1));
    } else if (k === 'Home') {
      e.preventDefault();
      setAct(0);
    } else if (k === 'End') {
      e.preventDefault();
      setAct(n - 1);
    } else if (k === 'Enter' || k === ' ') {
      e.preventDefault();
      pick(act);
    } else if (k === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close(true);
    } else if (k === 'Tab') setOpen(false);else if (k.length === 1 && /\S/.test(k)) {
      const j = ahead(k);
      if (j >= 0) setAct(j);
    }
  };
  const curOpt = opts[selIdx];
  return /*#__PURE__*/React.createElement("div", {
    ref: wrap,
    className: "sel-wrap",
    style: style
  }, /*#__PURE__*/React.createElement("button", _extends({
    ref: btn,
    type: "button",
    id: id,
    role: "combobox",
    "aria-haspopup": "listbox",
    "aria-expanded": open,
    "aria-controls": lid,
    "aria-activedescendant": open ? lid + '-' + act : undefined,
    disabled: disabled,
    className: 'input select' + (size === 'sm' ? ' sm' : '') + (mono ? ' mono' : '') + (className ? ' ' + className : ''),
    onClick: () => open ? close(false) : show(),
    onKeyDown: onKey
  }, rest), icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14
  }) : null, /*#__PURE__*/React.createElement("span", {
    className: 'sel-v' + (curOpt ? '' : ' ph')
  }, curOpt ? curOpt.label : placeholder), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 14
  })), open ? /*#__PURE__*/React.createElement("ul", {
    ref: list,
    id: lid,
    role: "listbox",
    "aria-label": rest['aria-label'],
    "aria-labelledby": rest['aria-labelledby'],
    tabIndex: -1,
    className: "menu sel-list"
  }, opts.map((o, i) => /*#__PURE__*/React.createElement("li", {
    key: o.value,
    id: lid + '-' + i,
    role: "option",
    "aria-selected": i === selIdx,
    className: 'menu-item' + (i === act ? ' act' : ''),
    onPointerDown: e => e.preventDefault(),
    onPointerEnter: () => setAct(i),
    onClick: () => pick(i)
  }, /*#__PURE__*/React.createElement("span", {
    className: "lb"
  }, o.label), /*#__PURE__*/React.createElement("span", {
    className: "ck",
    "aria-hidden": "true"
  }, i === selIdx ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    stroke: 2.5
  }) : null)))) : null);
}
put("Select", Select);
})();
// ---- components/src/SharePreview.jsx
(function () {
var Icon = NS.Icon;
var Logo = NS.Logo;
var GRADES = NS.GRADES;
// share-panel.md "Share image layout". The image is drawn on a fixed 480 × 252 box (--share-w/-h) and scaled into
// its frame: fluid in the share panel, 2.5× (1200 × 630) with size="full".
const SHARE_W = 480,
  SHARE_SCALE = 2.5;
const STATUS = {
  partial: ['partial', ''],
  'insufficient-data': ['insufficient data', 'warn'],
  skipped: ['skipped', ''],
  error: ['error', 'danger']
};
const REASON = {
  'ramp-unsettled': 'ramp unsettled',
  'insufficient-samples': 'insufficient samples',
  unstable: 'unstable'
};
const SOURCE = {
  'http-h2': 'HTTP/2 probe',
  'http-h3': 'HTTP/3 probe',
  'http-h1-reserved': 'HTTP/1.1 reserved'
};
const DIR = {
  download: ['↓ Download', 'var(--series-download)', 'Download'],
  upload: ['↑ Upload', 'var(--series-upload)', 'Upload']
};
// A direction reports a number when measured, or partial with a value (measurement §17).
const shareHasNumber = b => b.value != null && b.value !== '' && b.value !== '—' && (!b.status || b.status === 'measured' || b.status === 'partial');
// The block's qualifier lines, in fixed order: status, confidence, overhead compensation. Confidence and overhead
// qualify a number, so they appear only on a block that has one.
function shareQualifiers(b, overhead) {
  const q = [],
    has = shareHasNumber(b),
    c = b.confidence;
  if (b.status && b.status !== 'measured') {
    const s = STATUS[b.status] || [b.status, ''];
    q.push({
      text: s[0],
      tone: s[1]
    });
  }
  if (has && c && c.level === 'low') q.push({
    text: 'low confidence' + (c.reasons && c.reasons.length ? ': ' + c.reasons.map(r => REASON[r] || r).join(', ') : ''),
    tone: 'warn'
  });
  if (has && c && c.level === 'cpu-bound') q.push({
    text: 'limited by this device\'s CPU',
    tone: 'warn'
  });
  if (has && overhead) q.push({
    text: '+' + overhead + ' % overhead compensation',
    tone: ''
  });
  return q;
}
// The loaded-latency foot item: increase, then its direction, any source other than the WebSocket, and the idle path
// when idle latency ran on the other path (idleSource, measurement §11.4) — worded as the Result detail words it.
const IDLE_PATH = {
  websocket: 'vs idle over WebSocket',
  http: 'vs idle over HTTP'
};
function shareLoaded(l) {
  if (!l || !l.increase) return '';
  const q = [l.dir, SOURCE[l.source], IDLE_PATH[l.idleSource]].filter(Boolean);
  return l.increase + ' under load' + (q.length ? ' (' + q.join(', ') + ')' : '');
}
// The copied text: the same lines as the image (flows.md §8), from the same props, so neither says more than the other.
function shareSummary({
  head,
  blocks = [],
  grade,
  basis,
  overhead = 0,
  idle,
  jitter,
  loaded,
  where,
  when
}) {
  const lines = ['BitGauge' + (head ? ' · ' + head : '')];
  if (when) lines.push(when);
  blocks.forEach(b => {
    const d = DIR[b.dir] || [],
      has = shareHasNumber(b),
      q = shareQualifiers(b, overhead).map(x => x.text);
    lines.push((b.name || d[2] || b.label) + ' ' + (has ? b.value + ' ' + b.unit : '—') + (q.length ? ' (' + q.join('; ') + ')' : ''));
  });
  const lat = [idle ? 'Idle latency ' + idle : '', jitter ? 'Jitter ' + jitter : ''].filter(Boolean);
  if (lat.length) lines.push(lat.join(' · '));
  const l = shareLoaded(loaded);
  if (l) lines.push('Loaded latency ' + l.replace(' under load', ''));
  const G = grade ? GRADES[grade] : null;
  if (G) lines.push('Bufferbloat grade ' + grade + ' · ' + G.text + (basis === 'download' ? ' (download only)' : basis === 'upload' ? ' (upload only)' : ''));
  if (where) lines.push('Server: ' + where);
  return lines;
}
// Namespace-visible helpers (only capitalised exports reach window.<Namespace>), as Format does for numbers.
const ShareFormat = {
  summary: p => shareSummary(p),
  qualifiers: (b, o) => shareQualifiers(b, o),
  loaded: l => shareLoaded(l),
  hasNumber: b => shareHasNumber(b)
};
function SharePreview({
  head,
  blocks = [],
  grade,
  basis,
  overhead = 0,
  idle,
  jitter,
  loaded,
  foot = [],
  where,
  when,
  size = 'fluid',
  label
}) {
  const fit = React.useRef(null);
  const full = size === 'full';
  const [k, setK] = React.useState(full ? SHARE_SCALE : 1);
  React.useLayoutEffect(() => {
    if (full) {
      setK(SHARE_SCALE);
      return;
    }
    const el = fit.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const set = () => setK(el.clientWidth / SHARE_W);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, [full]);
  const G = grade ? GRADES[grade] : null;
  const B = blocks.map(b => {
    const d = DIR[b.dir] || [];
    const has = shareHasNumber(b);
    return {
      label: b.label || d[0],
      color: b.color || d[1],
      name: b.name || d[2] || b.label,
      has,
      value: has ? b.value : '—',
      unit: has ? b.unit : '',
      q: shareQualifiers(b, overhead)
    };
  });
  const basisT = basis === 'download' ? 'download only' : basis === 'upload' ? 'upload only' : '';
  const F = [idle ? idle + ' idle' : '', jitter ? jitter + ' jitter' : '', shareLoaded(loaded)].concat(foot).filter(Boolean);
  const aria = label || ['Share image: BitGauge' + (head ? ' · ' + head : '')].concat(B.map(b => b.name + ' ' + (b.has ? b.value + ' ' + b.unit : 'no number') + (b.q.length ? ' (' + b.q.map(x => x.text).join('; ') + ')' : ''))).concat(G ? ['Bufferbloat ' + grade + ', ' + G.text + (basisT ? ', ' + basisT : '')] : [], F, [where, when].filter(Boolean).join(' · ')).filter(Boolean).join(', ');
  // Middle band: the number row, its qualifier stacks and the grade form one group, centred between header and foot.
  return /*#__PURE__*/React.createElement("div", {
    ref: fit,
    "data-theme": "dark",
    className: 'sharep-fit' + (full ? ' full' : ''),
    role: "img",
    "aria-label": aria
  }, /*#__PURE__*/React.createElement("div", {
    className: "sharep",
    style: {
      transform: 'scale(' + k + ')'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sharep-h"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 20,
    wordmark: true
  }), head ? /*#__PURE__*/React.createElement("span", {
    className: "hd"
  }, head) : null), /*#__PURE__*/React.createElement("div", {
    className: "sharep-m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sharep-b"
  }, B.map((b, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "k",
    style: {
      gridColumn: i + 1,
      color: b.color
    }
  }, b.label), /*#__PURE__*/React.createElement("span", {
    className: 'n' + (b.has ? '' : ' none'),
    style: {
      gridColumn: i + 1
    }
  }, b.value, b.unit ? /*#__PURE__*/React.createElement("span", {
    className: "u"
  }, b.unit) : null), b.q.length ? /*#__PURE__*/React.createElement("span", {
    className: "q",
    style: {
      gridColumn: i + 1
    }
  }, b.q.map((x, j) => /*#__PURE__*/React.createElement("span", {
    key: j,
    className: x.tone
  }, x.text))) : null)), G ? /*#__PURE__*/React.createElement("span", {
    className: "sharep-g"
  }, /*#__PURE__*/React.createElement("span", {
    className: 'grade-l ' + G.tone
  }, grade), /*#__PURE__*/React.createElement("span", {
    className: "w"
  }, /*#__PURE__*/React.createElement("b", null, G.text.split(' ')[0]), /*#__PURE__*/React.createElement("span", null, "bufferbloat"), basisT ? /*#__PURE__*/React.createElement("span", null, basisT) : null)) : null)), /*#__PURE__*/React.createElement("div", {
    className: "sharep-f"
  }, F.map((f, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, f)), where || when ? /*#__PURE__*/React.createElement("span", {
    className: "w"
  }, where ? /*#__PURE__*/React.createElement("span", {
    className: "srv"
  }, where) : null, where && when ? '\u00a0·\u00a0' : '', when || '') : null)));
}
// The idle-state "last result" line: when, headline numbers, label, link to its detail (screens.md §1).
function LastResult({
  when,
  values,
  label,
  href = '#'
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "lastres",
    href: href
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "history",
    size: 13
  }), 'Last test ' + when + ' · ', /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, values), label ? ' · ' + label : '', /*#__PURE__*/React.createElement("span", {
    className: "go"
  }, "View"));
}
put("shareHasNumber", shareHasNumber);
put("shareQualifiers", shareQualifiers);
put("shareLoaded", shareLoaded);
put("shareSummary", shareSummary);
put("ShareFormat", ShareFormat);
put("SharePreview", SharePreview);
put("LastResult", LastResult);
})();
// ---- components/src/Skeleton.jsx
(function () {
function Skeleton({
  width = '100%',
  height = 12,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "skel",
    style: {
      width,
      height,
      ...style
    },
    "aria-hidden": "true"
  });
}
// rows: a count (every row uses `columns`) or an array with one columns array per row.
// A column is a width (px number or CSS length) or '1fr' (takes the rest of the row).
function SkeletonRows({
  rows = 3,
  columns = [90, '1fr', 48],
  height = 12
}) {
  const list = Array.isArray(rows) ? rows : Array.from({
    length: rows
  }, () => columns);
  return /*#__PURE__*/React.createElement("div", {
    "aria-busy": "true"
  }, list.map((cols, i) => /*#__PURE__*/React.createElement("div", {
    className: "skel-row",
    key: i
  }, cols.map((c, j) => /*#__PURE__*/React.createElement(Skeleton, {
    key: j,
    height: height,
    width: c === '1fr' ? undefined : c,
    style: c === '1fr' ? {
      flex: 1
    } : {
      flex: 'none'
    }
  })))));
}
put("Skeleton", Skeleton);
put("SkeletonRows", SkeletonRows);
})();
// ---- components/src/Slot.jsx
(function () {
// Slot — fills a component's element prop from markup, for surfaces that write components as markup (a Design canvas's
// x-import), where a prop cannot hold an element:
//   <x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Card" title="Server">
//     <x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Slot" name="actions">…buttons…</x-import>
//     …body…
//   </x-import>
// Card gets `actions` = the slot's content and `children` = the rest. A prop given directly wins over a slot of the
// same name. In JSX, pass the element as the prop instead; Slot renders nothing on its own.
function Slot() {
  return null;
}
const isFrag = c => React.isValidElement(c) && c.type === React.Fragment;
const isHost = c => React.isValidElement(c) && c.type === 'div' && c.props && /\bsc-host-x\b/.test(c.props.className || '');
function isEmpty(c) {
  if (c == null || c === false || c === true || c === '') return true;
  if (Array.isArray(c)) return c.every(isEmpty);
  if (isFrag(c)) return isEmpty(c.props.children);
  return false;
}
function hasSlot(c, depth) {
  if (depth > 8 || c == null) return false;
  if (Array.isArray(c)) return c.some(x => hasSlot(x, depth));
  if (!React.isValidElement(c)) return false;
  if (c.type === Slot) return true;
  return (isFrag(c) || isHost(c)) && hasSlot(c.props.children, depth + 1);
}
// Markup children arrive as an array of fragments and host wrappers; a slot may sit inside either.
function take(children) {
  const slots = {},
    rest = [];
  (function walk(ch, depth) {
    React.Children.toArray(ch).forEach(c => {
      if (React.isValidElement(c) && c.type === Slot) {
        const n = c.props.name || 'children';
        (slots[n] = slots[n] || []).push(c.props.children);
        return;
      }
      if ((isFrag(c) || isHost(c)) && depth < 8 && hasSlot(c.props.children, depth + 1)) {
        walk(c.props.children, depth + 1);
        return;
      }
      rest.push(c);
    });
  })(children, 0);
  return {
    slots,
    rest
  };
}
const one = list => {
  const l = React.Children.toArray(list).filter(x => !isEmpty(x));
  return l.length === 0 ? undefined : l.length === 1 ? l[0] : l;
};
// A slot holding one component gives that component itself, not its markup wrapper, so a parent that clones it
// (Menu and Popover add aria-haspopup / aria-expanded and onClick to their trigger) reaches the real element.
const bare = x => {
  let c = x;
  for (let i = 0; i < 4 && isHost(c); i++) {
    const k = one([c.props.children]);
    if (!React.isValidElement(k)) break;
    c = k;
  }
  return c;
};
// Markup-shaped children: an array holding fragments or host wrappers (what x-import passes).
const markupShaped = ch => Array.isArray(ch) && ch.some(c => isFrag(c) || isHost(c));

// applySlots — run once by the bundle after every component is registered: each component accepts Slot children,
// and markup children that hold nothing (a false branch, an empty list) count as no children. JSX callers are
// passed straight through.
function applySlots(NS) {
  Object.keys(NS).forEach(k => {
    const C = NS[k];
    if (typeof C !== 'function' || !/^[A-Z]/.test(k) || C === Slot || C.__bgSlots) return;
    const W = function (p) {
      if (p && markupShaped(p.children)) {
        const np = Object.assign({}, p);
        if (hasSlot(p.children, 0)) {
          const {
            slots,
            rest
          } = take(p.children);
          Object.keys(slots).forEach(n => {
            if (np[n] == null) np[n] = bare(one(slots[n]));
          });
          np.children = one(rest);
        } else np.children = one(p.children);
        return C.call(this, np);
      }
      return C.apply(this, arguments);
    };
    Object.keys(C).forEach(s => {
      W[s] = C[s];
    });
    W.displayName = C.displayName || C.name || k;
    W.__bgSlots = true;
    NS[k] = W;
  });
}
put("Slot", Slot);
put("applySlots", applySlots);
})();
// ---- components/src/Snippet.jsx
(function () {
var Icon = NS.Icon;
// Code / config snippet on the terminal surface, with an optional copy button. Lines never wrap: a long line
// scrolls horizontally inside the block (keyboard-focusable), so a copied command reads as it runs.
function Snippet({
  lines = [],
  caption,
  copyLabel,
  onCopy
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "snip"
  }, caption ? /*#__PURE__*/React.createElement("span", {
    className: "snip-cap"
  }, caption) : null, /*#__PURE__*/React.createElement("div", {
    className: "snip-box"
  }, /*#__PURE__*/React.createElement("pre", {
    className: copyLabel ? 'has-copy' : undefined,
    tabIndex: 0,
    "aria-label": caption || copyLabel || undefined
  }, lines.map((l, i) => {
    const o = typeof l === 'string' ? {
      t: l
    } : l;
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      className: o.kind ? 'k-' + o.kind : undefined
    }, o.t);
  })), copyLabel ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn ghost sm icon snip-copy",
    "aria-label": copyLabel,
    onClick: onCopy
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "copy",
    size: 14
  })) : null));
}
put("Snippet", Snippet);
})();
// ---- components/src/StartButton.jsx
(function () {
var Button = NS.Button;
// The Start / Stop control: one button that changes role (features/ui/screens.md §1).
const ROLE = {
  start: {
    label: 'Start test',
    icon: 'play',
    variant: 'primary',
    kbd: 'Enter'
  },
  stop: {
    label: 'Stop test',
    icon: 'square',
    variant: 'secondary',
    kbd: 'Esc'
  },
  again: {
    label: 'Run again',
    icon: 'rotate-ccw',
    variant: 'primary',
    kbd: 'Enter'
  },
  retry: {
    label: 'Retry test',
    icon: 'refresh-cw',
    variant: 'primary',
    kbd: 'Enter'
  },
  now: {
    label: 'Start now',
    icon: 'play',
    variant: 'primary',
    kbd: 'Enter'
  }
};
const START_ROLES = Object.keys(ROLE);
function StartButton({
  role = 'start',
  compact = false,
  disabledReason,
  onClick,
  label
}) {
  const r = ROLE[role] || ROLE.start;
  return /*#__PURE__*/React.createElement(Button, {
    className: "start",
    variant: r.variant,
    size: "xl",
    icon: r.icon,
    kbd: compact ? undefined : r.kbd,
    block: compact,
    touch: compact,
    disabled: !!disabledReason,
    disabledReason: disabledReason,
    onClick: onClick
  }, label || r.label);
}
put("START_ROLES", START_ROLES);
put("StartButton", StartButton);
})();
// ---- components/src/Switch.jsx
(function () {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  checked = false,
  onChange,
  label,
  disabled = false,
  ...rest
}) {
  const sw = /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    className: 'switch' + (checked ? ' on' : ''),
    onClick: () => onChange && onChange(!checked)
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "knob"
  }));
  if (!label) return sw;
  return /*#__PURE__*/React.createElement("label", {
    className: 'switch-l' + (checked ? ' on' : '')
  }, sw, /*#__PURE__*/React.createElement("span", null, label));
}
put("Switch", Switch);
})();
// ---- components/src/Table.jsx
(function () {
var Icon = NS.Icon;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Table — the one definition of `.tbl` markup. Simple tables pass columns + rows; richer ones (History results,
// Compare, Result-detail data tables) use the per-column hooks: `head` (custom header content), `headProps`
// (attributes for the <th>: style, scope, aria-sort), `cellProps(row)` (attributes for the cell), `render(row)`
// (cell content) and `rowHeader` (the cell is a <th scope="row">). `rowProps(row, i)` adds attributes to a row;
// `groups` renders the groups in one <tbody>, each under a row whose cell is a column header spanning the table.
// Sortable columns: give a column `sort` ('none' | 'ascending' | 'descending'); its header becomes a button that calls
// `onSort(column)`, the <th> gets aria-sort, and the sorted column shows a chevron.
function Table({
  columns,
  rows = [],
  groups,
  selected = [],
  onRowClick,
  onSort,
  flip = false,
  label,
  fixed = false,
  className,
  style,
  rowProps
}) {
  const cls = 'tbl' + (flip ? ' flip' : '') + (className ? ' ' + className : '');
  const tStyle = fixed ? Object.assign({
    tableLayout: 'fixed'
  }, style) : style;
  const head = /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((c, j) => {
    const hp = c.headProps || {};
    const st = c.width ? Object.assign({
      width: c.width
    }, hp.style) : hp.style;
    const text = c.head !== undefined ? c.head : c.label;
    const on = c.sort === 'ascending' || c.sort === 'descending';
    const content = c.sort ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "sort",
      onClick: onSort ? () => onSort(c) : undefined
    }, text, on ? /*#__PURE__*/React.createElement(Icon, {
      name: c.sort === 'ascending' ? 'chevron-up' : 'chevron-down',
      size: 12,
      stroke: 2
    }) : null) : text;
    return /*#__PURE__*/React.createElement("th", _extends({
      key: c.key ?? j,
      "aria-sort": c.sort
    }, hp, {
      className: c.num ? 'num' : hp.className,
      style: st
    }), content);
  })));
  const row = (r, i) => {
    const rp = rowProps ? rowProps(r, i) : {};
    const id = r && r.id !== undefined ? r.id : i;
    const rc = [rp.className, onRowClick ? 'rowlink' : '', selected.includes(id) ? 'sel' : ''].filter(Boolean).join(' ');
    return /*#__PURE__*/React.createElement("tr", _extends({
      key: r && r.id !== undefined ? r.id : i
    }, rp, {
      className: rc || undefined,
      onClick: onRowClick ? () => onRowClick(r) : rp.onClick
    }), columns.map((c, j) => {
      const cp = c.cellProps ? c.cellProps(r, i) : {};
      const content = c.render ? c.render(r, i) : r[c.key];
      if (c.rowHeader) return /*#__PURE__*/React.createElement("th", _extends({
        key: c.key ?? j,
        scope: "row"
      }, cp), content);
      return /*#__PURE__*/React.createElement("td", _extends({
        key: c.key ?? j,
        "data-label": typeof c.label === 'string' ? c.label : undefined
      }, cp, {
        className: c.num ? 'num' + (cp.className ? ' ' + cp.className : '') : cp.className
      }), content);
    }));
  };
  const bodies = groups ? /*#__PURE__*/React.createElement("tbody", null, groups.map((g, gi) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: g.key ?? gi
  }, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", _extends({
    colSpan: columns.length,
    scope: "colgroup"
  }, g.headProps || {}), g.label)), (g.rows || []).map(row)))) : /*#__PURE__*/React.createElement("tbody", null, rows.map(row));
  return /*#__PURE__*/React.createElement("table", {
    className: cls,
    "aria-label": label,
    style: tStyle
  }, head, bodies);
}
put("Table", Table);
})();
// ---- components/src/Tabs.jsx
(function () {
var Icon = NS.Icon;
function Tabs({
  tabs,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "tabs",
    role: "tablist"
  }, tabs.map(t => {
    const tab = typeof t === 'string' ? {
      value: t,
      label: t
    } : t;
    const on = tab.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: tab.value,
      type: "button",
      role: "tab",
      "aria-selected": on,
      className: 'tab' + (on ? ' active' : ''),
      onClick: () => onChange && onChange(tab.value)
    }, tab.icon ? /*#__PURE__*/React.createElement(Icon, {
      name: tab.icon,
      size: 15
    }) : null, tab.label);
  }));
}
put("Tabs", Tabs);
})();
// ---- components/src/Toast.jsx
(function () {
var Icon = NS.Icon;
const DEF = {
  ok: 'circle-check',
  info: 'info',
  warn: 'triangle-alert',
  danger: 'circle-x'
};
function Toast({
  tone = 'ok',
  icon,
  title,
  message,
  action,
  onDismiss,
  animate = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'toast ' + tone + (animate ? '' : ' static'),
    role: "status",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("span", {
    className: "i"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon || DEF[tone],
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    className: "tb"
  }, /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, title), message ? /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, message) : null), action, onDismiss ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn ghost sm icon",
    "aria-label": "Dismiss",
    onClick: onDismiss
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  })) : null);
}
function ToastRegion({
  aboveTabBar = false,
  children
}) {
  return children ? /*#__PURE__*/React.createElement("div", {
    className: 'toast-region' + (aboveTabBar ? ' above-tabbar' : '')
  }, children) : null;
}
put("Toast", Toast);
put("ToastRegion", ToastRegion);
})();
// ---- components/src/Toggle.jsx
(function () {
var Icon = NS.Icon;
function Toggle({
  pressed = false,
  onChange,
  icon,
  children
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-pressed": pressed,
    className: 'toggle' + (pressed ? ' on' : ''),
    onClick: () => onChange && onChange(!pressed)
  }, icon ? /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14
  }) : null, children);
}
put("Toggle", Toggle);
})();
// ---- components/src/Tooltip.jsx
(function () {
function Tooltip({
  content,
  align = 'center',
  open,
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: 'has-tip' + (align === 'end' ? ' tip-end' : '')
  }, children, /*#__PURE__*/React.createElement("span", {
    className: 'tip' + (open ? ' open' : ''),
    role: "tooltip"
  }, content));
}
put("Tooltip", Tooltip);
})();
// Slot support (components/src/Slot.jsx): every component accepts <Slot name> children from markup.
if (typeof NS.applySlots === 'function') NS.applySlots(NS);
})();
