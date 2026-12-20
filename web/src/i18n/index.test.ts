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

// The locale detection of ui/i18n-a11y.md section 1.2: the lang parameter, then the language
// stored on the Settings screen, then the browser, then English. The catalogs' completeness is
// locales.test.ts, their plural forms plurals.test.ts.

import { describe, expect, it } from 'vitest'

import { detectLocale, resolveLocale } from '@/i18n'

describe('detectLocale', () => {
  const SHIPPED = ['en', 'it']

  it.each([
    ['?lang=en', ['de-AT'], 'en'],
    ['?LANG=EN', [], 'en'],
    ['?lang=it', ['en-US'], 'it'],
    ['?LANG=IT', [], 'it'],
    ['?lang=xx', ['it-IT'], 'it'],
    ['', ['it-CH', 'en-US'], 'it'],
    ['', ['fr-FR', 'it-IT'], 'it'],
    ['?lang=xx', ['en-GB'], 'en'],
    ['', ['de-AT', 'en-US'], 'en'],
    ['', ['de'], 'en'],
    ['', [], 'en'],
  ])('reads %j with the browser languages %j as %s', (search, languages, locale) => {
    expect(detectLocale(search, languages, null, SHIPPED)).toBe(locale)
  })

  it.each([
    ['', ['de-AT'], 'EN', 'en'],
    ['', ['en-US'], 'it', 'it'],
    ['?lang=en', ['it-IT'], 'it', 'en'],
    ['?lang=it', ['en-US'], 'en', 'it'],
    ['?lang=xx', [], 'en', 'en'],
    // A stored language that is not shipped is passed over for the browser's.
    ['', ['en-US'], 'xx', 'en'],
    ['', [], 'xx', 'en'],
  ])('reads %j with the browser languages %j and the stored %s as %s', (search, languages, stored, locale) => {
    expect(detectLocale(search, languages, stored, SHIPPED)).toBe(locale)
  })
})

describe('regional tags', () => {
  const SHIPPED = ['en', 'de', 'pt-BR', 'zh-CN']

  it.each([
    ['pt-br', 'pt-BR'],
    ['pt', 'pt-BR'],
    ['pt-PT', 'pt-BR'],
    ['ZH-cn', 'zh-CN'],
    ['zh', 'zh-CN'],
    ['zh-SG', 'zh-CN'],
    ['zh-Hans', 'zh-CN'],
    ['zh-Hans-HK', 'zh-CN'],
    ['zh-TW', null],
    ['zh-HK', null],
    ['zh-MO', null],
    ['zh-Hant', null],
    ['zh-Hant-TW', null],
    ['de-AT', null],
  ])('resolves %s to %s', (tag, locale) => {
    expect(resolveLocale(tag, SHIPPED)).toBe(locale)
  })

  it('finds the shipped Brazilian Portuguese from any Portuguese', () => {
    expect([resolveLocale('pt'), resolveLocale('PT-br'), detectLocale('', ['pt-PT', 'en'])]).toEqual(['pt-BR', 'pt-BR', 'pt-BR'])
  })

  it('finds the shipped Simplified Chinese from its tags, and nothing for Traditional Chinese', () => {
    expect([resolveLocale('zh'), resolveLocale('zh-Hans-SG'), detectLocale('', ['zh-CN', 'en'])]).toEqual(['zh-CN', 'zh-CN', 'zh-CN'])
    expect([resolveLocale('zh-TW'), detectLocale('', ['zh-TW', 'zh-Hant', 'fr'])]).toEqual([null, 'fr'])
  })

  it('names nothing that is not shipped', () => {
    expect([resolveLocale('pt', ['en']), resolveLocale('zh-CN', ['en'])]).toEqual([null, null])
  })

  it.each([
    [['zh-TW', 'de'], 'de'],
    [['zh-TW'], 'en'],
    [['zh-Hant-HK', 'zh-Hans'], 'zh-CN'],
    [['zh'], 'zh-CN'],
    [['pt-PT', 'de'], 'pt-BR'],
    [['de-AT', 'zh-CN'], 'de'],
  ])('starts in the first browser language of %j that is shipped, never Simplified for Traditional Chinese: %s', (languages, locale) => {
    expect(detectLocale('', languages, null, SHIPPED)).toBe(locale)
  })

  it('reads the parameter and the stored language the same way', () => {
    expect(detectLocale('?lang=pt-br', ['de'], null, SHIPPED)).toBe('pt-BR')
    expect(detectLocale('?lang=zh-TW', ['de'], null, SHIPPED)).toBe('de')
    expect(detectLocale('', ['de'], 'ZH-cn', SHIPPED)).toBe('zh-CN')
    expect(detectLocale('', ['de'], 'zh-TW', SHIPPED)).toBe('de')
  })
})
