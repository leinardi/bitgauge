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

import { languageName } from '@/lib/languageName'

describe('languageName', () => {
  it('names a language in itself, and Chinese by its script', () => {
    expect(['en', 'cs', 'pt-BR', 'zh-CN'].map(languageName)).toEqual(['English', 'čeština', 'português (Brasil)', '简体中文'])
  })
})
