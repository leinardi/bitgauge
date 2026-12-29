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

// The screenshot docs/index.md and README.md show, in the light and the dark theme: a finished run on
// the Test screen. The demo panel's choice (src/demo/choice.ts) picks the scenario through
// localStorage, and the panel itself is hidden.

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

/** The whole page, however long: the app scrolls the document, never an inner container. */
async function shoot(page: Page, name: string, scheme: Scheme): Promise<void> {
  await page.mouse.move(0, 0)
  await page.screenshot({
    path: join(SCREENSHOTS_DIR, `${name}-${scheme}.png`),
    animations: 'disabled',
    fullPage: true,
  })
}

for (const scheme of SCHEMES) {
  test(`result ${scheme}`, async ({ page }) => {
    await open(page, scheme, { scenario: 'complete', speed: 4 })
    await expect(page.getByRole('button', { name: /Run again/ }).first()).toBeVisible({ timeout: 60_000 })
    await shoot(page, 'result', scheme)
  })
}
