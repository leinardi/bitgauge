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
import { ChevronDown, ChevronUp, SlidersHorizontal } from '@lucide/vue'
import { inject, shallowRef, useId } from 'vue'
import { routerKey } from 'vue-router'

import AppButton from '@/components/actions/AppButton.vue'
import { type Choice, commandOf, DEFAULTS, NAMES, queryOf, restore, save, SPEEDS } from '@/demo/choice'
import { continuousFixtureId } from '@/demo/continuousResults'
import { chooseHistory, chooseScenario, onScriptedStop } from '@/demo/control'
import { inputClass, rowClass, segmentClass, segmentGroupClass, selectClass } from '@/demo/panel/classes'
import AboutControls from '@/demo/panel/AboutControls.vue'
import HistoryControls from '@/demo/panel/HistoryControls.vue'
import ResultControls from '@/demo/panel/ResultControls.vue'
import TestControls from '@/demo/panel/TestControls.vue'
import { DEMO_SCENARIOS, isScenarioName } from '@/demo/scenarios'
import { readBasePath } from '@/router/base'

// The demo panel (frontend.md section 9), the UI kit's Demo state panel as far as the app goes: the
// scenario and the speed here, then the Test screen, History, Result detail and About sections
// (demo/panel/): a forced state, a CPU-bound Worker, the error kind, the responsiveness case, the
// timer resolution, the History variant and Compare B, the Result detail's responsiveness and
// confidence per direction, and the compatibility layers. It exists in demo builds only,
// so its words are the kit's, not translated. The choice is kept in localStorage (demo/choice.ts)
// and applied by loading the page again with the scenario's URL parameters, so every scenario
// starts from a fresh page; one that starts does so through the Start button, as a user would.

const props = withDefaults(defineProps<{ navigate?: (url: string) => void }>(), {
  navigate: (url: string) => window.location.assign(url),
})

/** How long the panel waits for the Start button of a scenario that starts. */
const START_TRIES = 100
const START_POLL_MS = 100

const TEXT = {
  panel: 'Demo state',
  title: 'Demo',
  reset: 'Reset',
  collapse: 'Collapse demo panel',
  expand: 'Expand demo panel',
  run: 'Run',
  scenario: 'Scenario',
  speed: 'Speed',
  startNote: 'Start with the button or Enter; Escape stops.',
}

// The app's router; none where the panel is mounted on its own, as in its tests.
const router = inject(routerKey, null)
const choice = shallowRef(restore(localStorage))
const command = commandOf(choice.value)
const current = DEMO_SCENARIOS[command.scenario]
chooseScenario(command)
chooseHistory({
  variant: choice.value.history,
  compareB: choice.value.compareB,
  ...(choice.value.resultKind === 'continuous' ? { continuous: { length: choice.value.resultLength, responsiveness: choice.value.resultResponsiveness } } : {}),
})
// The Result detail's Continuous choice opens its result once the page has loaded with it in the
// history, through the router: the build's assets are relative to the page, so loading /result/
// itself would ask for them there.
if (choice.value.openResult) {
  choice.value = { ...choice.value, openResult: false }
  save(localStorage, choice.value)
  void router?.push({ name: 'result', params: { id: continuousFixtureId(choice.value.resultLength) } })
}
const ids = { scenario: useId() }

/**
 * Presses Start once the Test screen offers it, for a scenario that runs as soon as it is chosen:
 * the button is there and usable, which it marks with aria-disabled rather than disabled.
 */
function startWhenReady(tries: number): void {
  const button = document.querySelector<HTMLButtonElement>('[data-testid="start-button"]')
  if (button !== null && button.getAttribute('aria-disabled') !== 'true') {
    button.click()
  } else if (tries > 0) {
    window.setTimeout(() => startWhenReady(tries - 1), START_POLL_MS)
  }
}

if (current.start) {
  window.setTimeout(() => startWhenReady(START_TRIES), START_POLL_MS)
}

// A scripted stop presses the same button, which a run shows as Stop, as the user would.
onScriptedStop(() => document.querySelector<HTMLButtonElement>('[data-testid="start-button"]')?.click())

/**
 * The page to load again: this one, or the app's root from a page below one of its screens, such
 * as /result/<id>, where the build's relative assets would resolve below that page.
 */
function reloadPath(): string {
  const base = readBasePath(document)
  const path = window.location.pathname
  return path.startsWith(base) && !path.slice(base.length).includes('/') ? path : base
}

/** Keeps a new choice and loads the page again with its scenario's URL parameters. */
function apply(patch: Partial<Choice>): void {
  const next = { ...choice.value, ...patch }
  choice.value = next
  save(localStorage, next)
  const query = queryOf(next)
  props.navigate(`${reloadPath()}${query === '' ? '' : `?${query}`}`)
}

function toggle(): void {
  choice.value = { ...choice.value, open: !choice.value.open }
  save(localStorage, choice.value)
}

function reset(): void {
  apply({ ...DEFAULTS, open: true })
}

function selected(event: Event): string {
  return (event.target as HTMLSelectElement).value
}

function onScenario(event: Event): void {
  const value = selected(event)
  if (isScenarioName(value)) {
    apply({ scenario: value, forceState: '' })
  }
}

// The old kit's panel (kit.css .demo): centered under the top edge; in the compact layout, open at the
// right edge and closed as a pill just left of the theme button.
const OPEN_CLASS =
  'w-(--demo-w) rounded-(--radius-lg) border border-input shadow-(--shadow-pop) max-desktop:right-3 max-desktop:max-h-[calc(100vh_-_2*var(--space-2))] max-desktop:w-[min(var(--demo-w-compact),calc(100vw_-_2*var(--space-3)))]'
const CLOSED_CLASS = 'w-auto rounded-full border border-(--primary-border) max-desktop:right-[calc(var(--layout-gutter-compact)_+_var(--control-h-touch)_+_var(--space-2))]'
</script>

<template>
  <aside
    :aria-label="TEXT.panel"
    data-testid="demo-panel"
    class="fixed top-2.5 left-1/2 z-(--z-skip-link) flex max-h-(--demo-max-h) -translate-x-1/2 flex-col bg-card font-sans text-foreground max-desktop:top-2 max-desktop:left-auto max-desktop:translate-x-0"
    :class="choice.open ? OPEN_CLASS : CLOSED_CLASS"
  >
    <div
      class="flex items-center gap-2"
      :class="choice.open ? 'border-b border-border py-2 pr-2 pl-3' : 'py-0.5 pr-0.5 pl-3'"
    >
      <SlidersHorizontal
        :size="14"
        aria-hidden="true"
        class="text-primary-text"
      />
      <span
        class="mr-auto font-(family-name:--font-cond) text-(length:--text-micro) font-semibold tracking-(--tracking-caps) whitespace-nowrap uppercase"
        :class="choice.open ? 'text-subtle-foreground' : 'text-muted-foreground'"
      >{{ TEXT.title }}</span>
      <AppButton
        v-if="choice.open"
        variant="ghost"
        size="sm"
        data-testid="demo-reset"
        @click="reset"
      >
        {{ TEXT.reset }}
      </AppButton>
      <AppButton
        variant="ghost"
        size="sm"
        class="justify-center px-0"
        :class="choice.open ? 'w-(--control-h-sm)' : 'size-(--chip-h) rounded-full'"
        :aria-label="choice.open ? TEXT.collapse : TEXT.expand"
        :aria-expanded="choice.open"
        data-testid="demo-toggle"
        @click="toggle"
      >
        <component
          :is="choice.open ? ChevronUp : ChevronDown"
          :size="14"
          aria-hidden="true"
        />
      </AppButton>
    </div>
    <div
      v-if="choice.open"
      class="flex flex-col gap-3 overflow-y-auto p-3"
    >
      <section class="flex flex-col gap-2">
        <span class="text-(length:--text-caption) font-semibold text-muted-foreground">{{ TEXT.run }}</span>
        <div :class="rowClass">
          <label :for="ids.scenario">{{ TEXT.scenario }}</label>
          <span :class="inputClass">
            <select
              :id="ids.scenario"
              :class="selectClass"
              :value="choice.scenario"
              data-testid="demo-scenario"
              @change="onScenario"
            >
              <option
                v-for="name in NAMES"
                :key="name"
                :value="name"
              >
                {{ name }}
              </option>
            </select>
          </span>
        </div>
        <div :class="rowClass">
          <span>{{ TEXT.speed }}</span>
          <div
            role="group"
            :aria-label="TEXT.speed"
            :class="segmentGroupClass"
          >
            <button
              v-for="speed in SPEEDS"
              :key="speed"
              type="button"
              :aria-pressed="choice.speed === speed"
              :class="[segmentClass, choice.speed === speed ? 'bg-(--primary-bg) text-primary-text' : 'text-muted-foreground']"
              :data-testid="`demo-speed-${speed}`"
              @click="apply({ speed })"
            >
              {{ `${speed}×` }}
            </button>
          </div>
        </div>
        <span class="text-(length:--text-caption) leading-(--lh-compact) text-subtle-foreground">{{ TEXT.startNote }}</span>
      </section>
      <TestControls
        :choice="choice"
        @apply="apply"
      />
      <HistoryControls
        :choice="choice"
        @apply="apply"
      />
      <ResultControls
        :choice="choice"
        @apply="apply"
      />
      <AboutControls
        :choice="choice"
        @apply="apply"
      />
    </div>
  </aside>
</template>
