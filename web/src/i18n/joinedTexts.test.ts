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
// @vitest-environment jsdom

// The texts code joins from several messages read as Chinese in Chinese: full-width marks between
// the parts and no space between sentences (ui/i18n-a11y.md section 1.5). The other tests of each
// hold the English.

import { beforeAll, describe, expect, it } from 'vitest'

import { resultSummary } from '@/components/a11y/announce'
import { compare, comparisonText } from '@/components/history/compare'
import { noMatchBody } from '@/components/history/noMatch'
import { settingValue } from '@/components/settings/changes'
import { stopWording } from '@/components/test/stop'
import type { Wording } from '@/components/test/wording'
import { demoHistoryResults } from '@/demo/history'
import { NO_FILTER } from '@/history/filters'
import { createAppI18n, loadLocaleMessages } from '@/i18n'
import { plainText } from '@/lib/timeText'
import { shareContent } from '@/share/content'
import { shareView } from '@/share/summary'

const locale = 'zh-CN'
const results = demoHistoryResults('populated')
let wording: Wording

beforeAll(async () => {
  const i18n = createAppI18n('?lang=zh-CN', ['en'])
  await loadLocaleMessages(i18n, locale)
  wording = { t: i18n.global.t as unknown as Wording['t'], locale }
})

/** A Latin comma, semicolon or colon before a space, or a space around a Chinese full stop. */
const LATIN_JOIN = /[,;:] |。 | 。/u

describe('texts joined in Chinese', () => {
  it('a list of names', () => {
    expect(settingValue('phases', ['idle', 'download'], wording.t, locale)).toBe('延迟、下载')
  })

  it('the no-match text', () => {
    expect(plainText(noMatchBody({ ...NO_FILTER, contexts: ['VPN'], range: { kind: 'days', days: 7 }, q: 'a' }, 48, wording))).toBe('没有网络环境为 VPN、最近 7 天的结果与“a”匹配。历史记录中的 48 条结果仍全部保留。')
  })

  it('the spoken summary, the stop notice and the shared text of every demo result', () => {
    expect(results.length).toBeGreaterThan(3)
    for (const result of results) {
      const texts = [
        resultSummary(result, 'bits', wording),
        stopWording({ code: 'stopped-early', direction: 'download', coveredMs: 0 }, { ...wording, result }).body,
        ...shareView(shareContent(result, true), 'bits', wording).lines,
      ]
      for (const text of texts) {
        expect(text).not.toBe('')
        expect(text).not.toMatch(LATIN_JOIN)
      }
    }
  })

  it('the spoken quality scores', () => {
    const scored = results.find((result) => result.scores !== undefined)
    expect(scored).toBeDefined()
    expect(scored === undefined ? '' : resultSummary(scored, 'bits', wording)).toMatch(/流媒体\S+，游戏\S+，视频通话\S+。/u)
  })

  it('a copied comparison', () => {
    const [x, y] = results
    if (x === undefined || y === undefined) {
      throw new Error('two demo results')
    }
    const comparison = compare(x, y, 'bits', locale, wording.t)
    expect(comparisonText(comparison, { a: '甲', b: '乙' }, locale, wording.t)).not.toMatch(LATIN_JOIN)
    expect(comparison.warning ?? '').not.toMatch(LATIN_JOIN)
  })
})
