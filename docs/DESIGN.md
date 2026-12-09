# Design: "Highlands" (Tierras altas)

Direction chosen by Carlos on 2026-12-09: variant A (midday) with the footer of variant C.

## Idea

Aksum is named after the ancient city of carved stelae. The site borrows that world: an oil painting of
a highland plateau with stelae that dissolves into pixels (old memory turning into data), and stone
pieces redrawn in code.

## Rules

- **Paintings only in the hero and the closing panel.** Everything else is designed in code. Do not add
  more illustrations or photos.
- **Type**: Hedvig Letters Serif for titles (two tones: ink + grey half), Geist for text, Geist Mono
  uppercase for labels, buttons and navigation. Labels are written `[ LIKE THIS ]`.
- **Colour**: paper `#F3F2EE`, ink `#151513`, muted `#55544F`, faint `#8B8A84`, lines `#C9C7BF`,
  band `#E9E6DC`, one accent: bottle green `#1E5A45` (deep `#0F2A24`). No other accent.
- **Shapes**: 5 px radius on buttons, 8 px on panels, 1 px lines. No gradients on surfaces, no glows.
- **Isometric pieces** (`lib/iso.ts`, `components/iso/shapes.tsx`): boxes and stelae generated from grid
  coordinates as inline SVG, three flat faces each, 1.1 px stroke. Stone and paper tones plus green for
  the one thing that matters in each drawing. Motion is slow and looping (drop, bob, slide, packets
  along a route) and stops with `prefers-reduced-motion`.
- **Copy** lives in `lib/i18n/dictionaries/{en,es}.ts`. Reuse it; do not invent client facts.
- **Footer**: legal links, "Made by algoreto" and the oversized serif wordmark.

## Page

Hero (painting) · tools band · three pillars with isometric glyphs · "How it works" isometric scene with
the four phases · who it is built for · FAQ · closing panel (painting) · footer.
