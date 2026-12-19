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
// @vitest-environment jsdom

// The chart's labels over its plot: a phase's name must not run into the next phase's, whatever its
// length in the page's language.

import { describe, expect, it } from 'vitest'

import ChartLabels from '@/components/chart/ChartLabels.vue'
import { mountApp } from '@/test/mount'

const geometry = { left: 40, right: 300, top: 0, bottom: 100, width: 310, height: 120, grid: [], ticks: [], grid2: [] }

describe('the phase names of a chart', () => {
  it('cuts a name where the next phase starts, and leaves the last one alone', async () => {
    const phases = [
      { x: 60, text: 'Téléchargement' },
      { x: 130, text: 'Envoi' },
    ]
    const labels = await mountApp(ChartLabels, '/', { props: { geometry, phases } })
    const names = labels.findAll<HTMLElement>('[data-label-kind="phase"]')
    expect(names.map((name) => name.text())).toEqual(['Téléchargement', 'Envoi'])
    // 70 px from one separator to the next, less the gap before it.
    expect(names.map((name) => name.element.style.maxWidth)).toEqual(['64px', ''])
    expect(names[0]?.classes()).toContain('truncate')
    labels.unmount()
  })
})
