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

import { punctuation } from '@/lib/punctuation'

describe('punctuation', () => {
  it('joins with Latin marks and a space', () => {
    for (const locale of ['en', 'de', 'pl', 'pt-BR']) {
      const marks = punctuation(locale)
      expect(['a', 'b'].join(marks.names)).toBe('a, b')
      expect(['a', 'b'].join(marks.comma)).toBe('a, b')
      expect(['a', 'b'].join(marks.semicolon)).toBe('a; b')
      expect(['a', 'b'].join(marks.colon)).toBe('a: b')
      expect(['One.', 'Two.'].join(marks.sentence)).toBe('One. Two.')
      expect(`a${marks.aside[0]}b${marks.aside[1]}`).toBe('a (b)')
    }
  })

  it('joins Chinese with full-width marks and no space', () => {
    const marks = punctuation('zh-CN')
    expect(['延迟', '下载'].join(marks.names)).toBe('延迟、下载')
    expect(['甲', '乙'].join(marks.semicolon)).toBe('甲；乙')
    expect(['一。', '二。'].join(marks.sentence)).toBe('一。二。')
  })
})
