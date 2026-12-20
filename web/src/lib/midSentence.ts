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

/**
 * A name shown on its own ("Download"), as it reads inside a sentence or after another word
 * ("8 s (download)"). German nouns keep their capital everywhere.
 */
export function midSentence(name: string, locale: string): string {
  return locale === 'de' ? name : name.toLocaleLowerCase(locale)
}

/** A message as a sentence of its own: it may start with an inserted name, which is in its mid-sentence form. */
export function sentence(message: string, locale: string): string {
  return message.charAt(0).toLocaleUpperCase(locale) + message.slice(1)
}
