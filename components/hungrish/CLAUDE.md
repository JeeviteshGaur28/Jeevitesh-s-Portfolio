# Hungrish (`/work/hungrish`)

## Brief
- **Route:** `app/work/hungrish/page.tsx`. **Components:** `components/hungrish/`. **Images:** `public/images/hungrish/`
- **Figma:** file `bKSmzVXlqS87cEn1PQGlar`, case study frame `2982:2760` ("Hungrish Case Study", page `2901:10238`), 1440px wide, about 19,537px tall (rescanned 2026-12-23; the designer edits it live, so rescan before building). Content column is 1128px wide at x 156. Longer variant `3009:7961` is not used.
- **App screens (export source only):** section `2836:2434` ("Hungrish", 402×874 screens). It is not the case study layout.
- **One-line description** (metadata, landing card): "A card inside delivery apps, after 10 PM, that asks 'Hungry, or something else?'"
- **Landing card:** title "Hungrish", tags Mobile app · UI/UX · Interaction design, team solo, card art: `public/images/projects/hungrish-thumbnail.jpg` (the designer's Thumbnail.png: splash and "This week" phones on a lilac plinth), preview `previews/hungrish.webp`. First card on the landing page. The MP4 hover thumb was dropped.
- **Status:** built on branch `hungrish-case-study` (2026-12-23), all 20 sections plus chrome; merged to `main` and deployed with the landing card (2026-12-23). The build log (`docs/hungrish-build-log.md`) and final report (`docs/hungrish-final-report.md`) list what still needs the designer. All values now live in `tokens.module.css`; the token tables below are the original brief and are not kept in sync.

## Scope for this work
- Work only in `app/work/hungrish/`, `components/hungrish/` and `public/images/hungrish/`.
- The only landing-page change allowed is this case study's `PROJECTS` entry, image component and card/preview images (root CLAUDE.md, "Adding a new case study", step 7).
- Shared code (`components/PageTransition.tsx`, `lib/motion.ts`, `components/shipturtle/Reveal.tsx`, `Tilt.tsx`, `fonts.ts`): import it, don't copy it. If it needs a change, say so first.

## Decisions (from the designer, 2026-12-23)
1. **Fonts: Bricolage Grotesque + Onest.** Bricolage for headings, big numbers and card titles; Onest for body, labels and buttons. This is a deliberate exception to the root CLAUDE.md fixed set (no Lato, Instrument Serif or JetBrains Mono on this page). Load Onest with next/font/google in `components/hungrish/fonts.ts` and put its `.variable` on the page root. App UI inside phone screens is Onest too (it is raster, so nothing to load).
2. **Copy stays as designed.** The hero says "Hungry, or just 1 AM?" and Decision 1 says "hungry, or something else?". The difference is intended; don't make them match.
3. **The "TAGS" label in the Snapshot is Onest Medium 16** while the other Snapshot labels are 13. Intended; keep it.
4. **Hero nav:** the hero's own section pill (Overview · Research · Product) was removed by the final prompt (`docs/reference/hungrish-final-prompt.md`). The back button is the site-wide round one (`BackCircle` from `components/CaseStudyChrome.tsx`, arrow only), under the logo + "hungrish" (left edges aligned); the fixed one takes over when it reaches the top. The site's fixed "Available for work" bar (same file) appears after the hero.
5. **Screens links.** "View final screens" (hero CTA row) and "View all screens" (`3077:3772`): the designer will supply destinations when that section is built. Don't invent targets.
6. **Supporting-work cards** (competitor analysis, user journey map, information architecture): build them as real cards that open a detail view on click. The designer will design the opened content later; use a placeholder view until then.
7. **Persona photos** (Kabir, Aanya, Meera) are web stock images edited with ChatGPT. OK to use.
8. **Footer copy fix:** "Always happy to connect !" → "Always happy to connect!" in code.
9. **Decision 5's phone** lives in a separate frame, `3079:427` "Shadow wrap ", that sits over Decision 5 (`3073:465`). Treat it as Decision 5's image.
10. **Splash copy.** The hero intro uses the Figma splash copy (`2812:1594`): "hungrish" / "kind of hungry?".

## What stays the same as every case study
- **Fonts:** the shared set is overridden here (see Decision 1).
- **Layout:** responsive like ShipTurtle, no ScaleStage. Fluid `clamp()` type and spacing, grids collapse to one column below 960px, no absolute positioning for layout, no sideways scroll at 360px.
- **Accessibility:** text ≥13px (12px in dense tiles), tap targets ≥44px, visible focus, real `alt` text on content images (`alt=""` on decorative ones), `prefers-reduced-motion` respected.
- **Motion:** the `lib/motion.ts` + `Reveal` system. Only opacity/transform/filter animate.
- **Chrome:** the shared top chrome (`components/CaseStudyChrome.tsx`: bar + round back button, in landing colours, identical on every case study), plus `NextProject`, `BackToTop`, `SectionNav`, styled with this page's tokens.
- **Checks:** 1440, 1280, 1024, 768, 390, 360. Stop dev before `npm run build`.

## Content rules (from the frame; keep these true in the copy)
- **Research is exploratory.** It was a survey of 50 students (a convenience sample) and 4 interviews.
- **Not user-tested.** The frame says "High-fidelity concept — not user-tested". Don't claim usability results.
- **AI and detection are Figma prototype only.** Say so wherever the AI suggestion is described.
- **No gamification.** No food scores, calories, streaks or points. State this decision explicitly (frame text: "No food scores.").
- **Sample data only.** The You screen in the app shows a placeholder name ("Aanya") and an example email. Don't use any real personal details.
- **Show research briefly.** Don't invent results or percentages beyond what the frame states.
- **Test plan.** The frame has a "What I still need to test" section. Keep it: it is honest about the next step.

## Design system for THIS case study
Values come from the Figma frame. Anything marked TODO must be read from the frame before code is written; don't guess.
They live **only** in `components/hungrish/tokens.module.css`, as custom properties on `.page`, prefixed `--hg-`.

Token prefix: `--hg-`

### Colours
| Token | Value | Used for |
|---|---|---|
| `--hg-bg` | `#FFFFFF` | page background (frame root fill). Also `bgColor` in `PROJECTS` and the BACK `navigate()` call |
| `--hg-cream` | `#F6F5F3` | app-screen backgrounds, soft panels |
| `--hg-surface` | `#F7F5FF` | lavender-white cards |
| `--hg-ink` | `#1F1B24` | headings, body text (most-used text colour) |
| `--hg-ink-2` | `#202322` / `#23232D` / `#24232B` | near-ink text and dark panels. TODO: confirm which is which, then merge if they are the same role |
| `--hg-muted` | `#6E6878` | secondary text, captions (also the app's muted token) |
| `--hg-muted-2` | `#5B5863` | secondary text on light surfaces. TODO: confirm if it is needed beside `--hg-muted` |
| `--hg-accent` | `#7564D8` | purple actions, links, BACK pill |
| `--hg-accent-soft` | `#B7A9F5` | lavender accents and lines |
| `--hg-accent-tint` | `#C4B8FF` | lavender fills behind illustrations |
| `--hg-yellow` | `#FDCA49` | the warm accent: buddy, "now" moments, status dots (yellow rule) |
| `--hg-yellow-soft` | `#FFF4D6` | tips and buddy lines, with ink text |
| `--hg-peach` | `#FBCABB` / `#FEE094` | illustration fills only |

Every text/background pair used must reach WCAG AA contrast (4.5:1 body, 3:1 for text ≥24px). Check `--hg-yellow` is never used as text on light backgrounds.

### Spacing
| Token | Value | Used for |
|---|---|---|
| `--hg-gutter` | TODO: content column is 1226px wide from x=107 at 1440 (margins 107px) | page side padding |
| `--hg-section` | TODO: read the gaps between top-level sections in the frame | vertical gap between sections |
| `--hg-block` | TODO | heading → body → media gaps inside a section |
| `--hg-card-pad` | TODO | padding inside cards |
| `--hg-grid-gap` | TODO | gap in card grids |

`clamp()` max = the Figma value at 1440, min = the value that still works at 360.

### Corners
| Token | Value | Used for |
|---|---|---|
| `--hg-radius-sm` | TODO | tags, small chips, inputs |
| `--hg-radius-md` | TODO | cards, images |
| `--hg-radius-lg` | TODO | large panels, phone and showcase frames |
| `--hg-radius-pill` | `999px` | pills, buttons |

The app screens are 402×874 with 48px corner radius. Use that for the phone frames in the case study.

### Shadows and effects
| Token | Value | Used for |
|---|---|---|
| `--hg-shadow-card` | TODO | cards |
| `--hg-shadow-cta` | TODO | BACK / CTA pills (the glow button uses a lavender glow in the app) |

### Type scale
From the 2026-12-23 rescan (case-study writing only, app UI excluded). Figma sizes are the 1440 maximums; `clamp()` minimums and line heights are still TODO.

| Role | Font | Figma size at 1440 | Weight | Where |
|---|---|---|---|---|
| Wordmark | Bricolage Grotesque | 280 | ExtraBold | hero "hungrısh" (dotless ı as drawn) |
| Decision numeral | Bricolage Grotesque | 423 | Medium | decorative 1–5 |
| Big number | Bricolage Grotesque | 120 / 80 / 48 | SemiBold | research numbers / survey % / secondary % |
| Display | Bricolage Grotesque | 72 | Medium | hero headline, "How might we…" |
| Section heading | Bricolage Grotesque | 44 | Medium | every section title and decision title |
| Sub-heading | Bricolage Grotesque | 32 | Medium | principle cards, "First test plan" |
| Quote mark | Bricolage Grotesque | 30 | Medium | interview quotes |
| Card title | Bricolage Grotesque | 24 | Medium | insights, personas, supporting work, "Where I drew the line" |
| Thanks line | Bricolage Grotesque | 24 | Light | "Thanks for reading till the end!" (only Light use) |
| Hero lead | Onest | 20 | Regular | hero subtitle |
| Lead | Onest | 18 | Regular | section intros, decision text |
| Body | Onest | 16 | Regular (SemiBold for emphasis, Medium for list labels) | most copy |
| Small | Onest | 14 / 13 | Regular | captions, meta, chips |
| Caps label | Onest | 13 | Medium, 2% tracking | Snapshot labels ("TAGS" is 16, see Decision 3) |

Known one-offs in Figma (follow the frame unless the designer changes them): the feature overview intro is 14 (other intros 18); "selected late night as a craving time" is Onest Medium 21; the Boswell & Kober footnote is Onest 15; the design-system caps labels are Onest Regular 13 with 0–8% tracking.

## Sections (in page order)
Figma node ids are the top-level nodes in `2982:2760`, by y position (rescan 2026-12-23). `Frame 5` (`2982:4401`) is hidden; ignore it.

| # | Component | Figma node | `id` | Notes |
|---|---|---|---|---|
| 1 | `Hero` | `3083:4319` (y 15) + CTA row `3001:7605` (y 1006) | `top` | "Hungry, or just 1 AM?", logo with the BACK button under it (Decision 4), byline, "Explore the concept", hero image. CTA row (`HeroCtas`, `id="hg-hero-end"`): "View final screens", "Read full case study" |
| 2 | `Snapshot` | `2982:4324` (y 1128) | `snapshot` | Project type, summary, contribution, design intent, project, platform, tags, status |
| 3 | `ProblemSolution` | `3126:7480` (y 1902) + lines `2982:4430`–`4433` + buddy `2982:4435` | `problem` | "The problem" / "The solution", joined by connector lines to the Calm buddy (decorative) |
| 4 | `ResearchApproach` | `3121:7470` (y 2672) | `research` | 4 interviews, 5 apps, 50 surveyed, 66 review signals; Boswell & Kober footnote |
| 5 | `Survey` | `3121:7472` (y 3177) | `survey` | 56% late night; triggers bars; where it happens; 50% / 30% principle cards |
| 6 | `Quotes` | `3009:8119` (y 4679) | `quotes` | "What students told me." 5 quotes |
| 7 | `Personas` | `3121:7473` (y 5597) | `personas` | Kabir, Aanya, Meera with "+" |
| 8 | `Insights` | `3048:388` (y 6344) | `insights` | Four insights |
| 9 | `SupportingWork` | `3019:260` (y 7296) | `supporting-work` | Cards open a detail view (Decision 6) |
| 10 | `HowMightWe` | `3022:298` (y 8218) | `hmw` | The "How might we…" statement |
| 11 | `ThePauseMoved` | `3121:7474` (y 8850) | `the-pause-moved` | Before / after |
| 12 | `FeatureOverview` | `3022:321` (y 9774) | `features` | 3 screens on the meadow photo |
| 13 | `Decisions` | `3121:7475` (y 10815, flow strip + Decision 1), `3073:438` / `447` / `456` / `465` (Decisions 2–5), D5 phone `3079:427` | `decisions` | "Five design decisions." |
| 14 | `ScreensLink` | `3077:3772` (y 15663) | — | built inside `Decisions.tsx`; "View all screens" is a non-navigating placeholder (target TBD, Decision 5) |
| 13b | `ScreensShowcase` | not in Figma (hungrish-screens-ring-fix-prompt.md; reference `docs/reference/hungrish-screens-ring-reference.html`) | `screens` | Ring of all 27 app screens in a normal 100svh block (no pin): the wheel turns it only inside the ring's oval, a sideways swipe on touch; the page's Lenis is in `SmoothScroll.tsx`. "View final screens" links here. See the build log (final prompt) |
| 15 | `Boundaries` | `3022:474` (y 15877) | `boundaries` | "Where I drew the line." |
| 16 | `DesignSystem` | `3121:7476` (y 16420) | `design-system` | Fonts, colours, spacing, contrast, actions, navigation |
| 17 | `NextTest` | `3022:557` (y 17940) | `next-test` | "What I still need to test." + first test plan |
| 18 | `CarryForward` | `3115:451` (y 18403) | `carry-forward` | "What I'd carry forward" |
| 19 | `Thanks` | `3136:454` (y 18757) | `hg-thanks-title` (on the line) | "Thanks for reading till the end!" (SectionNav hides here) |
| 20 | `Footer` | `3137:7706` (y 18979) | — | Name, role, location, Email / Behance / LinkedIn, "View next project →" on the meadow photo (same photo as #12) |

Top chrome (shared with every case study, `components/CaseStudyChrome.tsx`; change it there, not here): `<CaseStudyNav revealAfter="hg-hero-end" />` first in the page root; the hero's `<BackCircle slot />` under the logo; `<FixedBack pageBg="#FFFFFF" dock />` after the footer, which takes over from the hero's button at the top line. The screens ring has `isolation: isolate` so its card z-indexes (up to 100) stay under this chrome.

Chrome (after `<main>` and `<Footer/>`): `<BackToTop/>` and `<SectionNav/>`. Both are local copies in this folder, because ShipTurtle's versions hard-code their own section ids, anchors and thanks id; they use `--hg-` tokens. `SectionNav` lists ten sections (The problem … Learnings), starts after `#snapshot` and hides once `#hg-thanks-title` passes mid-screen. "View next project" in the footer (`FooterNext.tsx`) follows the landing `PROJECTS` order (Hungrish is first, so it opens ShipTurtle). With a mouse at 960px and wider, hovering it shows ShipTurtle's next-project preview card (cover from `previews/<id>.webp`, title, two lines of description) above the button, right edges aligned so the footer's rounded clip never cuts it; it drifts up to 8px with the cursor (under reduced motion it only fades in and stays put). Its values are the `--hg-next-*` tokens.

Phones and tablets (below 960, from the 2026-12-23 mobile pass): side margins are 24px below 700 (the hero card keeps 10). The persona "+" opens a full-screen overlay (modal `<dialog>`, × / Esc / tap outside close it) instead of expanding in place. The hero nav is the logo with the 44px back circle under it on the left and the byline on the right (the circle is now the same at every width). "Space to reflect" keeps the desktop collage and scales it like an image, centred (captions visually hidden). Decisions keep phone-beside-copy tiles with alternating sides; each phone is sized from its visible part (`vis` in `Decisions.tsx`) to fit between the numeral's top and the tile's bottom. The design system is a two-column bento; the home phone pops out of its narrowed panel. The persona interview-excerpt placeholder and the prototype-only note under "Space to reflect" were removed at the designer's request (all widths). Below 700 the footer shows the plain photo (no veil or scrim). `BackToTop` appears once `#snapshot` reaches the top. Desktop (≥960) is unchanged apart from that.

Animations: hero intro (approved), A = problem→solution scroll scrub (`ProblemSolution`), B = expanding persona cards (`Personas`), C = typed "How might we" (`HowMightWe`), D = colour palette swatches (`ColourPalette`, inside `DesignSystem`). Research, survey, quotes and insights use the normal `Reveal`; every other section is static.

## Intro
The hero is the Figma hero (`3083:4319`) plus a BACK button (Decision 4). On top of it plays the approved app intro inside a phone: the dot falls, the purple circle opens, the buddy and "hungrish" / "kind of hungry?" appear. Then that phone shrinks onto the screen of the phone held in the hero photo while the rest of the hero fades in, so the splash becomes that phone's screen. No app screens are shown. Timings: `docs/reference/hungrish-hero-intro-prototype.html` (0 to 4650 ms unchanged; the morph is 1150 ms).
- **Component:** `HeroIntro.tsx` (+ `.module.css`). The settled hero is plain CSS. An inline pre-paint script (hard loads) or the layout effect (client navigations) adds `html.hg-intro` and locks scroll; `playIntro()` animates with the Web Animations API, then removes every inline style so the CSS takes over.
- **Landing spot:** `SCREEN` in `HeroIntro.tsx` = the phone screen's position in the photo box as fractions (x .3863, y .0153, width .2873; corner radius .145 of the screen width), measured from `hero-hands.png`. Re-measure if the photo changes.
- **Rules:** plays once per session (`hg-intro-seen`; `?intro=1` forces it). Skip with Esc at once, or click / wheel / swipe / key after 1 s, or the "Skip intro" button (first Tab stop). A resize skips only if the width changes. Reduced motion and no-JS show the settled hero. After a client navigation it waits 600 ms for the page transition.
- **Small screens:** below 900 px the floating "Mobile app concept" chip joins the bottom row and the chips get a more opaque white (`--hg-chip-solid`) so they read over the hands. Below 700 px the subline's line break after "10 PM." is dropped.

## Assets
| File (`public/images/hungrish/`) | From Figma | Format, size | Notes |
|---|---|---|---|
| `og-image.png` | rendered from the settled hero | PNG 1200×630, 361 KB | link preview, alt text in metadata |
| `hero-hands.webp` + `hero-hands.png` | photo `3102:5865` (transparent cut-out, cropped with Figma's image transform) | 1486×1174; WebP 94 KB, PNG fallback 101 KB | hero photo; the intro phone lands on its screen |
| `screens/*.webp` | `2836:2434` screens (402×874) | WebP, JPG fallback; compress | only the screens the later sections use |
| `thumb.mp4` | TODO | MP4, short loop | landing hover preview. Not produced yet (see note below) |
| `poster.jpg` | TODO (export the still) | JPG | landing card still, the hover poster |

Landing: card art `public/images/projects/hungrish-<…>.jpg`, preview `public/images/projects/previews/hungrish.webp` (560×280). The hover-to-play thumb is a deviation from the current card pattern (which uses a still), so it needs a small change to `FeaturedProjects`. Discuss before building.

## Done when
- [ ] Every token above is filled from the frame and used; no raw hex, radius or spacing values in the section modules
- [ ] Decisions above followed (screens-link targets still pending from the designer)
- [ ] Matches the Figma frame at 1440; nothing breaks at 1280, 1024, 768, 390, 360; no sideways scroll
- [ ] BACK pill, `NextProject` (`THIS_PAGE`, `LEAVING_BG` updated), `BackToTop`, `SectionNav` (`SECTIONS` updated)
- [ ] Metadata: title "Hungrish — Case Study", description, canonical, Open Graph/Twitter image with alt
- [ ] `PROJECTS` entry, card art and preview added; Read on the landing card opens the page with the transition
- [ ] Copy follows the content rules above (no usability claims, no gamification, prototype-only AI)
- [ ] Reduced motion: no movement, all content visible
- [ ] Dev stopped, `npm run build` passes, dev restarted
