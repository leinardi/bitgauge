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

// The web app in one language, for reviewing its translation (make locale-screenshots LOCALE=de): the
// Test screen's main states, the Result detail, sharing, History, Settings and About, on a phone
// and a desktop, in both themes. Waits on test ids and URLs only, so it works in every language.

import { join } from 'node:path'

import { expect, type Page, test } from '@playwright/test'

import { SCREENSHOTS_DIR } from './server.ts'

// In the case the app writes a tag, so that LOCALE=pt-br works too.
const LOCALE = Intl.getCanonicalLocales(process.env.SCREENSHOTS_LOCALE || [])[0] ?? ''
const VIEWPORTS = [{ width: 390, height: 700 }, { width: 1440, height: 720 }] as const
const HIDE_PANEL = '[data-testid="demo-panel"] { display: none !important; }'

interface Shot {
  name: string
  choice: Record<string, unknown>
  path?: string
  ready: (page: Page) => Promise<void>
}

const visible = (testId: string) => async (page: Page) => {
  await expect(page.getByTestId(testId).filter({ visible: true }).first()).toBeVisible({ timeout: 60_000 })
}

const openDetail = async (page: Page) => {
  await page.getByTestId('result-details').filter({ visible: true }).first().click({ timeout: 60_000 })
  await visible('parameters-card')(page)
}

const SHOTS: readonly Shot[] = [
  { name: 'test-idle', choice: { scenario: 'idle' }, ready: visible('start-button') },
  { name: 'test-countdown', choice: { scenario: 'countdown' }, path: '?run=1', ready: visible('auto-start') },
  {
    name: 'test-download',
    // Forced, the scenario holds 7.5 s into the download.
    choice: { scenario: 'download', forceState: 'download' },
    ready: async (page) => {
      const download = page.getByTestId('phase-indicator').filter({ visible: true }).getByRole('listitem').nth(1)
      await expect(download).toHaveAttribute('aria-current', 'step', { timeout: 60_000 })
      // Held, nothing on the screen counts on any more.
      const main = page.getByRole('main')
      await expect.poll(async () => {
        const before = await main.innerText()
        await page.waitForTimeout(1500)
        return (await main.innerText()) === before
      }, { timeout: 60_000 }).toBe(true)
      await expect(download).toHaveAttribute('aria-current', 'step')
    },
  },
  { name: 'test-complete', choice: { scenario: 'complete', speed: 4 }, ready: visible('result-details') },
  { name: 'test-slow', choice: { scenario: 'slowdone', speed: 4 }, ready: visible('result-details') },
  { name: 'test-failed', choice: { scenario: 'error', speed: 4 }, ready: visible('run-failure') },
  { name: 'test-cancelled', choice: { scenario: 'cancelled', speed: 4 }, ready: visible('result-details') },
  { name: 'test-offline', choice: { scenario: 'offline' }, ready: visible('offline') },
  { name: 'test-parameter', choice: { scenario: 'param-ignored' }, path: '?streams=12', ready: visible('notice') },
  { name: 'detail', choice: { scenario: 'complete', speed: 4 }, ready: openDetail },
  {
    name: 'share',
    choice: { scenario: 'complete', speed: 4 },
    ready: async (page) => {
      await page.getByTestId('share-open').filter({ visible: true }).first().click({ timeout: 60_000 })
      await visible('share-dialog')(page)
    },
  },
  { name: 'history', choice: { scenario: 'idle', history: 'populated' }, path: 'history', ready: visible('history-trend') },
  { name: 'history-empty', choice: { scenario: 'idle', history: 'empty' }, path: 'history', ready: visible('history-empty') },
  { name: 'settings', choice: { scenario: 'idle' }, path: 'settings', ready: visible('preset-quick') },
  { name: 'about', choice: { scenario: 'idle' }, path: 'about', ready: visible('snippet') },
]

test.describe.configure({ mode: 'parallel' })

for (const scheme of ['light', 'dark'] as const) {
  for (const viewport of VIEWPORTS) {
    for (const { name, choice, path = '', ready } of SHOTS) {
      test(`${name} ${viewport.width} ${scheme}`, async ({ page }) => {
        expect(LOCALE, 'SCREENSHOTS_LOCALE names the language').not.toBe('')
        await page.setViewportSize(viewport)
        await page.emulateMedia({ colorScheme: scheme })
        await page.addInitScript(([demo, lang]) => {
          localStorage.setItem('bitgauge-demo', demo)
          localStorage.setItem('bitgauge.settings.v1', JSON.stringify({ lang }))
        }, [JSON.stringify(choice), LOCALE] as const)
        await page.goto(path)
        await page.addStyleTag({ content: HIDE_PANEL })
        // First: a language the app does not ship shows English.
        await expect(page.locator('html')).toHaveAttribute('lang', LOCALE)
        await ready(page)
        // A label too long for its place can push the page wider than the screen.
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
        await page.mouse.move(0, 0)
        await page.screenshot({ path: join(SCREENSHOTS_DIR, `${name}-${viewport.width}-${scheme}.png`), animations: 'disabled', fullPage: true })
      })
    }
  }
}
