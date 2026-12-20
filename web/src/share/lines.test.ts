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
import { describe, expect, it } from 'vitest'

import { cutText, wrapText } from '@/share/lines'

/** At most `max` columns wide, a full-width character counting twice. */
const within = (max: number) => (text: string) => [...text].reduce((width, char) => width + (/[\p{Script=Han}，。、；：（）]/u.test(char) ? 2 : 1), 0) <= max

describe('wrapText', () => {
  it('breaks text without Chinese characters at its spaces only', () => {
    expect(wrapText('low confidence: unstable', within(14))).toEqual(['low', 'confidence:', 'unstable'])
    expect(wrapText('insufficient', within(4))).toEqual(['insufficient'])
    expect(wrapText('a/b-c.d,e', within(3))).toEqual(['a/b-c.d,e'])
    expect(wrapText('niska pewność: niestabilne', within(14))).toEqual(['niska pewność:', 'niestabilne'])
  })

  it('breaks between Chinese characters', () => {
    expect(wrapText('置信度低不稳定', within(6))).toEqual(['置信度', '低不稳', '定'])
  })

  it('never starts a line with closing punctuation or ends one with an opening mark', () => {
    const text = '置信度低：不稳定、样本少（仅下载），已停止。'
    for (let max = 4; max <= 40; max += 1) {
      const lines = wrapText(text, within(max))
      expect(lines.join('')).toBe(text)
      for (const line of lines) {
        expect(line).not.toMatch(/^[，。、；：）]/)
        expect(line).not.toMatch(/（$/)
      }
    }
  })

  it('keeps a number with its unit and a Latin name whole', () => {
    for (let max = 2; max <= 30; max += 1) {
      const lines = wrapText('已使用 10\u{a0}MB，通过HTTP/2测量', within(max))
      expect(lines.filter((line) => line.includes('10\u{a0}MB'))).toHaveLength(1)
      expect(lines.filter((line) => line.includes('HTTP/2'))).toHaveLength(1)
    }
    expect(wrapText('通过HTTP/2测量', within(6))).toEqual(['通过', 'HTTP/2', '测量'])
  })
})

describe('cutText', () => {
  it('leaves a text that fits', () => {
    expect(cutText('Home Wi-Fi', within(10))).toBe('Home Wi-Fi')
  })

  it.each([
    ['an emoji sequence', '👩‍🔬'],
    ['a flag', '🇵🇱'],
    ['a decomposed letter', 'e\u{301}'],
  ])('cuts %s whole at every width', (_name, character) => {
    const text = `a${character}b${character}c`
    const whole = ['', 'a', `a${character}`, `a${character}b`, `a${character}b${character}`].map((kept) => `${kept}…`)
    for (let max = 0; max < [...text].length; max += 1) {
      expect(whole).toContain(cutText(text, within(max)))
    }
  })
})
