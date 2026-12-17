import { createContext } from 'react'
import type { Rgb } from './engine'
import type { GlassOptics } from './glass-layer'
import type { GlassPopup } from './glass-popup'

export const GlassPopupContext = createContext<GlassPopup | null>(null)

/**
 * The surface wears the glass of everything that opens over the page (a dialog's pane has the same
 * values, glass-dialog.tsx), from the moment it leaves the control. It is tuned over a page of
 * text: a 60% tint, white on a light page and black on a dark one, a 10.25 px frost that lets
 * 11% of the sharp page through and is a little heavier at the rim, what shows through 1.5 times
 * as vivid, and a bend that stays close to the edge.
 */
export const CARD = { tint: 0.6, darkTint: 0.6, dark: [0, 0, 0] as Rgb, blur: 10.25, frostMix: 0.89, frostEdge: 1.15, saturation: 1.5, bendCurve: 12, bendDepth: 0.7 }
/** Under a control painted in its own colour, the surface's tint covers this much. */
export const FILLED = 0.92
/** The surface has no light of its own: this 0.3 px line draws its edge (black at 8% on light glass, white at 79% on dark), a soft CSS shadow lifts it. */
export const LINE = { alpha: 0.08, darkAlpha: 0.79, width: 0.3 }
/**
 * The same glass as a GlassCard's props, for a card that belongs to a surface and lies beside it
 * (a menu's submenu): `<GlassCard {...SURFACE_CARD} />`.
 */
export const SURFACE_CARD: { tint: number; blur: number; optics: GlassOptics } = {
  tint: CARD.tint,
  blur: CARD.blur,
  optics: {
    borderColor: '#000000',
    borderAlpha: LINE.alpha,
    borderWidth: LINE.width,
    frostMix: CARD.frostMix,
    frostEdge: CARD.frostEdge,
    saturation: CARD.saturation,
    bendDepth: CARD.bendDepth,
    bendCurve: CARD.bendCurve,
    dark: { tintColor: '#000000', borderColor: '#ffffff', borderAlpha: LINE.darkAlpha },
  },
}
