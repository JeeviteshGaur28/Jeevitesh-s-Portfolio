# Hungrish case study — final report (overnight build)

Branch `hungrish-case-study`, not pushed, merged or deployed. Route `/work/hungrish`.
Day-by-day detail, per-section notes and every decision: `docs/hungrish-build-log.md`.

## What was built
All 20 sections of Figma frame `2982:2760`, in order, plus the page chrome:

| # | Section | Motion |
|---|---|---|
| 1 | Hero with intro (splash phone lands on the phone in the photo), BACK button, own nav, CTA row | approved intro |
| 2 | Snapshot | Reveal |
| 3 | The problem → the solution | animation A (scroll scrub) |
| 4–6 | Research approach, survey, quotes | Reveal |
| 7 | User personas | animation B (expanding cards ≥960; full-screen overlay below 960) |
| 8 | Insights | Reveal |
| 9 | Supporting work (3 cards) | static, card only (designer will add the opened view) |
| 10 | How might we | animation C (typing) |
| 11–13 | The pause moved, feature overview, five design decisions + "View all screens" | static |
| 14 | Where I drew the line (keeps "No food scores." explicit) | static |
| 15 | The design system | static, colour palette = animation D |
| 16–18 | What I still need to test, what I'd carry forward, thanks | static |
| 19 | Footer on the meadow photo, "View next project" through the page transition | static |
| — | SectionNav (dial ≥1280 with mouse, pill + sheet otherwise), BackToTop | as ShipTurtle |

Metadata: title, description, canonical, Open Graph and Twitter with a 1200×630 `og-image.png` and alt text.
Fonts: Bricolage Grotesque + Onest (designer's decision), Onest 300 and Bricolage 300 added for the design-system
type tile and the thanks line. Every colour, size and radius is a `--hg-` token in `components/hungrish/tokens.module.css`.

## What passed
- `npm run build` passes (type check included). Lint is not configured in this repo, so it was not run (logged).
- Each section: built, rendered at 1440, 1280, 1024, 768, 390 and 360, compared with the Figma render at 1440 and fixed
  (at most 3 rounds per section). From Boundaries down, every section matches Figma's height to the pixel (373, 1350,
  293, 306, 543 px), and design-system tiles land on their Figma positions.
- Animation D: the swatch grows to 1.5× (113 vs 75 px) inside the fixed 640 px tile, so nothing else on the page moves.
  The name slides in left to right and the hex right to left. It works with hover, keyboard focus, tap and Esc, the
  aria-label is always present, and reduced motion is instant.
- Whole-page pass, run twice in a row with every check passing:
  - At all six widths: no sideways scroll, no console errors or hydration warnings, nothing left hidden after scrolling.
  - Images: the hero photo is the only eager image (fetchpriority=high); every other image is lazy.
  - SectionNav: the dial and the mobile sheet both land the heading at 96 px.
  - BackToTop works.
  - HMW: fling-past shows the finished sentence.
  - Reduced motion shows all content.
  - A fresh-session intro releases the page.
- Animation A forward, in reverse and on mobile; B at every width; D: all pass with no console errors.
- Footer text contrast measured against the lightest pixel behind it: AA at all six widths, after the scrim noted below.

## Still open (needs the designer)
1. **Link targets:** "View final screens" (hero CTA row, currently jumps to the decisions) and "View all screens"
   (a non-navigating placeholder) have no destination yet.
2. **Persona interview excerpt:** Figma's own placeholder "[Add verified line from interview notes]" is shown as a
   marked placeholder in each expanded persona.
3. **Supporting-work cards:** built as cards; the opened detail view is yours to design (the "+" is decorative for now).
4. **Copy added for the content rules, to approve or reword:**
   - The prototype-only note under the feature overview: "Screens from the Figma prototype. The suggestion is scripted;
     there is no real AI or detection of delivery-app use."
   - The personas' qualification line (taken from the persona frames).
5. **Contrast changes:**
   - Footer: a soft dusk scrim behind the bottom-left text. In the Figma version the white text measured 1.3–3.7:1.
   - "How might we": the grey changed from #B9B9B9 to #8F8F8F.
   - Still below AA in the design system's app UI samples, shown as designed: white on the selected chip and on the glow
     button (about 3–3.3:1). This is an app-level question.
6. **Design system:**
   - Touch users get no hint that swatches can be tapped (labels are hidden by design).
   - The You screen in the app/AI image shows Figma's sample email; please confirm it is not a real address.
7. **Small deviations from Figma, all logged:**
   - "View all screens" is centred.
   - The footer's location and links are aligned with the name.
   - ILLUSTRATION label tracking matches the other tile labels.
   - The "What I'd carry forward" heading keeps Figma's 0 tracking.
   - The SectionNav hides when the thanks line passes mid-screen.
8. **Not done, outside tonight's scope:**
   - Hungrish is not on the landing page yet: no `PROJECTS` entry, card art or preview. Until it is, "View next project"
     wraps to ShipTurtle.
   - The MP4 card thumb is still to be discussed.
9. **Cleanup:** the design-system module keeps a few small Figma offsets as literal px with comments.
10. **Persona details without JavaScript:** they don't open (the cards still show).

## Shared files touched
- `.gitignore`: added `/qa/` (additive, so the screenshots stay local).
- No change to ShipTurtle, the landing page or shared components. SectionNav and BackToTop were copied into
  `components/hungrish/` rather than edited.

## Screenshots
`qa/hungrish/<section>/` (git-ignored, local only): `1440.png` … `360.png` and `sheet.png` per section. Extra frames:
`design-system/d-*.png` (animation D) and `chrome/` (dial, pill, sheet).

## Commits on the branch
```
b3814e3 Hungrish: section nav, back to top, hero nav anchors and whole-page fixes
91642eb Hungrish: test plan, carry forward, thanks and footer (static)
213f66c Hungrish: where I drew the line, and the design system with colour animation D
a154835 Hungrish: five design decisions and screens link (static)
ca3d607 Hungrish: the pause moved and feature overview (static)
fcbfd5d Hungrish: insights, supporting work cards, typed how-might-we (C)
596b103 Hungrish: user personas with expanding cards (animation B)
6b1dd5e Hungrish: scroll-scrubbed problem to solution animation (A)
9efcb1f Hungrish case study: hero intro, CTA row, snapshot, research, survey, quotes
```
Plus the final commit with the OG image, this report and the CLAUDE.md update.

## To look at it
Stop anything on port 3000, then `npm run dev` and open http://localhost:3000/work/hungrish (add `?intro=1` to replay
the intro). If the dev server shows unstyled pages after the production builds, delete `.next/` first.

## Mobile pass (2026-12-23, after the overnight build)

At the designer's request: wider phone margins (24px), smaller hero chips pinned left and right, research
stats aligned on one edge, persona overlay instead of the accordion, "Space to reflect" scaled like an image,
decisions side by side, the design system in two columns, the plain footer photo on phones, and back to top
from the Snapshot on. All of it is below 960 except back to top.

Still open from it: with the plain photo, the footer's white text on phones measures about 1.8:1 at the
lightest pixel behind it (AA needs 4.5:1, or 3:1 for the large name). Options: dark text over the sky, or
bring back a light veil.

Second mobile round (same day): back circle + logo + byline in the hero nav, bigger decision phones, the home
phone popping out of its panel, the collage centred. Removed at the designer's request on all widths: the
persona interview-excerpt placeholder and the "Screens from the Figma prototype…" note under "Space to reflect".
With that note gone, "Space to reflect" no longer says the AI and detection are prototype-only (a content rule
in components/hungrish/CLAUDE.md); the hero and the decisions still describe the AI as a suggestion.

