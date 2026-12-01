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

import React from 'react';
// Slot — fills a component's element prop from markup, for surfaces that write components as markup (a Design canvas's
// x-import), where a prop cannot hold an element:
//   <x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Card" title="Server">
//     <x-import component-from-global-scope="BitGaugeDesignSystem_1ab699.Slot" name="actions">…buttons…</x-import>
//     …body…
//   </x-import>
// Card gets `actions` = the slot's content and `children` = the rest. A prop given directly wins over a slot of the
// same name. In JSX, pass the element as the prop instead; Slot renders nothing on its own.
export function Slot() { return null; }

const isFrag = c => React.isValidElement(c) && c.type === React.Fragment;
const isHost = c => React.isValidElement(c) && c.type === 'div' && c.props && /\bsc-host-x\b/.test(c.props.className || '');
function isEmpty(c) {
  if (c == null || c === false || c === true || c === '') return true;
  if (Array.isArray(c)) return c.every(isEmpty);
  if (isFrag(c)) return isEmpty(c.props.children);
  return false;
}
function hasSlot(c, depth) {
  if (depth > 8 || c == null) return false;
  if (Array.isArray(c)) return c.some(x => hasSlot(x, depth));
  if (!React.isValidElement(c)) return false;
  if (c.type === Slot) return true;
  return (isFrag(c) || isHost(c)) && hasSlot(c.props.children, depth + 1);
}
// Markup children arrive as an array of fragments and host wrappers; a slot may sit inside either.
function take(children) {
  const slots = {}, rest = [];
  (function walk(ch, depth) {
    React.Children.toArray(ch).forEach(c => {
      if (React.isValidElement(c) && c.type === Slot) { const n = c.props.name || 'children'; (slots[n] = slots[n] || []).push(c.props.children); return; }
      if ((isFrag(c) || isHost(c)) && depth < 8 && hasSlot(c.props.children, depth + 1)) { walk(c.props.children, depth + 1); return; }
      rest.push(c);
    });
  })(children, 0);
  return { slots, rest };
}
const one = list => { const l = React.Children.toArray(list).filter(x => !isEmpty(x)); return l.length === 0 ? undefined : l.length === 1 ? l[0] : l; };
// A slot holding one component gives that component itself, not its markup wrapper, so a parent that clones it
// (Menu and Popover add aria-haspopup / aria-expanded and onClick to their trigger) reaches the real element.
const bare = x => { let c = x; for (let i = 0; i < 4 && isHost(c); i++) { const k = one([c.props.children]); if (!React.isValidElement(k)) break; c = k; } return c; };
// Markup-shaped children: an array holding fragments or host wrappers (what x-import passes).
const markupShaped = ch => Array.isArray(ch) && ch.some(c => isFrag(c) || isHost(c));

// applySlots — run once by the bundle after every component is registered: each component accepts Slot children,
// and markup children that hold nothing (a false branch, an empty list) count as no children. JSX callers are
// passed straight through.
export function applySlots(NS) {
  Object.keys(NS).forEach(k => {
    const C = NS[k];
    if (typeof C !== 'function' || !/^[A-Z]/.test(k) || C === Slot || C.__bgSlots) return;
    const W = function (p) {
      if (p && markupShaped(p.children)) {
        const np = Object.assign({}, p);
        if (hasSlot(p.children, 0)) {
          const { slots, rest } = take(p.children);
          Object.keys(slots).forEach(n => { if (np[n] == null) np[n] = bare(one(slots[n])); });
          np.children = one(rest);
        } else np.children = one(p.children);
        return C.call(this, np);
      }
      return C.apply(this, arguments);
    };
    Object.keys(C).forEach(s => { W[s] = C[s]; });
    W.displayName = C.displayName || C.name || k;
    W.__bgSlots = true;
    NS[k] = W;
  });
}
