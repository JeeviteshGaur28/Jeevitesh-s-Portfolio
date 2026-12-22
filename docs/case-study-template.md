<!--
HOW TO USE THIS TEMPLATE
1. Copy this file to components/<slug>/CLAUDE.md (one per case study).
2. Fill every <…> field. Claude can fill it from Figma: give it the case study's frame link and ask it to
   read the frame (Figma MCP) and complete this file before writing any code.
3. Delete this comment block. Keep the file up to date while building: it is the source of truth for
   this case study's design system.
The root CLAUDE.md still applies (stack, build rules, transitions, motion, conventions). This file adds
what is specific to this one case study.
-->

# <Case study name> (`/work/<slug>`)

## Brief
- **Route:** `app/work/<slug>/page.tsx`. **Components:** `components/<slug>/`. **Images:** `public/images/<slug>/`
- **Figma:** file `bKSmzVXlqS87cEn1PQGlar`, frame `<node-id>` (<frame name>), <width>px wide
- **One-line description** (metadata, landing card): <…>
- **Landing card:** title "<…>", tags <…>, team <solo|group>, card art from node `<node-id>`
- **Status:** <not started | in progress | live>

## Scope for this work
- Work only in `app/work/<slug>/`, `components/<slug>/` and `public/images/<slug>/`.
- The only landing-page change allowed is this case study's `PROJECTS` entry, image component and
  card/preview images (root CLAUDE.md, "Adding a new case study", step 7). Don't touch
  `components/home/` otherwise, `app/page.tsx`, `app/home-responsive.css` or another case study's folder.
- Shared code (`components/PageTransition.tsx`, `lib/motion.ts`, `components/shipturtle/Reveal.tsx`,
  `Tilt.tsx`, `fonts.ts`): import it, don't copy it. If it needs a change, say so before making it,
  because ShipTurtle uses it too.

## What stays the same as every case study
- **Fonts, fixed set** (no other families):
  - Display headings: Instrument Serif (`instrumentSerif` from `components/shipturtle/fonts.ts`, with
    `.variable` on the page root)
  - UI, labels, sub-headings: Bricolage Grotesque, `var(--font-bricolage)`
  - Body copy: Lato, `var(--font-lato)`
  - CTA labels (BACK, READ): JetBrains Mono, `var(--font-jetbrains-mono)`
- **Layout:** responsive like ShipTurtle, no ScaleStage. Fluid `clamp()` type and spacing, grids collapse to
  one column below 960px, no absolute positioning for layout, no sideways scroll at 360px.
- **Accessibility:** text ≥13px (12px in dense tiles), tap targets ≥44px, visible focus, real `alt` text on
  content images (`alt=""` on decorative ones), `prefers-reduced-motion` respected.
- **Motion:** the `lib/motion.ts` + `Reveal` system. Only opacity/transform/filter animate.
- **Chrome:** BACK pill in the top nav, `NextProject`, `BackToTop`, `SectionNav`, styled with this page's tokens.
- **Checks:** 1440, 1280, 1024, 768, 390, 360. Stop dev before `npm run build`.

## Design system for THIS case study
All values come from the Figma frame; don't guess them. They live **only** in
`components/<slug>/tokens.module.css`, as custom properties on `.page`, prefixed `--<xx>-` (<xx> = a 2–3
letter code for this case study, e.g. `--st-` for ShipTurtle). Section modules use `var(--<xx>-…)` only,
never a raw hex, radius or spacing value.

Token prefix: `--<xx>-`

### Colours
| Token | Value | Used for |
|---|---|---|
| `--<xx>-bg` | `<#hex>` | page background (also `bgColor` in `PROJECTS` and the BACK `navigate()` call) |
| `--<xx>-surface` | `<#hex>` | cards, panels |
| `--<xx>-ink` | `<#hex>` | headings, body text |
| `--<xx>-muted` | `<#hex>` | secondary text, captions |
| `--<xx>-accent` | `<#hex>` | CTAs, highlights, BACK pill |
| `--<xx>-accent-ink` | `<#hex>` | text on the accent |
| `--<xx>-line` | `<#hex>` | borders, dividers |
| <add more> | | |

Every text/background pair used must reach WCAG AA contrast (4.5:1 body, 3:1 for text ≥24px).

### Spacing
| Token | Value | Used for |
|---|---|---|
| `--<xx>-gutter` | `clamp(<min>px, <vw>, <max>px)` | page side padding |
| `--<xx>-section` | `clamp(…)` | vertical gap between sections |
| `--<xx>-block` | `clamp(…)` | heading → body → media gaps inside a section |
| `--<xx>-card-pad` | `clamp(…)` | padding inside cards |
| `--<xx>-grid-gap` | `clamp(…)` | gap in card grids |
| <add more> | | |

`clamp()` max = the Figma value at 1440, min = the value that still works at 360.

### Corners
| Token | Value | Used for |
|---|---|---|
| `--<xx>-radius-sm` | `<px>` | tags, small chips, inputs |
| `--<xx>-radius-md` | `<px>` | cards, images |
| `--<xx>-radius-lg` | `<px>` | large panels, showcase frames |
| `--<xx>-radius-pill` | `<px, e.g. 999px>` | pills, buttons |

### Shadows and effects
| Token | Value | Used for |
|---|---|---|
| `--<xx>-shadow-card` | `<…>` | cards |
| `--<xx>-shadow-cta` | `<…>` | BACK / CTA pills |
| <add more> | | |

### Type scale (fonts are fixed above; sizes are per case study)
| Role | Font | Size `clamp()` | Line height | Weight / style |
|---|---|---|---|---|
| Hero title | Instrument Serif | `<…>` | <…> | 400 |
| Section heading | Instrument Serif | `<…>` | <…> | 400 |
| Sub-heading / label | Bricolage | `<…>` | <…> | <…> |
| Body | Lato | `<…>` | <…> | 400 |
| Caption | Lato | `<…>` | <…> | <…> |
| CTA label | JetBrains Mono | `<…>` | 1 | 800 |

## Sections (in page order)
One component + CSS Module per row. The `id` doubles as the `SectionNav` entry.
| # | Component | Figma node | `id` | Notes (layout, motion, special interaction) |
|---|---|---|---|---|
| 1 | `Hero` | `<node-id>` | `top` | <intro? splash? nav with BACK pill> |
| 2 | `<…>` | `<node-id>` | `<…>` | <…> |
| … | | | | |

## Intro (delete this section if the page has none)
If the page opens on a full-screen intro, put its background in `components/<slug>/intro.ts`
(`INTRO_BACKGROUND`, identical to the intro's CSS) and set `introBackground` on the `PROJECTS` entry, so
the page transition slides up as the intro's first screen (see root CLAUDE.md, "Page transitions").
- Intro background: `<…>`
- Sequence and timing: <…>

## Assets
| File (`public/images/<slug>/`) | From Figma node | Format, size | Notes |
|---|---|---|---|
| `og-image.png` | `<…>` | PNG 1200×630 | link preview, with alt text in metadata |
| `<…>` | `<…>` | <…> | <…> |

Landing: card art `public/images/projects/<id>-<…>.jpg`, preview `public/images/projects/previews/<id>.webp` (560×280).

## Done when
- [ ] Every token above is filled and used; no raw hex, radius or spacing values in the section modules
- [ ] Matches the Figma frame at 1440; nothing breaks at 1280, 1024, 768, 390, 360; no sideways scroll
- [ ] BACK pill, `NextProject` (`THIS_PAGE`, `LEAVING_BG` updated), `BackToTop`, `SectionNav` (`SECTIONS` updated)
- [ ] Metadata: title "<Name> — Case Study", description, canonical, Open Graph/Twitter image with alt
- [ ] `PROJECTS` entry, card art and preview added; Read on the landing card opens the page with the transition
- [ ] Reduced motion: no movement, all content visible
- [ ] Dev stopped, `npm run build` passes, dev restarted
