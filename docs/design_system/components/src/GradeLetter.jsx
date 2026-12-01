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
import { GRADES } from './LoadCard.jsx';
// GradeLetter — the bufferbloat grade as a small tinted letter (History rows and cards). The full GradeBadge
// (letter, strip and words) is for the result itself; this one is for lists. Named "Grade B · Mild bufferbloat".
export function GradeLetter({ grade }) {
  const G = grade ? GRADES[grade] : null;
  const name = G ? 'Grade ' + grade + ' · ' + G.text : 'No grade';
  return <span className={'grade-m ' + (G ? G.tone : 'none')} role="img" aria-label={name} title={name}>{grade || '—'}</span>;
}
