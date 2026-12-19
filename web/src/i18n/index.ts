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

import { createI18n } from 'vue-i18n'

import a11y from '@/i18n/locales/en/a11y.json'
import about from '@/i18n/locales/en/about.json'
import app from '@/i18n/locales/en/app.json'
import errors from '@/i18n/locales/en/errors.json'
import history from '@/i18n/locales/en/history.json'
import notices from '@/i18n/locales/en/notices.json'
import result from '@/i18n/locales/en/result.json'
import settings from '@/i18n/locales/en/settings.json'
import share from '@/i18n/locales/en/share.json'
import test from '@/i18n/locales/en/test.json'
import { pluralRules } from '@/i18n/plurals'

// vue-i18n in Composition API mode (ui/i18n-a11y.md section 1): one catalog per language, a file
// per screen or shared component group, each holding its own namespace. English is the source and
// the fallback.

const en = { ...app, ...test, ...notices, ...errors, ...history, ...settings, ...about, ...result, ...share, ...a11y }

type Messages = typeof en

/** The shipped locales, which the Settings screen offers. */
export const SUPPORTED_LOCALES = ['en', 'cs', 'de', 'es', 'fr', 'it', 'nl', 'pl', 'pt-BR', 'ru', 'sv', 'uk', 'zh-CN'] as const
type Locale = (typeof SUPPORTED_LOCALES)[number]

const CATALOGS: Readonly<Record<Exclude<Locale, 'en'>, () => Promise<{ default: Messages }>>> = {
  cs: () => import('@/i18n/locales/cs'),
  de: () => import('@/i18n/locales/de'),
  es: () => import('@/i18n/locales/es'),
  fr: () => import('@/i18n/locales/fr'),
  it: () => import('@/i18n/locales/it'),
  nl: () => import('@/i18n/locales/nl'),
  pl: () => import('@/i18n/locales/pl'),
  'pt-BR': () => import('@/i18n/locales/pt-BR'),
  ru: () => import('@/i18n/locales/ru'),
  sv: () => import('@/i18n/locales/sv'),
  uk: () => import('@/i18n/locales/uk'),
  'zh-CN': () => import('@/i18n/locales/zh-CN'),
}

/** Load non-English catalogs only when requested, keeping English as the fallback. */
export async function loadLocaleMessages(i18n: { global: {
  availableLocales: readonly string[]
  setLocaleMessage: (locale: string, messages: Messages) => void
} }, locale: string): Promise<void> {
  const load = (CATALOGS as Readonly<Record<string, (typeof CATALOGS)[keyof typeof CATALOGS] | undefined>>)[locale]
  if (load !== undefined && !i18n.global.availableLocales.includes(locale)) {
    const { default: messages } = await load()
    i18n.global.setLocaleMessage(locale, messages)
  }
}

const SIMPLIFIED_CHINESE = /^zh(-cn|-sg|-hans(-.+)?)?$/

/**
 * The supported locale a language tag names, in its canonical form (section 1.2): whatever the
 * tag's case, every Portuguese is the Brazilian one, and Simplified Chinese is zh-CN, which
 * Traditional Chinese is not.
 */
export function resolveLocale(tag: string, supported: readonly string[] = SUPPORTED_LOCALES): string | null {
  const lower = tag.toLowerCase()
  const named = lower === 'pt' || lower.startsWith('pt-') ? 'pt-br' : SIMPLIFIED_CHINESE.test(lower) ? 'zh-cn' : lower
  return supported.find((locale) => locale.toLowerCase() === named) ?? null
}

/** A browser language: its own locale, else its language's; a Chinese tag has no other to fall back on. */
function browserLocale(tag: string, supported: readonly string[]): string | null {
  const language = tag.split('-')[0] ?? ''
  return resolveLocale(tag, supported) ?? (language.toLowerCase() === 'zh' ? null : resolveLocale(language, supported))
}

/** The `lang` URL parameter's value; parameter names match case-insensitively (url-params.md section 1). */
function langParam(search: string): string | null {
  for (const [name, value] of new URLSearchParams(search)) {
    if (name.toLowerCase() === 'lang') {
      return value
    }
  }
  return null
}

/**
 * The locale of section 1.2: the `lang` URL parameter when supported; the language stored on the
 * Settings screen when supported; the first supported browser language, by its language subtag
 * when the full tag is not supported; English.
 */
export function detectLocale(search: string, languages: readonly string[], stored: string | null = null, supported: readonly string[] = SUPPORTED_LOCALES): string {
  for (const tag of [langParam(search), stored]) {
    const named = tag === null ? null : resolveLocale(tag, supported)
    if (named !== null) {
      return named
    }
  }
  for (const tag of languages) {
    const match = browserLocale(tag, supported)
    if (match !== null) {
      return match
    }
  }
  return 'en'
}

/** The application's i18n instance, with `<html lang>` set to the detected locale. */
export function createAppI18n(search: string, languages: readonly string[], stored: string | null = null) {
  const locale = detectLocale(search, languages, stored)
  document.documentElement.lang = locale
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages: { en },
    pluralRules: pluralRules(SUPPORTED_LOCALES),
  })
}
