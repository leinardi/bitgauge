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

// Disclosure — a heading that is a button opening a section below it (Settings "Advanced", Result-detail "Test
// parameters" on narrow layouts). Extracted from the BitGauge web UI kit. The consumer owns `expanded` and the
// section; `controls` names the section's id. Looks: `.disclosure` in components/styles/layout.css.
import React from 'react';
import { Icon } from './Icon.jsx';
export function Disclosure({ icon, title, titleId, summary, expanded = false, controls, onToggle, headingLevel = 2, headingId, iconColor, style }) {
  const H = 'h' + headingLevel;
  return <H id={headingId} style={{ margin: "0", font: "inherit" }}><button type="button" className="disclosure" aria-expanded={expanded ? 'true' : 'false'} aria-controls={controls} onClick={onToggle} style={style}>
    {icon ? <span className="ic" style={iconColor ? { color: iconColor } : undefined}><Icon name={icon} size={15} /></span> : null}
    <span className="t" id={titleId}>{title}</span>
    {summary ? <span className="sum">{summary}</span> : null}
    <span className="chev"><Icon name={expanded ? 'chevron-up' : 'chevron-down'} size={16} /></span>
  </button></H>;
}
