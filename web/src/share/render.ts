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

import { paintShareImage, type ShareWords } from '@/share/paint'
import type { ShareView } from '@/share/summary'
import { darkTokens } from '@/share/tokens'

// The share image (frontend.md section 6, ui/flows.md section 8, share-panel.md "Share image
// layout"): the 480 × 252 reference box SharePreview.vue shows, drawn at --share-scale (2.5) on a
// 1200 × 630 canvas, always in the dark theme whatever the page's, with the dark palette's tokens
// (share/tokens.ts) and the embedded fonts, painted again until those its text needs have loaded;
// exported as PNG. It draws exactly the share view the panel previews.

export const IMAGE_WIDTH = 1200
export const IMAGE_HEIGHT = 630

/** One paint for each family of the longest stack, and the last with all of them loaded. */
const MAX_PAINTS = 7

/** The share image of `view` as a PNG, or null when the browser cannot make one. */
export async function renderShareImage(view: ShareView, words: ShareWords, doc: Document = document): Promise<Blob | null> {
  const tokens = darkTokens(doc)
  const canvas = doc.createElement('canvas')
  canvas.width = IMAGE_WIDTH
  canvas.height = IMAGE_HEIGHT
  const context = canvas.getContext('2d')
  if (context === null) {
    return null
  }
  // Painting asks for the fonts the text needs and no others: a family further down the stack only
  // once those before it have loaded and lack a letter, hence the repeats. A font that cannot load
  // leaves the canvas on its fallback; the image still says the same.
  for (let round = 0; round < MAX_PAINTS; round += 1) {
    context.clearRect(0, 0, IMAGE_WIDTH, IMAGE_HEIGHT)
    paintShareImage(context, view, tokens, words)
    if (doc.fonts.status !== 'loading') {
      break
    }
    await doc.fonts.ready
  }
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'))
}
