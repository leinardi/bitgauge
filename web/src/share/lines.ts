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
// How the share image's texts fit their boxes (share-panel.md "Share image layout"), as the
// preview's CSS breaks and cuts them: text with Chinese characters breaks beside any of them,
// everything else at its spaces only, and a cut never splits a character a reader sees as one.

/** Whether a text fits on one line. */
type Fits = (text: string) => boolean

const HAN = /\p{Script=Han}/u
/** Chinese characters, with the punctuation and full-width forms set among them. */
const WIDE = /[\p{Script=Han}\u{3000}-\u{303f}\u{ff00}-\u{ffef}]/u
/** What a line never starts with: closing marks, and what belongs to the character before. */
const CLOSING = /^[\p{Pe}\p{Pf}\p{M}\u{a0},.;:!?%…，。、；：！？％]/u
/** What a line never ends with. */
const OPENING = /[\p{Ps}\p{Pi}\u{a0}]$/u

/** A word as the pieces a line may break between; one piece without Chinese characters. */
function pieces(word: string): string[] {
  if (!HAN.test(word)) {
    return [word]
  }
  const found: string[] = []
  let before = ''
  for (const char of word) {
    if (before !== '' && (WIDE.test(before) || WIDE.test(char)) && !CLOSING.test(char) && !OPENING.test(before)) {
      found.push(char)
    } else {
      found.push((found.pop() ?? '') + char)
    }
    before = char
  }
  return found
}

/** `text` broken into lines that fit; a piece that fits on no line has one of its own. */
export function wrapText(text: string, fits: Fits): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    pieces(word).forEach((piece, index) => {
      const next = line === '' ? piece : `${line}${index === 0 ? ' ' : ''}${piece}`
      if (line !== '' && !fits(next)) {
        lines.push(line)
        line = piece
      } else {
        line = next
      }
    })
  }
  return [...lines, line]
}

/** `text` cut to fit with an ellipsis at the end, as text-overflow: ellipsis. */
export function cutText(text: string, fits: Fits): string {
  if (fits(text)) {
    return text
  }
  const characters = Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), ({ segment }) => segment)
  while (characters.length > 0 && !fits(`${characters.join('')}…`)) {
    characters.pop()
  }
  return `${characters.join('')}…`
}
