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
// Simplified Chinese as a browser lays it out and draws it (i18n-a11y.md sections 1.5 and 1.6,
// frontend.md section 6): sentences joined by code have no space between them, and the share
// image's canvas breaks a Chinese qualifier between characters, keeps a number with its unit and a
// Latin name whole, and cuts a name between characters as a reader sees them.

import { readFile } from 'node:fs/promises'

import type { Page } from '@playwright/test'

import { DEMO_RESULTS, importHistory } from './fixtures/history'
import { expect, test } from './fixtures/test'

/** What a page drew on a canvas: each text with its width in the font it was drawn in. */
interface Drawn {
  text: string
  width: number
}

/** The qualifier's column, in the image's own pixels (--share-block-w). */
const BLOCK_W = 148

const NBSP = '\u{a0}'
/** A wrapped qualifier with all that must stay whole or off a line's ends: the words before a low confidence's reason, then the reason of the newest demo result. */
const WORDS = `已使用 10${NBSP}MB，通过HTTP/2测量（仅下载），随后停止：`
const QUALIFIER = `${WORDS}不稳定`

async function chinese(page: Page): Promise<void> {
  await page.evaluate(() => localStorage.setItem('bitgauge.settings.v1', JSON.stringify({ lang: 'zh-CN' })))
}

/** Keeps what the page draws from now on, on every canvas. */
async function recordDrawing(page: Page): Promise<() => Promise<Drawn[]>> {
  await page.evaluate(() => {
    const drawn: Drawn[] = []
    Object.assign(window, { drawn })
    const fillText = CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText = function (text, ...rest) {
      drawn.push({ text, width: this.measureText(text).width })
      fillText.call(this, text, ...rest)
    }
  })
  return () => page.evaluate(() => (window as unknown as { drawn: Drawn[] }).drawn)
}

/** Opens the newest demo result, changed by `change`, in Chinese. */
async function openResult(page: Page, change: object): Promise<void> {
  const [newest] = DEMO_RESULTS
  await importHistory(page, [{ ...newest, ...change }])
  const href = await page.getByTestId('history-row').first().locator('a[href*="/result/"]').getAttribute('href')
  await chinese(page)
  await page.goto(href ?? '')
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
}

async function saveImage(page: Page): Promise<void> {
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('download-image').click()])
  expect((await readFile(await download.path())).readUInt32BE(16)).toBe(1200)
}

test('joins the sentences of an error without a space', async ({ page }) => {
  await page.goto('/settings')
  await chinese(page)
  await page.reload()
  await page.locator('#settings-download-max').fill('9999')
  await page.locator('#settings-download-max').press('Enter')
  await expect(page.getByText('未保存 · 按 Esc 恢复为')).toHaveText(/^\S.*。未保存 · 按 Esc 恢复为 .*。$/u)

  await page.goto('/history')
  await page.getByTestId('import-input').setInputFiles({ name: 'results.csv', mimeType: 'text/csv', buffer: Buffer.from('id,label\n1,Home\n') })
  await expect(page.getByTestId('import-failed')).toContainText(/\S。历史记录没有任何更改。/u)
})

test('breaks a Chinese qualifier on the share image between its characters', async ({ page }) => {
  // The catalog's low confidence, worded as the qualifier this test needs.
  let worded = 0
  await page.route('**/assets/*.js', async (route) => {
    const response = await route.fetch()
    const body = await response.text()
    if (body.includes('置信度低：')) {
      worded += 1
    }
    await route.fulfill({ response, body: body.replaceAll('置信度低：', WORDS) })
  })
  await openResult(page, {})
  expect(worded).toBe(1)
  const drawn = await recordDrawing(page)
  await saveImage(page)

  // The lines as drawn, in order, from the last paint.
  const texts = await drawn()
  const first = texts.map(({ text }) => text !== '' && QUALIFIER.startsWith(text)).lastIndexOf(true)
  const last = texts.map(({ text }) => text !== '' && QUALIFIER.endsWith(text)).lastIndexOf(true)
  const lines = texts.slice(first, last + 1)
  expect(lines.length).toBeGreaterThan(1)
  expect(lines.map(({ text }) => text).join('').replaceAll(' ', '')).toBe(QUALIFIER.replaceAll(' ', ''))
  for (const { text, width } of lines) {
    expect(width).toBeLessThanOrEqual(BLOCK_W)
    expect(text).not.toMatch(/^[，：）]/u)
    expect(text).not.toMatch(/（$/u)
  }
  for (const whole of [`10${NBSP}MB`, 'HTTP/2']) {
    expect(lines.filter(({ text }) => text.includes(whole))).toHaveLength(1)
  }
})

for (const lead of ['', 'a', 'ab', 'abc']) {
  test(`cuts a long server name on the share image between whole characters, after "${lead}"`, async ({ page }) => {
    const name = lead + ['👩‍🔬', '🇵🇱', 'e\u{301}', '家'].join('').repeat(7)
    await openResult(page, { server: { ...DEMO_RESULTS[0]?.server, name } })
    const drawn = await recordDrawing(page)
    await saveImage(page)
    const line = (await drawn()).map(({ text }) => text).filter((text) => text.includes('…')).at(-1) ?? ''
    const characters = (text: string) => Array.from(new Intl.Segmenter().segment(text), ({ segment }) => segment)
    const kept = characters(line.slice(0, line.indexOf('…')))
    expect(kept.length).toBeGreaterThan(3)
    expect(kept).toEqual(characters(name).slice(0, kept.length))
  })
}
