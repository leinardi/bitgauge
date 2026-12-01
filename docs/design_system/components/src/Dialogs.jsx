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

/* Dialogs — the words and buttons of every confirmation dialog, as Dialog props, so no screen writes dialog
 * text inline. Extracted from the BitGauge web UI kit: History "Clear all history?", Settings "Reset all
 * settings?" and "Keep your custom durations?". Use: <Dialog {...clearHistoryDialog({ count: 48 })}
 * onClose={…} align={…} footerStack={…} />. Each builder takes the facts the text names and the handlers its
 * buttons call; none defaults to sample data. */
import React from 'react';
import { Button } from './Button.jsx';

const range = (r) => r[0] + '–' + r[1] + ' s';

export function clearHistoryDialog({ count, desktop = true, onExport, onCancel, onConfirm }) {
  const n = count + ' results';
  return {
    tone: 'danger', icon: 'trash', title: 'Clear all history?',
    footer: desktop
      ? <><Button variant="ghost" icon="download" onClick={onExport}>Export JSON first</Button><span style={{ flex: "1" }} /><Button onClick={onCancel}>Cancel</Button><Button variant="danger-solid" icon="trash" onClick={onConfirm}>{'Clear ' + n}</Button></>
      : <><Button variant="ghost" touch onClick={onCancel}>Cancel</Button><Button icon="download" touch onClick={onExport}>Export JSON first</Button><Button variant="danger-solid" icon="trash" touch onClick={onConfirm}>{'Clear ' + n}</Button></>,
    children: <>{"This removes "}<b>{n}</b>{" with their labels and notes from this browser. This cannot be undone. Export first if you want a copy."}</>
  };
}

export function resetSettingsDialog({ changed, onCancel, onConfirm }) {
  return {
    tone: 'danger', icon: 'rotate-ccw', title: 'Reset all settings?',
    footer: <><Button onClick={onCancel}>Cancel</Button><Button variant="danger" icon="rotate-ccw" onClick={onConfirm}>Reset all</Button></>,
    children: (changed.length === 1 ? '1 setting returns to its default: ' : changed.length + ' settings return to their defaults: ') + changed.join(', ') + '. Your test history is not affected.'
  };
}

export function keepDurationsDialog({ custom, preset, onCancel, onUsePreset, onKeep }) {
  return {
    icon: 'timer', title: 'Keep your custom durations?',
    footer: <><Button variant="ghost" onClick={onCancel}>Cancel</Button><span style={{ flex: "1" }} /><Button onClick={onUsePreset}>{'Use ' + preset.name + ' durations'}</Button><Button variant="primary" onClick={onKeep}>Keep custom durations</Button></>,
    children: 'You set download ' + range(custom.dl) + ' and upload ' + range(custom.ul) + '. ' + preset.name + ' uses ' + range(preset.dl) + ' down and ' + range(preset.ul) + ' up.'
  };
}
