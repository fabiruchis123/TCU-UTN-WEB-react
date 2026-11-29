# Design System — TCU-102A UTN Guanacaste

## Aesthetic World: Bosque Seco & UTN Guanacaste
- **Ground & Surfaces:** `#f7f6f1` (Warm Sabana Limestone), `#ffffff` (crisp surface cards), `#0b251c` (Deep Canopy Ink for header, footer, manifesto band, and visor frame).
- **Accents:** `#15803d` (Guanacaste Emerald), `#47c73b` (Canopy Leaf), `#eab308` (Corteza Amarilla Gold for primary CTAs), `#0b2d63` (UTN Institutional Navy).
- **Typography:** `'Bricolage Grotesque'` for display and section headings (`letter-spacing: -0.025em`), `'Public Sans'` for body and UI controls.
- **Motion & 60fps Budget:** GPU-composited `translate3d` infinite horizontal marquees (`InfiniteTreeMarquee`), static-pool CSS `LeafEffect`, `requestAnimationFrame` + ref-based cursor coordinates in SIGARU and Cartografía visors (zero React re-renders on mousemove), and `prefers-reduced-motion` support.
