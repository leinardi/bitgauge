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

// Each locale's plural forms (ui/i18n-a11y.md section 1.5), through vue-i18n as the application sets
// it up; the locales include some that ship no catalog yet.

import { describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'

import { createAppI18n, SUPPORTED_LOCALES } from '@/i18n'
import { pluralForms, pluralRules } from '@/i18n/plurals'

const COUNTS = [0, 1, 2, 5, 11, 12, 21, 22, 25, 1_000_000]
const TWO = ['many', 'one', 'many', 'many', 'many', 'many', 'many', 'many', 'many', 'many']
const ZERO_IS_ONE = ['one', ...TWO.slice(1)]
const EAST_SLAVIC = ['many', 'one', 'few', 'many', 'many', 'many', 'one', 'few', 'many', 'many']
const FORMS: Record<string, string[]> = {
  en: TWO,
  it: TWO,
  de: TWO,
  es: TWO,
  nl: TWO,
  sv: TWO,
  fr: ZERO_IS_ONE,
  'pt-BR': ZERO_IS_ONE,
  pl: ['many', 'one', 'few', 'many', 'many', 'many', 'many', 'few', 'many', 'many'],
  cs: ['many', 'one', 'few', 'many', 'many', 'many', 'many', 'many', 'many', 'many'],
  ru: EAST_SLAVIC,
  uk: EAST_SLAVIC,
  'zh-CN': COUNTS.map(() => 'many'),
}
const MESSAGES: Record<number, string> = { 1: 'many', 2: 'one | many', 3: 'one | few | many' }

describe('pluralRules', () => {
  it.each(Object.entries(FORMS))('takes the form %s needs for each count', (locale, forms) => {
    const count = MESSAGES[pluralForms(locale)] ?? ''
    expect(pluralForms(locale)).toBe(new Set(forms).size)
    const { t } = createI18n({ legacy: false, locale, messages: { [locale]: { count } }, pluralRules: pluralRules([locale]) }).global
    /* eslint-disable @intlify/vue-i18n/no-missing-keys -- The test's own message, not the catalog's. */
    expect(COUNTS.map((n) => t('count', {}, n))).toEqual(forms)
    expect(COUNTS.map((n) => t('count', { n }))).toEqual(forms)
    /* eslint-enable @intlify/vue-i18n/no-missing-keys */
  })

  it('takes the last form for a fraction, and never one the message lacks', () => {
    const { pl, cs, fr } = pluralRules(['pl', 'cs', 'fr'])
    expect([pl?.(1.5, 3), cs?.(1.5, 3), fr?.(1.5, 2)]).toEqual([2, 2, 1])
    expect([pl?.(1, 2), pl?.(2, 2), pl?.(5, 2), pl?.(2, 1)]).toEqual([0, 1, 1, 0])
  })

  it('are the application’s, for every shipped locale', () => {
    const { pluralRules: rules } = createAppI18n('', ['en']).global
    expect(Object.keys(rules)).toEqual([...SUPPORTED_LOCALES])
    expect(rules.fr?.(0, 2)).toBe(0)
  })
})
