<!--
  This file is part of BitGauge.

  Copyright (c) 2026 Roberto Leinardi

  BitGauge is free software: you can redistribute it and/or modify
  it under the terms of the GNU General Public License as published by
  the Free Software Foundation, either version 3 of the License, or
  (at your option) any later version.

  BitGauge is distributed in the hope that it will be useful,
  but WITHOUT ANY WARRANTY; without even the implied warranty of
  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  GNU General Public License for more details.

  You should have received a copy of the GNU General Public License
  along with BitGauge.  If not, see <http://www.gnu.org/licenses/>.
-->
<script setup lang="ts">
import { Languages, Monitor, Moon, Sun } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import { useSettingsForm } from '@/components/settings/form'
import SegmentedControl from '@/components/settings/SegmentedControl.vue'
import SettingRow from '@/components/settings/SettingRow.vue'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useTheme } from '@/composables/useTheme'
import { detectLocale, loadLocaleMessages, SUPPORTED_LOCALES } from '@/i18n'
import { languageName } from '@/lib/languageName'
import type { ThemeChoice } from '@/lib/settingsStorage'

// The theme and the language (ui/screens.md section 4, kit Settings.dc.html): the theme in effect,
// as the header shows and switches it (a `theme` URL parameter over the stored one), and the
// shipped locales only, each named in its own language. A language chosen here applies at once and
// is the second step of locale detection on the next load (ui/i18n-a11y.md section 1.2).

const composer = useI18n({ useScope: 'global' })
const { t, locale } = composer
const form = useSettingsForm()
const { choice } = useTheme()

const theme = computed({
  get: () => choice.value,
  set: (next: ThemeChoice) => form.set({ theme: next }),
})
const themes = computed(() => [
  { value: 'light' as const, label: t('settings.values.light'), icon: Sun },
  { value: 'dark' as const, label: t('settings.values.dark'), icon: Moon },
  { value: 'system' as const, label: t('settings.values.system'), icon: Monitor },
])

const languages = computed(() => SUPPORTED_LOCALES.map((tag) => ({ tag, name: languageName(tag) })))

// Choosing the stored language again tries again: its catalog may have failed to load, which leaves
// the page in another one. Not a shallowRef, which would run the watcher at every edit of a setting.
const choices = ref(0)

// Follow edits and resets alike; a reset returns to browser-language detection.
watch([() => form.valueOf('lang'), choices], async ([tag], _previous, onCleanup) => {
  let cancelled = false
  onCleanup(() => { cancelled = true })
  const next = detectLocale('', navigator.languages ?? [], typeof tag === 'string' ? tag : null)
  await loadLocaleMessages({ global: composer }, next)
  if (!cancelled) {
    locale.value = next
    document.documentElement.lang = next
  }
}, { immediate: true })

function choose(tag: unknown): void {
  const shipped = SUPPORTED_LOCALES.find((supported) => supported === tag)
  if (shipped !== undefined) {
    form.set({ lang: shipped })
    choices.value += 1
  }
}
</script>

<template>
  <SettingRow
    :title="t('settings.theme.title')"
    :changed="form.changed.value.has('theme')"
    :linked="form.linked.value.has('theme')"
  >
    <SegmentedControl
      v-model="theme"
      :options="themes"
      :label="t('settings.theme.title')"
    />
  </SettingRow>
  <SettingRow
    :title="t('settings.language.title')"
    :caption="t('settings.language.caption')"
    :changed="form.changed.value.has('lang')"
    :linked="form.linked.value.has('lang')"
  >
    <Select
      :model-value="locale"
      @update:model-value="choose"
    >
      <SelectTrigger
        :aria-label="t('settings.language.title')"
        class="h-(--input-h)! w-50 gap-2 rounded-(--radius-md) border-(--border-default) bg-(--surface-1)! px-3 py-0 text-(length:--text-sm) text-foreground shadow-none [&_svg]:size-3.5"
      >
        <Languages
          class="size-3.5 text-(--fg-faint)"
          aria-hidden="true"
        />
        <SelectValue class="flex-1 text-left" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          v-for="language in languages"
          :key="language.tag"
          :value="language.tag"
        >
          {{ language.name }}
        </SelectItem>
      </SelectContent>
    </Select>
  </SettingRow>
</template>
