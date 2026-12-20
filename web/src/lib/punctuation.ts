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
// What joins texts that code puts together, names into a list or sentences into a paragraph, in
// the page's language (ui/i18n-a11y.md section 1.5). Intl.ListFormat writes a list that ends in
// "and" or "or"; these are for the ones that only go on. Text inside one message has its own.

interface Punctuation {
  /** Between names: "Latency, Download". */
  names: string
  /** Between parts of one sentence. */
  comma: string
  semicolon: string
  /** Between a name and what it introduces. */
  colon: string
  /** Between phrases that read on as one: "with context VPN in the last 7 days". */
  phrase: string
  /** Between sentences. */
  sentence: string
  /** Around an aside, with the space before it. */
  aside: readonly [string, string]
}

const COMMON: Punctuation = { names: ', ', comma: ', ', semicolon: '; ', colon: ': ', phrase: ' ', sentence: ' ', aside: [' (', ')'] }

// Full-width marks bring their own space.
const OWN: Readonly<Record<string, Punctuation>> = {
  'zh-CN': { names: '、', comma: '，', semicolon: '；', colon: '：', phrase: '、', sentence: '', aside: ['（', '）'] },
}

export function punctuation(locale: string): Punctuation {
  return OWN[locale] ?? COMMON
}
