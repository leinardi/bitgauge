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

// The unit labels of ui/i18n-a11y.md section 1.3: BitGauge's own decimal units, which a language
// that writes them differently replaces. Exports and URL parameters never use them.

interface UnitLabels {
  bytes: readonly string[]
  bitRates: readonly string[]
  byteRates: readonly string[]
  /** The prefixes an axis puts after a bare number: thousands, millions, and so on. */
  prefixes: readonly string[]
  milliseconds: string
  seconds: string
  minutes: string
  hours: string
  days: string
}

const COMMON: UnitLabels = {
  bytes: ['B', 'kB', 'MB', 'GB', 'TB'],
  bitRates: ['kbit/s', 'Mbit/s', 'Gbit/s'],
  byteRates: ['kB/s', 'MB/s', 'GB/s'],
  prefixes: ['k', 'M', 'G', 'T'],
  milliseconds: 'ms',
  seconds: 's',
  minutes: 'min',
  hours: 'h',
  days: 'd',
}

/** What Russian and Ukrainian share; their bits, minutes and hours differ. */
const CYRILLIC = {
  bytes: ['Б', 'кБ', 'МБ', 'ГБ', 'ТБ'],
  byteRates: ['кБ/с', 'МБ/с', 'ГБ/с'],
  prefixes: ['к', 'М', 'Г', 'Т'],
  milliseconds: 'мс',
  seconds: 'с',
  days: 'д',
}

const OWN: Readonly<Record<string, Partial<UnitLabels>>> = {
  // French counts in octets and keeps the bit units.
  fr: { bytes: ['o', 'ko', 'Mo', 'Go', 'To'], byteRates: ['ko/s', 'Mo/s', 'Go/s'], days: 'j' },
  it: { days: 'g' },
  nl: { hours: 'u' },
  ru: { ...CYRILLIC, bitRates: ['кбит/с', 'Мбит/с', 'Гбит/с'], minutes: 'мин', hours: 'ч' },
  uk: { ...CYRILLIC, bitRates: ['кбіт/с', 'Мбіт/с', 'Гбіт/с'], minutes: 'хв', hours: 'год' },
  'zh-CN': { days: '天' },
}

export function unitLabels(locale: string): UnitLabels {
  return { ...COMMON, ...OWN[locale] }
}
