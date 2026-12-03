#!/usr/bin/env node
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

// Imports the design from the two claude.ai artifacts into the repository
// (docs/internal/design-export.md, Design Export), and checks that nobody has changed it since.
//
//   node scripts/design-import.mjs <prototype-dir> <design-system-dir>
//   node scripts/design-import.mjs --check
//
// Each folder holds what the Artifact tool returned, which only an agent session can fetch (the
// design-sync skill): listing.json (the list_files answer) and the project/ files at their own
// paths; the prototype's also assets.json (the list_assets answer) and its one asset as
// _blob/<id>.js. A file that is missing, not listed or different from its listed hash stops the
// import before anything is written, and so does a prototype whose copy of the design system is not
// the design system's own.
//
// The import replaces the files of docs/design_system/ and web/design/ and records each one's source
// and hash in docs/design_system/SOURCE.json; --check compares the two trees with it, offline.
//
// Node built-ins only.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SNAPSHOT = 'docs/design_system'
const SHIPPED = 'web/design'
const SOURCE = `${SNAPSHOT}/SOURCE.json`
const RUNTIME = 'artifact-type/dc-runtime.js'
const STYLES = ['tokens.css', 'colors_and_type.css', 'base.css']

class Refusal extends Error {}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

// Every file under a folder, as sorted slash-separated paths relative to base.
function walk(base, folder) {
  const found = []
  const visit = (path) => {
    for (const name of readdirSync(join(base, path)).sort()) {
      const child = `${path}/${name}`
      if (lstatSync(join(base, child)).isDirectory()) visit(child)
      else found.push(child)
    }
  }
  if (existsSync(join(base, folder))) visit(folder)
  return found
}

// Where a design system file goes, or null for one the page generates and nothing here reads.
function designSystemDestination(path) {
  if (path.startsWith('api/') || path === 'manifest.json') return null
  if (STYLES.includes(path) || path.startsWith('fonts/')) return `${SHIPPED}/${path}`
  // The logo marks are part of the design, not of what the app ships.
  if (/^assets\/bitgauge-mark[^/]*\.svg$/.test(path)) return `${SNAPSHOT}/${path}`
  if (path.startsWith('assets/')) return `${SHIPPED}/${path}`
  if (['README.md', 'tokens.json', 'tokens.md', 'design-system.json'].includes(path)) return `${SNAPSHOT}/${path}`
  if (path.startsWith('docs/') || path.startsWith('components/')) return `${SNAPSHOT}/${path}`
  return undefined
}

// Where a prototype file goes, or null for its copy of the design system.
function prototypeDestination(path) {
  if (path.startsWith('ds/')) return null
  if (path === 'canvas.json' || /^[^/]+\.dc\.html$/.test(path)) return `${SNAPSHOT}/prototype/${path}`
  return undefined
}

function readJson(path) {
  if (!existsSync(path)) throw new Refusal(`no ${path}`)
  return JSON.parse(readFileSync(path, 'utf8'))
}

// The listing of one downloaded folder and its project files by path, each checked against its
// listed hash.
function readDownload(dir) {
  const answer = readJson(join(dir, 'listing.json'))
  const listing = answer.file_list ?? answer
  if (typeof listing.url !== 'string' || !Array.isArray(listing.files)) throw new Refusal(`${dir}/listing.json is not a list_files answer`)
  const files = new Map()
  const problems = []
  for (const { path, sha256: listed } of listing.files) {
    if (!path.startsWith('project/')) continue
    if (path.includes('\\') || path.split('/').some((part) => part === '' || part === '.' || part === '..')) throw new Refusal(`unsafe path in ${dir}/listing.json: ${path}`)
    if (!existsSync(join(dir, path))) {
      problems.push(`missing: ${path}`)
      continue
    }
    const bytes = readFileSync(join(dir, path))
    if (sha256(bytes) !== listed) problems.push(`not the listed content: ${path}`)
    files.set(path.slice('project/'.length), bytes)
  }
  for (const path of walk(dir, 'project')) if (!files.has(path.slice('project/'.length)) && !problems.includes(`missing: ${path}`)) problems.push(`not listed: ${path}`)
  if (files.size === 0) problems.push('no project files')
  if (problems.length > 0) throw new Refusal(`${dir} is not what its listing.json says:\n  ${problems.join('\n  ')}`)
  return { listing, files }
}

// The prototype's one asset, the fixtures its boards load, checked against the listed hash.
function readFixtures(dir, boards) {
  const answer = readJson(join(dir, 'assets.json'))
  const { assets } = answer.asset_list ?? answer
  const referenced = new Set(boards.flatMap((board) => [...board.toString('utf8').matchAll(/_blob\/([0-9a-f]{32})/g)].map((match) => match[1])))
  if (referenced.size !== 1 || assets.length !== 1 || !referenced.has(assets[0].id)) {
    throw new Refusal(`the boards load ${[...referenced].join(', ') || 'no asset'} and the artifact holds ${assets.map((asset) => asset.id).join(', ') || 'none'}: one asset, the fixtures, is expected`)
  }
  const [asset] = assets
  const path = join(dir, '_blob', `${asset.id}.js`)
  if (!existsSync(path)) throw new Refusal(`missing: ${path}`)
  const bytes = readFileSync(path)
  if (sha256(bytes) !== asset.sha256) throw new Refusal(`not the listed content: ${path}`)
  return { id: asset.id, bytes }
}

// The prototype's copy of the design system is one ds/<folder>/ whose files are the design system's
// own, with every file its boards load and the fonts their styles load.
function checkDesignSystemCopy(prototype, designSystem, boards) {
  const copies = new Map([...prototype].filter(([path]) => path.startsWith('ds/')))
  const folders = new Set([...copies.keys()].map((path) => path.split('/')[1]))
  if (folders.size !== 1) throw new Refusal(`the prototype holds ${folders.size} copies of the design system: one is expected`)
  const [folder] = folders
  const fonts = [...designSystem.keys()].filter((path) => path.startsWith('fonts/')).map((path) => `ds/${folder}/${path}`)
  const loaded = boards.flatMap((board) => board.toString('utf8').match(/(?<![\w/-])ds\/[\w./-]+/g) ?? [])
  const missing = [...new Set([...loaded, ...fonts])].filter((path) => !copies.has(path))
  if (missing.length > 0) throw new Refusal(`the prototype's copy of the design system lacks:\n  ${missing.join('\n  ')}`)
  const stale = [...copies.keys()].filter((path) => {
    const own = designSystem.get(path.slice(`ds/${folder}/`.length))
    return own === undefined || !own.equals(copies.get(path))
  })
  if (stale.length > 0) throw new Refusal(`the prototype's copy is not the design system's own file:\n  ${stale.join('\n  ')}`)
}

function customProperties(css) {
  return new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[a-zA-Z][\w-]*)\s*:/g)].map((match) => match[1]))
}

// The removed tokens web/src still names: the build does not fail on an undefined var().
function removedTokensInUse(before, after) {
  const removed = [...customProperties(before)].filter((name) => !customProperties(after).has(name))
  const uses = []
  for (const path of walk(ROOT, 'web/src')) {
    if (!/\.(vue|ts|css)$/.test(path)) continue
    const named = new Set(readFileSync(join(ROOT, path), 'utf8').match(/(?<![\w-])--[a-zA-Z][\w-]*/g) ?? [])
    for (const name of removed) if (named.has(name)) uses.push(`${name}: ${path}`)
  }
  return uses.sort()
}

// The shipped styles as last committed, so that importing the same content twice reports the same.
function committedStyles() {
  const tracked = execFileSync('git', ['ls-tree', '--name-only', 'HEAD', `${SHIPPED}/`], { cwd: ROOT, encoding: 'utf8' }).split('\n')
  return STYLES.map((name) => `${SHIPPED}/${name}`).filter((path) => tracked.includes(path)).map((path) => execFileSync('git', ['show', `HEAD:${path}`], { cwd: ROOT, encoding: 'utf8' })).join('\n')
}

function shippedStyles() {
  return STYLES.map((name) => readFileSync(join(ROOT, SHIPPED, name), 'utf8')).join('\n')
}

// Removes the files, and the folders they leave empty.
function removeFiles(paths) {
  for (const path of paths) {
    rmSync(join(ROOT, path))
    for (let folder = dirname(path); existsSync(join(ROOT, folder)) && readdirSync(join(ROOT, folder)).length === 0; folder = dirname(folder)) rmdirSync(join(ROOT, folder))
  }
}

function report(title, lines) {
  console.log(`${title}: ${lines.length}`)
  for (const line of lines) console.log(`  ${line}`)
}

function importDesign(prototypeDir, designSystemDir) {
  const prototype = readDownload(prototypeDir)
  const designSystem = readDownload(designSystemDir)
  const runtime = prototype.listing.files.find((file) => file.path === RUNTIME)
  if (runtime === undefined) throw new Refusal(`the prototype lists no ${RUNTIME}`)

  const entries = []
  const unknown = []
  const place = (artifact, path, bytes, dest) => {
    if (dest === undefined) unknown.push(`${artifact}: ${path}`)
    else if (dest !== null) entries.push({ artifact, path, dest, sha256: sha256(bytes), bytes })
  }
  for (const [path, bytes] of designSystem.files) place('design-system', `project/${path}`, bytes, designSystemDestination(path))
  for (const [path, bytes] of prototype.files) place('prototype', `project/${path}`, bytes, prototypeDestination(path))
  if (unknown.length > 0) throw new Refusal(`files this script has no place for:\n  ${unknown.join('\n  ')}`)
  const boards = entries.filter((entry) => entry.dest.endsWith('.dc.html')).map((entry) => entry.bytes)
  checkDesignSystemCopy(prototype.files, designSystem.files, boards)
  const fixtures = readFixtures(prototypeDir, boards)
  place('prototype', `_blob/${fixtures.id}`, fixtures.bytes, `${SNAPSHOT}/prototype/fixtures.js`)
  entries.sort((a, b) => (a.dest < b.dest ? -1 : 1))

  const previous = existsSync(join(ROOT, SOURCE)) ? readJson(join(ROOT, SOURCE)) : undefined
  const next = {
    prototype: prototype.listing.url,
    designSystem: designSystem.listing.url,
    retrieved: new Date().toISOString().slice(0, 10),
    runtime: { path: RUNTIME, sha256: runtime.sha256 },
    fixtures: fixtures.id,
    files: entries.map(({ artifact, path, dest, sha256: hash }) => ({ artifact, path, dest, sha256: hash })),
  }
  // The same content keeps its date, so importing it again changes nothing.
  if (previous !== undefined && JSON.stringify({ ...previous, retrieved: '' }) === JSON.stringify({ ...next, retrieved: '' })) next.retrieved = previous.retrieved

  const held = new Map([...walk(ROOT, SNAPSHOT), ...walk(ROOT, SHIPPED)].filter((path) => path !== SOURCE).map((path) => [path, lstatSync(join(ROOT, path)).isFile() ? sha256(readFileSync(join(ROOT, path))) : null]))
  const wanted = new Set(entries.map((entry) => entry.dest))
  const removed = [...held.keys()].filter((path) => !wanted.has(path))
  // A destination held as something else, such as a symbolic link, is replaced, not written through.
  removeFiles([...held.keys()].filter((path) => !wanted.has(path) || held.get(path) === null))
  for (const { dest, bytes } of entries) {
    mkdirSync(dirname(join(ROOT, dest)), { recursive: true })
    writeFileSync(join(ROOT, dest), bytes)
  }
  writeFileSync(join(ROOT, SOURCE), `${JSON.stringify(next, null, 2)}\n`)

  report('Added', entries.filter((entry) => !held.has(entry.dest)).map((entry) => entry.dest))
  report('Changed', entries.filter((entry) => held.has(entry.dest) && held.get(entry.dest) !== entry.sha256).map((entry) => entry.dest))
  report('Removed', removed)
  report('Removed tokens still used in web/src', removedTokensInUse(committedStyles(), shippedStyles()))
}

function check() {
  const { files } = readJson(join(ROOT, SOURCE))
  if (!Array.isArray(files) || files.length === 0) throw new Refusal(`${SOURCE} lists no files`)
  const listed = new Map(files.map((file) => [file.dest, file.sha256]))
  const held = [...walk(ROOT, SNAPSHOT), ...walk(ROOT, SHIPPED)].filter((path) => path !== SOURCE)
  const problems = []
  for (const path of held) {
    if (!listed.has(path)) problems.push(`unexpected: ${path}`)
    else if (!lstatSync(join(ROOT, path)).isFile() || sha256(readFileSync(join(ROOT, path))) !== listed.get(path)) problems.push(`changed: ${path}`)
  }
  for (const path of listed.keys()) if (!held.includes(path)) problems.push(`missing: ${path}`)
  if (problems.length > 0) throw new Refusal(`the design files are not what ${SOURCE} records (docs/internal/design-export.md, Provenance Rule):\n  ${problems.join('\n  ')}`)
  console.log(`Design files: ${files.length} match ${SOURCE}.`)
}

const args = process.argv.slice(2)
try {
  if (args.length === 1 && args[0] === '--check') check()
  else if (args.length === 2 && !args.some((arg) => arg.startsWith('-'))) importDesign(args[0], args[1])
  else {
    console.error('Usage: node scripts/design-import.mjs <prototype-dir> <design-system-dir>\n       node scripts/design-import.mjs --check')
    process.exit(2)
  }
} catch (error) {
  if (!(error instanceof Refusal)) throw error
  console.error(`design-import: ${error.message}`)
  process.exit(1)
}
