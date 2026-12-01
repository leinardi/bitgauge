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
import { Icon } from './Icon.jsx';
// icon: a glyph in place of the dot (context tags such as "VPN"); dot={false} drops the marker.
export function StatusPill({ tone = 'neutral', size = 'md', dot = true, icon, dashed = false, children }) {
  const mark = icon ? <Icon name={icon} size={size === 'sm' ? 11 : 12} stroke={2} /> : dot ? <span className="d" aria-hidden="true"></span> : null;
  return <span className={'pill ' + tone + (size === 'sm' ? ' sm' : '') + (mark ? '' : ' nodot') + (dashed ? ' dashed' : '')}>{mark}{children}</span>;
}
