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

// Where playwright.screenshots.config.ts serves the demo build, and where the shots go: the port is
// SCREENSHOTS_PORT (default 5184, off the parity harness's 5182 and 5183), the directory
// SCREENSHOTS_DIR (default docs/assets/screenshots at the repository root).

import { fileURLToPath } from 'node:url'

export const SCREENSHOTS_PORT = Number(process.env.SCREENSHOTS_PORT ?? '5184')
export const SCREENSHOTS_ORIGIN = `http://127.0.0.1:${SCREENSHOTS_PORT}`
export const SCREENSHOTS_DIR = process.env.SCREENSHOTS_DIR ?? fileURLToPath(new URL('../../docs/assets/screenshots/', import.meta.url))
