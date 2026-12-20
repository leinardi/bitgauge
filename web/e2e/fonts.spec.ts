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
// The embedded fonts (i18n-a11y.md section 1.6): every letter of every translation but Chinese,
// which uses the system's, is drawn from a bundled file in all three stacks; the first page in
// English downloads none of the files it has no use for; and the share image a freshly loaded page
// exports already has its fonts, with the letters of a label and a server name that Polish, Czech
// and Cyrillic add.

import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

import type { Page } from '@playwright/test'

import { DEMO_RESULTS, importHistory } from './fixtures/history'
import { expect, test } from './fixtures/test'

const LOCALES = join(import.meta.dirname, '../src/i18n/locales')
const STACKS = ['--font-sans', '--font-cond', '--font-mono'] as const

/** Letters of each language with files of its own, for a label or a server name; the catalogs need not have them all. */
const HARD_LETTERS = [
  { lang: 'pl', hard: 'ąćęłńóśźż' },
  { lang: 'cs', hard: 'čďěňřšťůž' },
  { lang: 'ru', hard: 'ёжйщъыьэюя' },
  { lang: 'uk', hard: 'іїєґ' },
  { lang: 'zh-CN', hard: '家庭网络👩‍🔬通过HTTP/2' },
]

/** Every letter of a catalog and of the hard ones but the Chinese, with its other case: labels are uppercased when they are drawn. */
async function letters(tag: string): Promise<string[]> {
  const files = (await readdir(join(LOCALES, tag))).filter((name) => name.endsWith('.json'))
  const catalog = (await Promise.all(files.map((name) => readFile(join(LOCALES, tag, name), 'utf8')))).join('')
  const text = `${catalog}${HARD_LETTERS.find(({ lang }) => lang === tag)?.hard ?? ''}`
  return [...new Set(`${text}${text.toLocaleUpperCase(tag)}${text.toLocaleLowerCase(tag)}`)].filter((char) => /\p{L}/u.test(char) && !/\p{Script=Han}/u.test(char))
}

/**
 * The letters no bundled font of `stack` has. A letter a bundled font has looks the same whatever
 * font follows it in the list; any other takes the shape of the font that follows.
 */
async function missing(page: Page, stack: string, chars: string[]): Promise<string[]> {
  return page.evaluate(
    async ([property, list]) => {
      const families = getComputedStyle(document.documentElement).getPropertyValue(property).split(',').filter((name) => name.includes('IBM Plex')).join(',')
      // One family at a time: WebKit loads only the first of a list.
      await Promise.all(families.split(',').map((family) => document.fonts.load(`400 40px ${family}`)))
      const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
      if (context === null || families === '') {
        throw new Error('nothing to draw with')
      }
      const drawn = (char: string, last: string) => {
        context.clearRect(0, 0, 80, 80)
        context.font = `400 40px ${families}, ${last}`
        context.fillText(char, 10, 55)
        return context.getImageData(0, 0, 80, 80).data.join()
      }
      return list.filter((char) => drawn(char, 'serif') !== drawn(char, 'monospace'))
    },
    [stack, chars] as const,
  )
}

/** The bundled font files the page asks for from now on. */
function fontRequests(page: Page): string[] {
  const list: string[] = []
  page.on('request', (request) => {
    const name = /\/(ibm-plex-[^/]*)\.woff2$/.exec(new URL(request.url()).pathname)?.[1]
    if (name !== undefined) {
      list.push(name)
    }
  })
  return list
}

/** The share image, through the panel's button, which works while the page is hidden too. */
async function exportImage(page: Page): Promise<Buffer> {
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('download-image').dispatchEvent('click')])
  return readFile(await download.path())
}

/** How many of the page's font faces are loaded. */
function loadedFaces(page: Page): Promise<number> {
  return page.evaluate(() => [...document.fonts].filter((face) => face.status === 'loaded').length)
}

/**
 * Takes every font from the page: hidden, it asks for none, and its style sheets put in again bring
 * faces nothing has loaded. The panel's preview shows the image's text, so it would load them first.
 */
async function unloadFonts(page: Page): Promise<void> {
  await page.evaluate(async () => {
    document.body.style.display = 'none'
    const links = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')]
    links.forEach((link) => link.remove())
    // Firefox keeps a face whose rule comes back before it has noticed that the rule was gone.
    while (document.fonts.size > 0) {
      await new Promise((resolve) => requestAnimationFrame(resolve))
    }
    await Promise.all(
      links.map((link) => {
        const again = link.cloneNode() as HTMLLinkElement
        const loaded = new Promise((resolve) => again.addEventListener('load', resolve, { once: true }))
        document.head.append(again)
        return loaded
      }),
    )
  })
  expect(await loadedFaces(page)).toBe(0)
}

test('draws every letter of every translation from a bundled font', async ({ page }) => {
  await page.goto('/about')
  for (const tag of await readdir(LOCALES)) {
    const chars = await letters(tag)
    expect(chars.length).toBeGreaterThan(40)
    for (const stack of STACKS) {
      expect(await missing(page, stack, chars), `${tag} in ${stack}`).toEqual([])
    }
  }
  // The check can fail: the fonts have no Greek.
  expect(await missing(page, '--font-sans', ['a', 'Ω', 'ω'])).not.toEqual([])
})

test('downloads the extended Latin and the Cyrillic files for a language that needs them only', async ({ page }) => {
  const requests = fontRequests(page)
  await page.goto('/')
  await expect(page.getByTestId('settings-summary')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  expect(requests).not.toEqual([])
  expect(requests.filter((name) => /-(ext|cyrillic)-/.test(name))).toEqual([])
  await page.goto('/?lang=pl')
  await expect.poll(() => requests.filter((name) => name.includes('-ext-'))).not.toEqual([])
  expect(requests.filter((name) => name.includes('-cyrillic-'))).toEqual([])
  await page.goto('/?lang=ru')
  await expect.poll(() => requests.filter((name) => name.includes('-cyrillic-'))).not.toEqual([])
})

test('paints a chart’s labels again when their font arrives', async ({ page }) => {
  await importHistory(page, DEMO_RESULTS)
  // A routed request skips the browser's cache, and the chart is painted long before its font is there.
  await page.route('**/*.woff2', async (route) => {
    await sleep(1000)
    await route.continue()
  })
  // Not the load event, which Firefox and WebKit hold back until the fonts are there.
  await page.goto('/history?lang=ru', { waitUntil: 'commit' })
  const canvas = page.locator('.uplot canvas').first()
  const painted = async () => createHash('sha256').update(await canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL())).digest('hex')
  await expect(canvas).toBeVisible()
  const cold = await painted()
  const monoLoaded = () => page.evaluate(() => [...document.fonts].some((face) => face.family.includes('Mono Cyrillic') && face.status === 'loaded'))
  expect(await monoLoaded()).toBe(false)
  await expect.poll(monoLoaded, { timeout: 15_000 }).toBe(true)
  await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe('loaded')
  await expect.poll(painted).not.toBe(cold)
  const warm = await painted()

  // A new size paints it from scratch, now with every font there.
  const size = page.viewportSize() ?? { width: 1280, height: 720 }
  await page.setViewportSize({ width: 700, height: size.height })
  await expect.poll(painted).not.toBe(warm)
  await page.setViewportSize(size)
  await expect.poll(painted).toBe(warm)
})

for (const { lang, hard } of HARD_LETTERS) {
  test(`exports the share image in ${lang} with its fonts from the first export`, async ({ page }) => {
    const [newest] = DEMO_RESULTS
    if (newest === undefined) {
      throw new Error('no demo result')
    }
    await importHistory(page, [{ ...newest, label: hard, server: { ...newest.server, name: hard.toLocaleUpperCase(lang) } }])
    const href = await page.getByTestId('history-row').first().locator('a[href*="/result/"]').getAttribute('href')
    await page.evaluate((tag) => localStorage.setItem('bitgauge.settings.v1', JSON.stringify({ lang: tag })), lang)
    await page.goto(href ?? '')
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await page.getByTestId('include-label').click()
    await expect(page.getByTestId('share-preview')).toContainText(hard)
    // A routed request skips the browser's cache, and takes as long as on a slow link.
    await page.route('**/*.woff2', async (route) => {
      await sleep(300)
      await route.continue()
    })
    await unloadFonts(page)
    const first = await exportImage(page)
    const used = await loadedFaces(page)
    expect(used).toBeGreaterThan(0)

    const all = await page.evaluate(async () => (await Promise.all([...document.fonts].map((face) => face.load()))).length)
    expect(used, 'the export loads the fonts it uses, not all of them').toBeLessThan(all)
    expect((await exportImage(page)).equals(first), 'the first image is the one with every font loaded').toBe(true)
  })
}
