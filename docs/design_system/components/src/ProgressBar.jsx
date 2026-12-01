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

import React from 'react';
// ProgressBar — a determinate bar (import progress). Looks: `.ph-bar` (measurement stylesheet), the PhaseStep track.
// value of max; color is the fill (default --primary). Named by label.
export function ProgressBar({ value = 0, max = 100, label, color = 'var(--primary)', style }) {
  const pct = Math.max(0, Math.min(100, max ? (value / max) * 100 : 0));
  return <span role="progressbar" aria-label={label} aria-valuemin="0" aria-valuemax={max} aria-valuenow={value} className="ph-bar" style={{ display: 'block', ...style }}>
    <span style={{ width: Math.round(pct) + '%', background: color }}></span>
  </span>;
}
