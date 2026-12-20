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

import { expect, it } from 'vitest'

import { midSentence, sentence } from '@/lib/midSentence'

it('lowercases a name inside a sentence, except in German', () => {
  expect(midSentence('Idle latency', 'en')).toBe('idle latency')
  expect(midSentence('Загрузка', 'ru')).toBe('загрузка')
  expect(midSentence('Latenz im Leerlauf', 'de')).toBe('Latenz im Leerlauf')
})

it('capitalizes a sentence where it starts, and no name inside it', () => {
  expect(sentence('latency and download completed.', 'en')).toBe('Latency and download completed.')
  expect(sentence('Terminé : latence et téléchargement.', 'fr')).toBe('Terminé : latence et téléchargement.')
})
