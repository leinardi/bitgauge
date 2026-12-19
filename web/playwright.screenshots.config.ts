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

// Screenshots of the web app (web/screenshots/) from the demo build on a simulated link, in the
// light and the dark theme: the documentation's (make docs-screenshots, docs.shots.ts) and one
// language's, for its review (make locale-screenshots, locales.shots.ts). Each npm script names
// its file, so neither takes the other's. Never part of CI.

import { defineConfig } from '@playwright/test'

import { SCREENSHOTS_ORIGIN, SCREENSHOTS_PORT } from './screenshots/server.ts'

export default defineConfig({
  testDir: './screenshots',
  testMatch: '**/*.shots.ts',
  outputDir: './test-results/screenshots',
  retries: 0,
  forbidOnly: true,
  // One page at a time: the demo's simulated run follows the page's clock, and a busy machine would
  // change where a held state lands. The locale shots, which only need the words, run four at a time.
  workers: 1,
  timeout: 120_000,
  reporter: [['list']],
  use: {
    baseURL: `${SCREENSHOTS_ORIGIN}/`,
    browserName: 'chromium',
    // docs.shots.ts takes the whole page, and a page is never shorter than the viewport (min-h-dvh):
    // keep the height below the shortest page's, so that no shot ends in blank space.
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 2,
    locale: 'en-US',
    timezoneId: 'UTC',
  },
  webServer: {
    // A production build of the demo, not the dev server, as for the parity harness: Vite's dev
    // server can reload the page when it discovers a dependency.
    command: 'npm run screenshots:serve',
    env: { SCREENSHOTS_PORT: String(SCREENSHOTS_PORT) },
    url: `${SCREENSHOTS_ORIGIN}/`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
})
