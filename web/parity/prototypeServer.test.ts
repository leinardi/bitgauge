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

// @vitest-environment node

import { createHash } from 'node:crypto'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { checkRuntime, decodedPath, resolveFile, type Pins, type Roots } from './prototypeServer.ts'

const pins: Pins = {
  runtime: { path: 'artifact-type/dc-runtime.js', sha256: createHash('sha256').update('runtime').digest('hex') },
  fixtures: '617d3ae5',
}

describe('resolveFile', () => {
  const roots: Roots = { snapshot: '/snapshot', shipped: '/shipped', runtime: '/cache/dc-runtime.js' }

  it.each([
    ['/Main.dc.html', '/snapshot/prototype/Main.dc.html'],
    ['/support.js', '/cache/dc-runtime.js'],
    ['/_blob/617d3ae5', '/snapshot/prototype/fixtures.js'],
    ['/ds/bitgauge/components/bundle.js', '/snapshot/components/bundle.js'],
    ['/ds/bitgauge/tokens.css', '/shipped/tokens.css'],
    ['/ds/bitgauge/fonts/ibm-plex-sans-400.woff2', '/shipped/fonts/ibm-plex-sans-400.woff2'],
  ])('serves %s from %s', (request, file) => {
    expect(resolveFile(request, roots, pins)).toBe(file)
  })

  it.each(['/_blob/other/../../../etc/passwd', '/../SOURCE.json', '/ds/bitgauge/README.md', '/ds/bitgauge/components/../../../secret'])('serves nothing for %s', (request) => {
    expect(resolveFile(request, roots, pins)).toBeNull()
  })
})

describe('decodedPath', () => {
  it('decodes a path, and refuses one that is not a path', () => {
    expect(decodedPath('/a%20b?x=1')).toBe('/a b')
    expect(decodedPath('/%')).toBeNull()
    expect(decodedPath('/%00')).toBeNull()
  })
})

describe('checkRuntime', () => {
  let dir = ''
  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'parity-runtime-'))
  })
  afterEach(() => {
    rmSync(dir, { recursive: true, force: true })
  })

  it('accepts the pinned runtime', () => {
    const file = path.join(dir, 'dc-runtime.js')
    writeFileSync(file, 'runtime')
    expect(() => checkRuntime(file, pins)).not.toThrow()
  })

  it('refuses a runtime that is missing, naming the skill that fetches it', () => {
    expect(() => checkRuntime(path.join(dir, 'dc-runtime.js'), pins)).toThrow(/is missing; the design-sync skill/)
  })

  it('refuses a runtime of another hash', () => {
    const file = path.join(dir, 'dc-runtime.js')
    writeFileSync(file, 'another runtime')
    expect(() => checkRuntime(file, pins)).toThrow(/not the .* of SOURCE.json; sync it again with the design-sync skill/)
  })
})
