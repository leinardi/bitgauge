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

// The screenshots docs/index.md shows, each in the light and the dark theme: a finished run on the
// Test screen, a download in progress, the Result detail and History. The demo panel's choice
// (src/demo/choice.ts) picks the scenario through localStorage, and the panel itself is hidden.

import { join } from 'node:path'

import { expect, type Page, test } from '@playwright/test'

import { SCREENSHOTS_DIR } from './server.ts'

type Scheme = 'light' | 'dark'

const SCHEMES: readonly Scheme[] = ['light', 'dark']
const HIDE_PANEL = '[data-testid="demo-panel"] { display: none !important; }'

async function open(page: Page, scheme: Scheme, choice: Record<string, unknown>, path = ''): Promise<void> {
  await page.emulateMedia({ colorScheme: scheme })
  await page.addInitScript((value) => {
    localStorage.setItem('bitgauge-demo', value)
  }, JSON.stringify(choice))
  await page.goto(path)
  await page.addStyleTag({ content: HIDE_PANEL })
}

// The page's width at the config's viewport, and the height of the three shots the homepage shows
// side by side, so that they line up: the Test screen down to its row of four metric cards.
const WIDTH = 1280
const GRID_HEIGHT = 806
// The space kept below the metric cards: less than the gap to the next row of cards.
const MARGIN = 12

/** The bottom of the Test screen's row of metric cards, in page pixels: the card that holds "Jitter". */
async function cardsBottom(page: Page): Promise<number> {
  return page.evaluate(() => {
    const label = [...document.querySelectorAll('body *')].find((el) => el.childElementCount === 0 && el.textContent?.trim() === 'Jitter')
    let card = label instanceof HTMLElement ? label : null
    while (card !== null && card.getBoundingClientRect().height < 120) card = card.parentElement
    if (card === null) throw new Error('no Jitter card on the page')
    return card.getBoundingClientRect().bottom + window.scrollY
  })
}

async function shoot(page: Page, name: string, scheme: Scheme, height: number): Promise<void> {
  await page.mouse.move(0, 0)
  await page.screenshot({
    path: join(SCREENSHOTS_DIR, `${name}-${scheme}.png`),
    animations: 'disabled',
    clip: { x: 0, y: 0, width: WIDTH, height },
  })
}

for (const scheme of SCHEMES) {
  test(`result ${scheme}`, async ({ page }) => {
    await open(page, scheme, { scenario: 'complete', speed: 4 })
    await expect(page.getByRole('button', { name: /Run again/ }).first()).toBeVisible({ timeout: 60_000 })
    // The hero's shot: the whole Test screen down to the metric cards.
    await shoot(page, 'result', scheme, Math.ceil((await cardsBottom(page)) + MARGIN))
  })

  test(`download ${scheme}`, async ({ page }) => {
    // The download scenario holds 7.5 s into the download, past the warm-up.
    await open(page, scheme, { scenario: 'download' })
    await expect(page.getByText(/s left/).first()).toBeVisible({ timeout: 30_000 })
    await page.waitForTimeout(8_000)
    // GRID_HEIGHT is this page's cards plus the margin; a layout change that moves them fails here.
    const bottom = await cardsBottom(page)
    expect(bottom, 'the Test screen moved: set GRID_HEIGHT to its cards bottom plus MARGIN').toBeGreaterThan(GRID_HEIGHT - MARGIN - 4)
    expect(bottom, 'the Test screen moved: set GRID_HEIGHT to its cards bottom plus MARGIN').toBeLessThanOrEqual(GRID_HEIGHT - MARGIN)
    await shoot(page, 'download', scheme, GRID_HEIGHT)
  })

  test(`detail ${scheme}`, async ({ page }) => {
    await open(page, scheme, { scenario: 'complete', speed: 4 })
    await page.getByRole('link', { name: 'Details' }).or(page.getByRole('button', { name: 'Details' })).first().click({ timeout: 60_000 })
    await expect(page.getByText('Bufferbloat', { exact: false }).first()).toBeVisible()
    await shoot(page, 'detail', scheme, GRID_HEIGHT)
  })

  test(`history ${scheme}`, async ({ page }) => {
    await open(page, scheme, { scenario: 'idle', history: 'populated' }, 'history')
    await expect(page.getByRole('heading', { name: 'History' })).toBeVisible()
    // The heading renders before the stored results load; wait for the rows.
    await expect(page.getByTestId('history-row').first()).toBeVisible()
    await shoot(page, 'history', scheme, GRID_HEIGHT)
  })
}
