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

// Flow 9, changing settings (ui/flows.md section 9): the fields show the server defaults; a change
// is stored at once, marked and listed with its default, and the Test screen's settings summary and
// the Shareable URL follow it; an invalid value shows its error and is not stored, Escape restores
// the valid one; edited durations stay custom when another preset is chosen (ui/screens.md section
// 4); Continuous takes its direction and run length, which the link carries; a single setting
// resets to its default, and Reset all asks first. The stored settings outlive
// a reload, and the next run uses them unless the URL of a page load overrides them for that load.
// axe checks each state once its transitions have settled. The Settings link carries URL
// overrides without storing them (QA-136), and Reset all clears the overrides with the stored
// edits, on a phone in light and a desktop in dark (QA-139).

import { expectAccessible } from './fixtures/axe'
import { startServer } from './fixtures/server'
import { expect, test } from './fixtures/test'

// Additional locales get smoke coverage only; testing.md section 4 keeps the full matrices English-only.
const LOCALES = [
  { lang: 'cs', heading: 'Nastavení', language: 'Jazyk' },
  { lang: 'de', heading: 'Einstellungen', language: 'Sprache' },
  { lang: 'es', heading: 'Ajustes', language: 'Idioma' },
  { lang: 'fr', heading: 'Paramètres', language: 'Langue' },
  { lang: 'it', heading: 'Impostazioni', language: 'Lingua' },
  { lang: 'nl', heading: 'Instellingen', language: 'Taal' },
  { lang: 'pl', heading: 'Ustawienia', language: 'Język' },
  { lang: 'pt-BR', heading: 'Configurações', language: 'Idioma' },
  { lang: 'ru', heading: 'Настройки', language: 'Язык' },
  { lang: 'sv', heading: 'Inställningar', language: 'Språk' },
  { lang: 'uk', heading: 'Налаштування', language: 'Мова' },
  { lang: 'zh-CN', heading: '设置', language: '语言' },
]

for (const { lang, heading, language } of LOCALES) {
  test(`smoke: loads ${lang} and switches back to English`, async ({ page }) => {
    await page.goto(`/settings?lang=${lang}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await page.getByRole('combobox', { name: language }).click()
    await page.getByRole('option', { name: /^english$/i }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  })
}

test('opens in English when the catalog of the chosen language cannot be loaded', async ({ page }) => {
  await page.route(/\/assets\/de-[^/]*\.js$/, (route) => route.abort())
  const refused = page.waitForEvent('requestfailed', (request) => /\/de-[^/]*\.js$/.test(request.url()))
  await page.goto('/settings?lang=de')
  await refused
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('loads the stored language when it is chosen again after its catalog failed', async ({ page }) => {
  await page.goto('/settings')
  // The language field reads the stored settings as it mounts: wait for it, or this first page can
  // pick up the language stored below and ask for its catalog too.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings')
  await page.evaluate(() => localStorage.setItem('bitgauge.settings.v1', JSON.stringify({ lang: 'de' })))
  const catalog = /\/assets\/de-[^/]*\.js$/
  let failures = 0
  page.on('requestfailed', (request) => {
    failures += catalog.test(request.url()) ? 1 : 0
  })
  await page.route(catalog, (route) => route.abort())
  await page.reload()
  // At startup, and again as the language field mounts; only a choice asks for it from then on.
  await expect.poll(() => failures).toBe(2)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings')
  await page.unrouteAll()
  await page.getByRole('combobox', { name: 'Language' }).click()
  await page.getByRole('option', { name: 'Deutsch' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Einstellungen')
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
})

test('stores a change at once, which the Test screen and the shareable link follow', async ({ page }) => {
  await page.goto('/settings')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings')
  await expect(page.getByText('Everything is at its default.')).toBeVisible()

  await page.getByTestId('preset-quick').click()
  await expect(page.getByTestId('changed-preset')).toContainText('default Standard')
  await expect(page.getByTestId('share-url')).toHaveValue(/\/\?preset=quick$/)
  await expect(page.getByRole('status').filter({ hasText: 'Saved' })).toBeVisible()
  await expectAccessible(page)

  // The Test screen's summary names it, and so does a reload of Settings: it is stored.
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Test' }).click()
  await expect(page.getByTestId('settings-summary')).toContainText('Quick')
  await page.goto('/settings')
  await expect(page.getByTestId('changed-preset')).toContainText('default Standard')
})

test('chooses Continuous with upload and a 1-minute run length, which the shareable link carries', async ({ page }) => {
  await page.goto('/settings')
  await page.getByTestId('preset-continuous').click()
  const fields = page.getByTestId('continuous-fields')
  await expect(fields).toContainText('No limit')
  await expect(page.locator('#settings-download-max')).toHaveCount(0)
  await fields.getByRole('radio', { name: 'Upload' }).click()
  await fields.getByRole('switch', { name: 'Stop after a set time' }).click()
  await page.getByTestId('run-length-unit').click()
  await page.getByRole('menuitemradio', { name: 'minutes' }).click()
  const length = page.locator('#settings-run-length')
  await length.fill('1')
  await length.press('Enter')
  await expect(page.getByTestId('changed-runLengthS')).toContainText('1 min')
  await expect(page.getByTestId('changed-continuousDirection')).toContainText('Upload')
  // url-params.md section 3 lists them in its table order: test, preset, duration.
  const url = page.getByTestId('share-url')
  await expect(url).toHaveValue(/\/\?test=upload&preset=continuous&duration=60$/)
  const query = new URL(await url.inputValue()).searchParams
  expect(Object.fromEntries(query)).toEqual({ preset: 'continuous', test: 'upload', duration: '60' })
  await expectAccessible(page)

  // Stored: a reload shows the same choice, the run length in minutes.
  await page.reload()
  await expect(length).toHaveValue('1')
  await expect(page.getByTestId('run-length-unit')).toHaveText('minutes')
  await expect(page.getByTestId('continuous-fields').getByRole('radio', { name: 'Upload' })).toHaveAttribute('aria-checked', 'true')
})

test('keeps an invalid value out, with its error, and Escape restores the valid one', async ({ page }) => {
  await page.goto('/settings')
  const max = page.locator('#settings-download-max')
  await expect(max).toHaveValue('20')
  await max.fill('700')
  await max.press('Enter')
  await expect(max).toHaveAttribute('aria-invalid', 'true')
  await expect(page.locator(`#${await max.getAttribute('aria-describedby')}`)).toHaveText('Enter whole seconds from 5 s to 10 min (600 s). Not saved · Esc restores 20 s.')
  await expect(page.getByRole('status').filter({ hasText: '1 value not saved' })).toBeVisible()
  await expectAccessible(page)
  await max.press('Escape')
  await expect(max).toHaveValue('20')
  await expect(max).not.toHaveAttribute('aria-invalid', 'true')
  await page.reload()
  await expect(page.getByText('Everything is at its default.')).toBeVisible()
})

test('keeps edited durations as custom across presets, resets one setting, then all after confirmation', async ({ page }) => {
  await page.goto('/settings')
  const max = page.locator('#settings-download-max')
  await max.fill('30')
  await max.press('Tab')
  await expect(page.getByTestId('changed-download')).toContainText('default 10–20 s')

  // Another preset leaves the edited durations as they are.
  await page.getByTestId('preset-extended').click()
  await expect(max).toHaveValue('30')
  await expect(page.locator('#settings-upload-max')).toHaveValue('40')

  // One setting back to its default: the durations return to the chosen preset's.
  await page.getByTestId('changed-download').getByRole('button').click()
  await expect(page.getByTestId('changed-download')).toHaveCount(0)
  await expect(max).toHaveValue('40')
  await expect(page.getByTestId('changed-preset')).toBeVisible()

  // Reset all asks first, naming what returns to its default.
  await page.getByRole('button', { name: 'Reset all to defaults' }).click()
  const confirm = page.getByRole('alertdialog')
  await expect(confirm).toContainText('1 setting returns to its default: Preset.')
  await expectAccessible(page)
  await confirm.getByRole('button', { name: 'Reset all' }).click()
  await expect(page.getByText('Everything is at its default.')).toBeVisible()
  await expect(max).toHaveValue('20')
  await page.reload()
  await expect(page.getByText('Everything is at its default.')).toBeVisible()
})

test('runs with the stored settings, unless the URL of a page load overrides them for that load', async ({ page }) => {
  test.setTimeout(90_000)
  // Idle latency only, for short runs, and a result label.
  await page.goto('/settings')
  await page.getByRole('checkbox', { name: 'Download' }).click()
  await page.getByRole('checkbox', { name: 'Upload' }).click()
  const label = page.locator('#settings-label')
  await label.fill('Lab bench')
  await label.press('Enter')
  await expect(page.getByTestId('changed-label')).toBeVisible()

  // The next run uses them: its result carries the stored label.
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Test' }).click()
  await page.getByRole('button', { name: 'Start test' }).click()
  await expect(page.getByTestId('result-bar')).toContainText('Saved to history', { timeout: 60_000 })
  await expect(page.getByTestId('result-label-field')).toHaveValue('Lab bench')

  // A URL parameter overrides the label for that load's run, and stores nothing.
  await page.goto('/?label=Rack%202')
  await page.getByRole('button', { name: 'Start test' }).click()
  await expect(page.getByTestId('result-bar')).toContainText('Saved to history', { timeout: 60_000 })
  await expect(page.getByTestId('result-label-field')).toHaveValue('Rack 2')
  await page.goto('/settings')
  await expect(label).toHaveValue('Lab bench')
})

test("keeps a duration row's icon beside its custom mark", async ({ page }) => {
  await page.goto('/settings')
  const min = page.locator('#settings-download-min')
  await min.fill('6')
  await min.press('Enter')
  const label = page.getByTestId('duration-label-download')
  await expect(label).toContainText('custom')
  const icon = await label.locator('svg').first().boundingBox()
  expect(icon?.width).toBe(14)
})

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`keeps a changed setting's name beside a long value at ${viewport.width} px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/settings')
    const label = page.locator('#settings-label')
    await label.fill('x'.repeat(64))
    await label.press('Enter')
    const row = page.getByTestId('changed-label')
    await expect(row).toContainText('x'.repeat(64))
    const name = await row.getByText('Result label', { exact: true }).boundingBox()
    expect(name?.width).toBeGreaterThan(40)
    const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
    expect(scroll).toBeLessThanOrEqual(client)
  })
}

test('the Settings link carries active overrides without persisting them (QA-136)', async ({ page }) => {
  await page.goto('/settings?preset=extended&streams=2&cap=200MB&units=bytes&label=FromURL')
  const link = page.getByTestId('share-url')
  await expect(link).toHaveValue(/label=FromURL/)
  const url = new URL(await link.inputValue())
  expect(Object.fromEntries(url.searchParams)).toMatchObject({ preset: 'extended', streams: '2', cap: '200MB', units: 'bytes', label: 'FromURL' })
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('bitgauge.settings.v1') ?? '{}'))).not.toMatchObject({ label: 'FromURL' })
})

for (const view of [{ width: 390, height: 844, theme: 'light' }, { width: 1440, height: 900, theme: 'dark' }]) {
  test(`effective linked settings reset at ${view.width}px in ${view.theme} (QA-139)`, async ({ page }) => {
    const server = await startServer({ BITGAUGE_TEST_DEFAULTS__PRESET: 'quick', BITGAUGE_TEST_DEFAULTS__UNITS: 'bytes' })
    try {
      await page.setViewportSize({ width: view.width, height: view.height })
      await page.goto(`${server.url}/settings?preset=extended&streams=2&cap=200MB&units=bits&label=FromURL&theme=${view.theme}`)
      const changed = page.locator('section[aria-labelledby="settings-changed"]')
      await expect(changed.getByTestId('changed-preset')).toContainText('Extended')
      await expect(changed.getByTestId('changed-label')).toContainText('FromURL')
      await expect(changed.getByTestId('changed-download')).toHaveCount(0)
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('bitgauge.settings.v1') ?? '{}'))).toEqual({})
      await page.getByTestId('changed-dataCapBytes').getByRole('button').click()
      await expect(page.getByTestId('changed-dataCapBytes')).toHaveCount(0)
      await expect(page.getByTestId('changed-units').getByRole('button')).toBeFocused()
      await expect(page.getByTestId('share-url')).not.toHaveValue(/cap=/)
      await expect(page.getByTestId('share-url')).toHaveValue(/label=FromURL/)
      await page.getByRole('button', { name: 'Reset all to defaults' }).click()
      await expect(page.getByRole('alertdialog')).toContainText('Result label')
      await page.getByRole('button', { name: 'Cancel', exact: true }).click()
      await expect(page.getByTestId('changed-label')).toBeVisible()
      // A stored edit alongside remaining URL overrides must appear in the same reset scope.
      await page.getByLabel('Result label', { exact: true }).fill('Stored')
      await page.getByLabel('Result label', { exact: true }).blur()
      await expect(page.getByTestId('changed-label')).toContainText('Stored')
      await page.reload()
      await expect(page.getByTestId('changed-label')).toContainText('Stored')
      await page.getByRole('button', { name: 'Reset all to defaults' }).click()
      await page.getByRole('button', { name: 'Reset all', exact: true }).click()
      await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
      await expect(page.getByTestId('preset-quick')).toHaveAttribute('aria-checked', 'true')
      await expect(changed).toContainText('Everything is at its default')
      expect(new URL(page.url()).search).toBe('')
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('bitgauge.settings.v1') ?? '{}'))).toEqual({})
      await page.reload()
      await expect(changed).toContainText('Everything is at its default')
    } finally {
      await server.kill()
    }
  })
}
