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

// Serves the design prototype for the parity run (npm run parity:serve:prototype): the boards of
// docs/design_system/prototype/, with the paths they load mapped to where the snapshot keeps each
// file. The canvas runtime is not committed; it is served from the local cache the design-sync skill
// fills, and the server refuses to start when it is missing or is not the one SOURCE.json pins, so a
// run never compares against another runtime.

import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { portFromEnv } from './selection.ts'

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const SNAPSHOT = path.join(ROOT, 'docs/design_system')

const TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
}

export interface Pins {
  runtime: { path: string; sha256: string }
  fixtures: string
}

export interface Roots {
  // docs/design_system
  snapshot: string
  // web/design
  shipped: string
  // The cached canvas runtime.
  runtime: string
}

/** The local copy of the canvas runtime (gitignored). */
export function runtimeFile(pins: Pins): string {
  return path.join(ROOT, 'web/parity/.cache/canvas', path.basename(pins.runtime.path))
}

/** Throws when the cached runtime is missing or is not the pinned one. */
export function checkRuntime(file: string, pins: Pins): void {
  let body: Buffer
  try {
    body = readFileSync(file)
  } catch {
    throw new Error(`prototype server: ${file} is missing; the design-sync skill downloads it`)
  }
  const sha256 = createHash('sha256').update(body).digest('hex')
  if (sha256 !== pins.runtime.sha256) {
    throw new Error(`prototype server: ${file} is sha256 ${sha256}, not the ${pins.runtime.sha256} of SOURCE.json; sync it again with the design-sync skill`)
  }
}

/** The file a request path is served from, or null when nothing is there. */
export function resolveFile(pathname: string, roots: Roots, pins: Pins): string | null {
  if (pathname === '/support.js') return roots.runtime
  if (pathname === `/_blob/${pins.fixtures}`) return path.join(roots.snapshot, 'prototype/fixtures.js')
  const ds = /^\/ds\/[^/]+\/(.+)$/.exec(pathname)?.[1]
  if (ds === 'tokens.css' || ds?.startsWith('fonts/')) return within(roots.shipped, ds)
  if (ds !== undefined) return ds.startsWith('components/') ? within(roots.snapshot, ds) : null
  return within(path.join(roots.snapshot, 'prototype'), pathname.slice(1))
}

// The path under `root`, or null for one that leaves it.
function within(root: string, relative: string): string | null {
  const file = path.join(root, relative)
  return file.startsWith(root + path.sep) ? file : null
}

/** The decoded path of a request, or null for one that is not a path (a bad escape, a NUL byte). */
export function decodedPath(url: string): string | null {
  try {
    const pathname = decodeURIComponent(new URL(url, 'http://localhost').pathname)
    return pathname.includes(String.fromCharCode(0)) ? null : pathname
  } catch {
    return null
  }
}

function serve(): void {
  const pins = JSON.parse(readFileSync(path.join(SNAPSHOT, 'SOURCE.json'), 'utf8')) as Pins
  const roots: Roots = { snapshot: SNAPSHOT, shipped: path.join(ROOT, 'web/design'), runtime: runtimeFile(pins) }
  checkRuntime(roots.runtime, pins)
  createServer((request, response) => {
    const pathname = decodedPath(request.url ?? '/')
    const file = pathname === null ? null : resolveFile(pathname, roots, pins)
    if (file === null || !statSync(file, { throwIfNoEntry: false })?.isFile()) {
      response.writeHead(404).end()
      return
    }
    response.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
  }).listen(portFromEnv(process.env, 'PARITY_PROTO_PORT', 5183), '127.0.0.1')
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    serve()
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  }
}
