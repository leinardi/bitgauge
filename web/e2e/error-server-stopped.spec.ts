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

// Flow 5, error mid-test (ui/flows.md section 5): the server stops answering during download. The
// spec runs a BitGauge of its own, so that killing it leaves the other specs' server alone; the
// Test screen shows what failed and in which phase, and Retry, which runs again once the server
// answers. Which of two causes ends the run is a race: the WebSocket closes, GET /info fails and
// the engine concludes the network changed (edge-cases.md section 6, step 3), unless three
// download requests fail in a row first (measurement.md section 5). A request the server refuses
// early in a run, here by its real rate limit over HTTP/1.1, ends the direction as interrupted by
// a failed request, with no larger preset offered (QA-122).

import { readFile } from 'node:fs/promises'

import type { Result } from '@/engine/messages'

import { type Server, startServer } from './fixtures/server'
import { expectAccessible } from './fixtures/axe'
import { expect, test } from './fixtures/test'

// Its own server for each test: the killed one here, a rate-limited one below.
test.describe(() => {
  let server: Server

  test.beforeEach(async () => {
    server = await startServer()
  })

  test.afterEach(async () => {
    await server.kill()
  })

  test('a server killed mid-download gives the error state, and Retry runs again', async ({ page }) => {
    test.setTimeout(120_000)
    await page.goto(`${server.url}/`)
    await page.getByRole('button', { name: 'Start test' }).click()
    await expect(page.getByTestId('gauge-label')).toHaveText('Download', { timeout: 30_000 })
    await server.kill()

    const failure = page.getByTestId('run-failure')
    await expect(failure).toContainText(/lost — (the network changed|3 requests in a row failed) during download/, { timeout: 60_000 })
    await expect(failure).toContainText('Latency finished before the error.')
    const retry = page.getByRole('button', { name: 'Retry test' })
    await expect(retry).toBeVisible()
    await expectAccessible(page)

    // Once the server answers again, Retry starts a new run with the same settings.
    await server.restart()
    await retry.click()
    await expect(page.getByRole('button', { name: 'Stop test' })).toBeVisible()
    await expect(failure).toBeHidden()
    await page.keyboard.press('Escape')
  })
})

test('an early real HTTP/1.1 refusal offers no larger preset (QA-122)', async ({ page }) => {
  const server = await startServer({
    BITGAUGE_LIMITS__REQUESTS_PER_MINUTE: '60',
    BITGAUGE_LIMITS__MAX_STREAMS_PER_CLIENT: '64',
    BITGAUGE_LIMITS__MAX_UPLOAD_BYTES: '64KiB',
    BITGAUGE_TEST_DEFAULTS__PRESET: 'quick',
    BITGAUGE_TEST_DEFAULTS__PHASES: 'upload',
    BITGAUGE_TEST_DEFAULTS__STREAMS__MODE: 'fixed',
    BITGAUGE_TEST_DEFAULTS__STREAMS__FIXED: '1',
  })
  try {
    await page.goto(server.url)
    await expect(page.getByRole('button', { name: 'Start test' })).toBeEnabled()
    // Spend the real limiter's burst on tiny downloads from the same client IP. Even if a token
    // refills, the next upload fails well before a three-second confirmed window.
    await Promise.all(Array.from({ length: 60 }, () => page.request.get(`${server.url}/api/v1/download?bytes=1`)))
    await page.getByRole('button', { name: 'Start test' }).click()
    await expect(page.getByRole('button', { name: 'Download JSON' })).toBeVisible({ timeout: 20_000 })
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download JSON' }).click()])
    const exported = JSON.parse(await readFile(await file.path(), 'utf8')) as { results: Result[] }
    expect(exported.results[0]?.upload?.status).toBe('insufficient-data')
    expect(exported.results[0]?.notices).toContainEqual({ code: 'insufficient-data', direction: 'upload', offer: null })
    await expect(page.getByText('Upload reached its', { exact: false })).toHaveCount(0)
    await expect(page.getByRole('button', { name: /Try (Standard|Extended)/ })).toHaveCount(0)
    await expect(page.getByText('Upload was interrupted by a failed request', { exact: false })).toHaveCount(2)
    const uploadTile = page.getByTestId('metric-tile').filter({ hasText: 'Upload' }).first()
    await expect(uploadTile).toContainText('Upload was interrupted by a failed request')
    await expect(page.getByText(/no steady window within the .* max/)).toHaveCount(0)
    await page.getByTestId('result-details').click()
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
    await expect(page.getByTestId('metric-tile').filter({ hasText: 'Upload' }).first()).toContainText('Upload was interrupted by a failed request')
    await expect(page.getByText(/no steady window within the .* max/)).toHaveCount(0)
    await expect(page.getByRole('button', { name: /Try (Standard|Extended)/ })).toHaveCount(0)
  } finally {
    await server.kill()
  }
})
