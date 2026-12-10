# Design: "The port" (El puerto)

Direction chosen by Carlos on 2026-12-09.

## Idea

Aksum grew out of a publisher that interviews companies in emerging markets. The site opens and closes
on that world: a painted port city, alive (subtle video), whose edge breaks into squares onto the paper.
The squares are the signature: picture turning into data. Reuse them, sparingly, wherever a mark is needed.

## Rules

- **The port only in the hero and the closing footer** (`components/home/fx-media.tsx`, media in
  `public/hero/`). Hero dissolves at the bottom, footer at the top. Everything else is designed in
  code. Do not add more illustrations or photos.
- **Logo**: always the real Aksum wordmark, never the name set in the serif. Footer credit is
  "Made by" + the algoreto logo in a pill.
- **The squares** (`components/pixels.tsx`): the signature, used in five places and no more: the hero and
  footer edges, the edges of the "How it works" band (`PixelEdge`), button fills on hover (`PixelButton`),
  the cursor trail on the hero (`PixelTrail`, mouse only), the header logo (`components/animated-logo.tsx`)
  and small markers (`PixelCount`, list bullets). All off with `prefers-reduced-motion`.
- **Type**: Hedvig Letters Serif for titles (two tones: ink + grey half), Geist for text, Geist Mono
  uppercase for labels, buttons and navigation. Labels are written `[ LIKE THIS ]`.
- **Colour**: paper `#F3F2EE`, ink `#151513`, muted `#55544F`, faint `#8B8A84`, lines `#C9C7BF`,
  band `#E9E6DC`, one accent: bottle green `#1E5A45` (deep `#0F2A24`). No other accent.
- **Shapes**: 5 px radius on buttons, 8 px on panels, 1 px lines. No gradients on surfaces, no glows.
- **Isometric illustrations** (`lib/iso-kit.ts`, scenes in `lib/iso-map.ts` and `lib/iso-pillars.ts`):
  inline SVG generated from grid coordinates, three flat faces per box, 1 px ink stroke, on a dotted
  round plate. Every object must be recognisable without knowing the brand story: a meeting screen, a
  document stack, a person, a building, a flag, a calendar, a report. No stelae or other symbols that
  need explaining. Aksum's logo sits in the middle of the map.
- **Illustration colour**: inside illustrations only, each entity type has its own muted colour (person
  ochre `#C08A35`, company green `#1E5A45`, organization slate `#5B6FA8`, project clay `#C66B44`,
  country teal `#3E8E8A`, event plum `#8A5FA0`). The rest of the page keeps the single green accent.
- **The map** ("How it works"): one entity of each type on a ring around Aksum, a typed card per entity
  and a verb on every relation. It tells one story, once, when it scrolls into view
  (`lib/iso-map-engine.ts`): the interview transcript is read, its entities fly out and land, the
  relations draw, a question types itself, the answer lights up and becomes a brief. Then it rests and
  offers three questions the visitor can ask. Steps are clickable and show a rule that fills while they
  play. Names and verbs come from the product's demo graph. With `prefers-reduced-motion` the full map
  is shown still. The SVG is memoised because the engine mutates it; never let React re-render it.
- **Copy** lives in `lib/i18n/dictionaries/{en,es}.ts`. Reuse it; do not invent client facts.
- **Footer**: legal links, "Made by algoreto" and the oversized serif wordmark.

## Page

Hero (painting) · tools band · three pillars with isometric glyphs · "How it works" entity map with
the four steps · who it is built for · FAQ · closing panel (painting) · footer.
