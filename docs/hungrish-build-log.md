# Hungrish case study: build log

Overnight build of `/work/hungrish`, following `docs/reference/hungrish-overnight-build-prompt.md`.
Branch: `hungrish-case-study` (never pushed or merged).

## Decisions and assumptions

- **Hero kept as approved, not rebuilt.** The overnight prompt says "three wireframe phones dissolve in during the morph". After that prompt was written, the designer asked for no app screens in the intro and for the splash phone to land on, and become, the screen of the phone held in the hero photo, then approved the result ("perfect"). The newer direct instruction wins, so the hero stays as it is.
- **Screenshots** are taken with puppeteer-core and the installed Chrome (already set up in the session scratchpad) instead of adding Playwright to `package.json`. Same widths, same output folder: `qa/hungrish/<section>/` (git-ignored, local only).
- **Lint:** `npm run lint` has no ESLint config yet and would stop to ask for one; adding a config could fail the build on other pages. `npm run build` (which type-checks) is used as the gate. Not changed.
- **Images:** the prompt asks for `next/image`; root `CLAUDE.md` says plain `<img>`. The prompt is the newer instruction, so new raster content images use `next/image` with width and height. The hero keeps its `<picture>` (approved). SVG art stays plain `<img>`.
- **Builds and screenshots:** dev is stopped; each round runs `npm run build` and screenshots `next start` on port 3100, so `.next` is never shared with a dev server.
- **Small fixes to the Figma frame** (all logged per section below).

## Sections

| # | Section | Status | Rounds | Notes |
|---|---|---|---|---|
| 1 | Hero + CTA row | built | – | hero approved earlier; CTA "View final screens" points to `#decisions` until the designer gives its target |
| 2 | Snapshot | built | 2 | 10 px header gap added after first compare |
| 3 | Problem / solution | built, animation A | 3 | scroll-scrubbed buddy (framer useScroll + spring); checked forwards, backwards, 390 and reduced motion. Prod build needed a `.scene` CSS rule so the class exists. Note: one `next/font` Google fetch failed once and passed on retry (network) |
| 4 | Research approach | built | 2 | tag spacing fixed (CSS tracking after last digit) |
| 5 | Survey | built | 2 | location gap and chart width fixed |
| 6 | Quotes | built | 1 | |
| 7 | User personas | built, animation B | 3 | Cards from 3121:7473, expanded content verbatim from 2994:244/292/340. Hover intent 120 ms, click pins, Esc and "All personas −" close, focus moves to the close pill and back to the "+". Strips = 64 px; widths use container-query units so the details panel never reflows mid-motion. Accordion below 960. Fixes: focus return after close (needed a frame), duplicate name on mobile hidden, details fade starts earlier. Test-script bug (element screenshots scrolled the page) fixed in the script, not the page |
| 8 | Insights | built, normal Reveal | 2 | Cross of four cards on a 3x3 grid (320 columns) reproduces the Figma positions; rings and thread decorative, rings dropped below 960. Removed balanced wrapping so titles break as in Figma |
| 9 | Supporting work | built, card only | 2 | No animation and no click target yet (designer will do both); the "+" is drawn, not a button, so there is no dead control. Fix: the glass caption grows (in Figma the fixed 85 px box lets two-line titles push the detail line out) |
| 10 | How might we | built, animation C | 2 | Types once on entry (34 ms/char, short beat before the purple half), caret blinks ~2.4 s then goes. Full sentence always in the DOM as visually hidden text; the typed layer is aria-hidden; untyped characters are transparent so nothing shifts. Server HTML, no-JS and reduced motion show the full sentence. Fixes: centred on the column (Figma box sits 25 px right of centre); grey lead #b9b9b9 (1.96:1) darkened to #8f8f8f (3.2:1, AA for large text) |
| 11 | The pause moved | built, static | 3 | Before / arrow / After / phone on a 383:73:274:348 grid; the phone overhangs the panel by percentage margins as in Figma. Fixes: the phone export had an opaque white box (made transparent by flood-filling the light background from the edges); Bricolage's "→" is not in the loaded subset, so the arrow is an SVG. Lead is justified as in Figma (left-aligned below 960) |
| 12 | Feature overview | built, static | 2 | Meadow photo + veil, glass cards with the prototype screen crops (exported from Figma), bowl / desk / hand illustrations as SVG. Collage offsets are percentages of their own grid column so it scales; stacked below 960 without the two small illustrations. Added a one-line note under the panel that the screens are prototype-only with scripted AI and no detection (content rule); needs the designer's OK |
| 13 | Five design decisions + View all screens | built, static | 3 | One grid per decision reproduces the 1128x846 Figma frame (numeral, tile at 331-773, copy column, phone overhang); phone exports keep their Figma render boxes, placed in container-query units so each frame scales as a whole. Phones exported from Figma had a white matte; un-matted so their shadows stay soft over the tile. Callout lines are SVG in frame coordinates; chips positioned in cqw. Each headline carries a visually hidden "Decision n:" for screen readers. Fixes: overhanging phones stretched the grid (tracks now minmax(0, fr)); QA script now force-loads lazy images before element screenshots. "View all screens" is centred (Figma pill sits 12 px right of centre) and has no destination yet |

## Placeholders and open items

- "View final screens" (CTA row) and "View all screens" destinations: waiting for the designer.
- Persona interview excerpt: Figma itself shows "Interview excerpt · [Add verified line from interview notes]" in each expanded persona. Rendered as that marked placeholder until a verified line is supplied.
- Personas: the "Hover or tap a profile" hint pill and the glass survey callouts from 2994:211 are not in the case-study frame (3121:7473), so they are not built. The qualification line "Fictional profiles · Stock photos for illustration only; models are not participants. Survey figures apply to all 50 respondents." (from the persona frames) is shown under the panel, because it keeps the personas honest.
- Personas without JavaScript: the three cards show; the expanded details need JS (the "+" is a button). Acceptable for a progressive enhancement; noted.
- Feature overview: added note "Screens from the Figma prototype. The suggestion is scripted; there is no real AI or detection of delivery-app use." (not in Figma; required by the content rules). Designer to approve or reword.
- Tooling note: Next's image cache (`.next/cache/images`) kept serving an old image after the file changed; the screenshot script now clears it before each build.
- "View all screens" (end of the decisions): rendered as a non-navigating placeholder link (`aria-disabled`, no href) until the designer supplies the destination.
