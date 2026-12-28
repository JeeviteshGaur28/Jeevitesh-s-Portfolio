# Jeevitesh Gaur — Portfolio

A personal design portfolio: one landing page and several long, hand-built case study pages.
Each page is ported from a **1440px-wide Figma canvas** in the file "The Only Design"
(Figma file key `bKSmzVXlqS87cEn1PQGlar`).

## Which part are you working on?
- **Landing page** (`app/page.tsx`, `components/home/`, `app/home-responsive.css`): follow this file.
- **A case study** (`app/work/<slug>/`, `components/<slug>/`): first read `components/<slug>/CLAUDE.md`.
  That file holds the case study's own design system (colours, spacing, corners) and its section list.
  If it doesn't exist yet, copy `docs/case-study-template.md` there and fill it in from Figma before
  writing any code. During case-study work, change the landing page only to add or edit its `PROJECTS`
  entry (see "Linking a case study from home").

## Stack
- Next.js 14.2 (App Router), React 18, TypeScript (strict), path alias `@/*` → project root
- Tailwind CSS 3.4 (`darkMode: "class"`) on the landing page and older case studies; CSS Modules in
  buried-in-the-crowd and shipturtle (and every new case study)
- framer-motion 11 for animation, next-themes for light/dark mode
- No CMS and no data layer. All content is hard-coded JSX.

## Run / build / deploy
- `npm install`, then `npm run dev` → http://localhost:3000
- `npm run build` runs the production build. Run it before pushing, because it catches type and route errors.
- **Never run `npm run build` while `npm run dev` is running.** Both write to `.next/`. The build overwrites the
  dev server's files, its CSS starts returning 404, and the site renders unstyled. Stop dev first (or use
  `npx tsc --noEmit` for a type check), and afterwards delete `.next/` and restart `npm run dev`.
- `npm run lint` has no ESLint config yet, so the first run will prompt you to set one up.
- Deploy: Vercel → https://jeevitesh-s-portfolio.vercel.app. The repo has no `vercel.json` or `.vercel/`, so
  it deploys through Vercel's GitHub integration from `github.com/JeeviteshGaur28/Jeevitesh-s-Portfolio`.
  Pushing to `main` deploys production (live in about a minute). `next.config.mjs` is empty (defaults).

## Folder map
```
app/
  layout.tsx            fonts, metadata, ThemeProvider, PageTransitionProvider
  page.tsx              landing (IntroLoader + fixed HomeHeader + ScaleStage + home sections + BackToTop);
                        also imports home-responsive.css, so only this route loads it
  globals.css           Tailwind directives only
  home-responsive.css   landing-only <1440px responsive layer, keyed on data-* attributes
  fonts/                self-hosted Fraunces variable TTFs
  work/<slug>/page.tsx  one route per case study: kuldhara, vasna, buried-in-the-crowd, shipturtle
  icon.svg              site favicon (placeholder "JG" mark)
components/
  ScaleStage.tsx        scales the 1440 canvas up on wider screens (see below)
  PageTransition.tsx    slip-up panel transition + usePageTransition()
  IntroLoader.tsx       landing splash
  CaseStudyChrome.tsx   fixed chrome on every case study: "Available for work" bar + round back button
  home/                 HomeHeader (+ GlassFilter), Hero, FeaturedProjects, Loadout, TestimonialsAboutFooter,
                        AudioPlayer, ThemeToggle, HomeChrome (BackToTop)
  <slug>/               one folder of section components per case study (+ its own CLAUDE.md for new ones)
docs/case-study-template.md   copy to components/<slug>/CLAUDE.md when starting a case study
lib/motion.ts           shared scroll-motion presets (used by shipturtle; reuse for new case studies)
public/images/<slug>/   images per case study; public/images/projects/ = landing card art,
                        public/images/projects/previews/ = 560×280 webp covers for the next-project hover card
public/audio/           AudioPlayer track
```
Ignore these when exploring: `node_modules .next deliverables output tmp .codex* .impeccable* .agents
.taste-skill* .project-audit-source .figma-review Jeevi-case-study-test`. They hold scratch or tool output, and
the root `*.png`/`*.md` files (other than this one) are review screenshots and research notes.

## Landing page

### Layout model (important)
- Authored at a fixed **1440px** width with px values taken straight from Figma
  (`w-[1440px]`, `text-[52px]`, `px-[27px]` …). Keep using exact arbitrary-value classes and don't round them off.
- `<ScaleStage>` wraps the page `<main>`. At ≥1440px it uniformly `transform: scale()`s the canvas to fill
  the viewport (it clips only horizontal overflow, `overflow-x: clip`). Below 1440 it does nothing.
- **Anything `position: fixed` (navs, back buttons, the landing header) must render OUTSIDE ScaleStage.**
  A transformed ancestor breaks fixed positioning.
- Below 1440 the landing page is responsive through `app/home-responsive.css`. Breakpoints: `<1440`,
  `1024–1199`, `<1024`, `<768`, `(hover:none), (pointer:coarse)`. Rules target `data-*` hooks
  (`data-home-frame`, `data-project-card`, `data-hero-cta-row` …) with `!important`, so the 1440 Tailwind
  classes stay untouched. To change a layout below 1440, add a `data-*` hook and a rule there; don't edit
  the 1440 classes. Check at 1440, 1024, 768, 390 and 360, and on touch.
- Header (`HomeHeader.tsx`, Figma "Header" 1582:1731): fixed at the top the whole way down. "PORTFOLIO" (Caveat Bold),
  a glass nav pill (avatar, Home / Work / About; Home is lit, hover or focus slides the dark pill onto an item),
  then glass email / LinkedIn / Behance circles and the theme switch. Nested corners: inner radius = outer radius
  − padding (8px all round: bar 56, radii 28 / 20; 60, 30 / 22 on touch). Glass = the designer's 21st.dev
  liquid-glass snippet as `.glass::before` (backdrop blur 3px, bent by the SVG filter in `GlassFilter.tsx`,
  Chromium only) + `::after` (tint and rim). The header's fade-in must not use `forwards`: a lingering opacity
  animation stops Chromium drawing the distortion. Below 900 the nav pill sits
  at the bottom of the screen and BackToTop is hidden. Jumps go through `scrollToSection.ts` (heading lands 26px
  under the header). The email address comes from `lib/contact.ts`. No section dial on the landing page.

### Landing design system
**Colours** (hard-coded hex, no tokens):
- Light bg `#EFF0F1`, dark bg `#18191B`. Ink `#0C0C0C` / `#18191B`. Hairlines `#c3c4c8` at 0.8px
- Brand accent orange `#FE5B2A` (CTAs, dots, transition panel). Tag blue `#0059FF` on `rgba(0,89,255,0.11)`
- Dark mode is landing only, via `dark:` classes. Theme images swap with paired
  `dark:hidden` / `hidden dark:block` `<img>`s (e.g. `plus-grid.png` / `plus-grid-dark.png`).

**Fonts** (CSS vars set in layout.tsx, Tailwind classes in tailwind.config.ts): `font-bricolage`
(headings/UI), `font-outfit` (small UI, tags, footer links), `font-mono` (JetBrains Mono: CTA labels),
`font-gochi` (handwritten accents).

**Patterns**
- Orange pill CTA: the case studies' `.ctaPrimary` (ShipTurtle `ProjectSnapshot.module.css`), used by the
  hero's "See what I made" and the cards' Read links.
- Neumorphic chips: soft dual box-shadows (SKILLS label, testimonial pills).
- Scroll reveals: `whileInView`, `viewport={{ once: true, amount: 0.2 }}`, opacity 0→1, scale 0.92→1,
  duration 0.5, ease `[0.65, 0, 0.35, 1]`.

### Project cards (`components/home/FeaturedProjects.tsx`)
- `PROJECTS` order is the order on the page **and** the "View other projects" chain on each case study
  (`NextProject` links to the next entry, wrapping around). Current order: Hungrish, ShipTurtle, Vasna,
  Kuldhara (VR), Buried in the Crowd.
- The skill tiles (`SKILLS`) are filter buttons. With none picked, the first four entries show; picking one
  shows every entry whose `skills` list contains it (so Buried in the Crowd appears only under its skills,
  e.g. Systems Design). Picking it again clears the filter. Rows of two are built from the result; an odd
  count gets an empty cell (`data-project-empty`, hidden below 1024).
- Each card's art is its own `<XxxImage>` component, switched in `ProjectImage` by `id`. Absolutely
  positioned collage layers need `data-*` hooks plus `<1024` rules in `home-responsive.css`; a single
  full-bleed `object-cover` image needs neither.

## Shared by every page
**Page transitions** (`components/PageTransition.tsx`): never use a plain `<Link>` between the landing page
and a case study. Call `usePageTransition().navigate(href, leavingBg, arrivingBg, introBackground?)`.
- Normal: the panel slides up from orange to `leavingBg`, the route changes, then it slides off in
  `arrivingBg`, so the reveal shows no seam.
- `introBackground` (a CSS background) is for a page that opens on its own full-screen intro (ShipTurtle).
  The panel slides up in that background (450ms instead of 650ms). Once the page mounts, the panel is removed
  without a second slide, so the intro starts on the screen that slipped up. Its value must match the
  intro's CSS exactly (ShipTurtle keeps it in `components/shipturtle/intro.ts`).
- The landing page prefetches every `PROJECTS` href on mount (the Read pills are buttons, not Links).
- Respect `prefers-reduced-motion` (PageTransition and the ShipTurtle intro already do).

**Contact**: footer links point to `/`, `/#featured-projects`, `/#about`. Contact email is
jeeviteshgaur28@gmail.com.

## Case studies

### Shared across all new case studies (same everywhere)
- **Fonts, fixed set:** Instrument Serif (display headings; loaded per route through
  `components/shipturtle/fonts.ts`, so import `instrumentSerif` from there and put `.variable` on the page
  root), Bricolage Grotesque (UI, labels, sub-headings: `var(--font-bricolage)`), Lato (body copy:
  `var(--font-lato)`), JetBrains Mono (CTA labels such as BACK: `var(--font-jetbrains-mono)`). Don't add
  other families.
- **Responsive rules, motion system, accessibility and metadata:** as ShipTurtle does them (below).
- **Chrome:** the shared top chrome from `components/CaseStudyChrome.tsx` (same on every case study, see
  below), plus `NextProject`, `BackToTop` and `SectionNav`, styled with the case study's own tokens.

### Top chrome, shared by every case study (`components/CaseStudyChrome.tsx`)
One look everywhere, in landing-page colours (not a case study's tokens). Change it there, never per page.
- `CaseStudyNav`: the "Available for work" bar (mailto link), fixed top centre (top right below 600px),
  the landing nav pill's size (56px, 60 on touch, 8px padding, radii 28 / 20) and its liquid glass (shared
  `GlassFilter` / `useLiquidGlass`), centred on the back button, dark "Email me !" chip (envelope only below
  460px). Shows after 100px of scroll, or with `revealAfter="<id>"` once that element has scrolled away
  (Hungrish: `hg-hero-end`, ShipTurtle: `st-hero`). Always mounted; hidden = transparent + `visibility: hidden`.
- `BackCircle`: the round back button (44px, ink `#18191B`, arrow only, no glass, aria-label "Back to home").
  A responsive hero puts `<BackCircle pageBg slot />` under its name/logo.
- `FixedBack`: the back button that stays at the top left (17px, level with the bar). With `dock` it takes
  over exactly when the hero's `slot` button reaches that line, at the same x, so the button seems to stick;
  without it (the older canvases) it is always shown.
- Render all three outside ScaleStage. z-index 60; the page transition panel (9999) covers them.

### Different per case study (lives in `components/<slug>/CLAUDE.md`)
- **Colours, spacing scale, corner radii, shadows and type sizes:** declared once as CSS custom properties on
  the page root, prefixed with a short slug code (ShipTurtle uses `--st-*` on `.page` in `Hero.module.css`;
  new case studies put them in `components/<slug>/tokens.module.css`). Section modules use only `var(--xx-…)`,
  never a raw hex, radius or spacing value. Never reuse another case study's tokens.

### Older case studies (Kuldhara, Vasna, Buried in the Crowd)
Fixed 1440 canvases (Vasna and Buried sit inside ScaleStage); Buried is **not responsive**. Page backgrounds: Kuldhara
`#FFF9F0`, Vasna `#193C3C`, Buried `#E9E4D7`. Kuldhara also uses `font-fraunces` (self-hosted on purpose for the
correct `&` glyph, so don't switch it to next/font/google). Each has its own footer; the top chrome is the shared
one (`<FixedBack pageBg />` + `<CaseStudyNav />`). Don't use them as templates for new work.
- **Kuldhara is the exception: it is responsive** the landing-page way. The 1440 canvas classes stay exact, and
  `app/work/kuldhara/kuldhara-responsive.css` (route-only) takes over below 1440 through `data-kd-*` hooks with
  `!important`. Photo collages and the pipeline diagram are fixed-size boards that scale as one picture
  (`data-kd-fit` + `data-kd-board`, with `--kd-bw` / `--kd-ar` on the wrapper); below 800 a caption replaces
  their in-picture labels, and below 600 the pipeline becomes a list. Process becomes a grid (two columns with
  the spine from 1200, one below). It has the section dial (`SectionNav` with Kuldhara colours in
  `components/kuldhara/SectionNav.module.css`) and its hero is one flattened image (`HeroPhoto.tsx`).
- **Vasna is responsive the same way**: `app/work/vasna/vasna-responsive.css` below 1440 through `data-vs-*` hooks
  (ScaleStage still scales it from 1440 up). `SplitRow` stacks below 960; the hero collage and the game-board
  photo are scaling boards (`data-vs-fit` / `data-vs-board`); Final Board, Team Members and the footer re-flow
  from absolute positions. Team Members is live HTML from Figma 1874:896 (portraits in
  `public/images/vasna/team/`). The footer is the grayscale collage with the Kuldhara footer's details and its
  own `NextProject` (next entry: Kuldhara). It has the section dial (`components/vasna/SectionDial.tsx`: the
  shared `SectionNav` with a 14-entry list, ids on the section wrappers, titles as `<h2>`). Its colours sit on a
  wrapper (`components/vasna/SectionNav.module.css`) and flip to cream while a `data-vs-dark` (teal) section is
  under the dial or the pill.

### ShipTurtle (`/work/shipturtle`): the responsive template for new case studies
Fully responsive and NOT wrapped in ScaleStage. Page background `#ECECEC` (`--st-bg`).
- Fluid `clamp()` type and spacing, CSS Modules per section, grids collapse to one column below 960px.
  No absolute positioning for layout (decorative only). No text under 13px (12px in dense design-system
  tiles, 11px in hero cards). Tap targets ≥44px. No sideways scroll at 360px.
- Check at 1440, 1280, 1024, 768, 390 and 360.
- Metadata in `page.tsx` sets `metadataBase`, canonical, `openGraph` and `twitter` with an explicit
  `images` entry (`/images/<slug>/og-image.png`, 1200×630). Don't use the `opengraph-image.*`
  convention file: it drops `og:image:alt`.
- Intro (`Hero.tsx`): an orange splash (logo + wordmark resolve, shrink, then lift like a curtain), ~2.8s.
  It plays on **every** visit (no session flag), skips on click or Escape, and is off under reduced motion.
  Its gradient is mirrored in `intro.ts` for the page transition.
- Top nav: "Jeevitesh Gaur *Portfolio*" (also links home) at the far left, "UI/UX Case Study" at the far
  right, the shared round back button (`BackCircle slot`) under the name. From 900px the nav gives the
  button's height back (`margin-bottom: -34px`) so the headline keeps its place; the nav has `z-index: 2`
  so the hero pulled up under it can't swallow the button's clicks.
- Chrome: `<CaseStudyNav revealAfter="st-hero" />` first in the page root; after `<main>`:
  `<FixedBack pageBg="#ECECEC" dock />`, `<BackToTop/>`, `<SectionNav/>`.

**Motion system** (`lib/motion.ts` + `components/shipturtle/Reveal.tsx`; import these, don't copy them)
- Kinds: `ink` (headings, pale→ink with blur), `body` (+250ms), `card`, `row`, `bar`, `pop`, `fade`,
  `swell`. Ease `[0.16, 1, 0.3, 1]`, viewport `{ once: true, amount: 0.2 }`. Mobile (<768) halves y and
  runs at 80% time. Order: `SECTION_ORDER` (heading 0, body .25, media .45) and `CARD_ORDER`
  (title .2, body .45, inner .65); stagger with `<RevealGroup stagger="group"|"inner">`.
- `<Reveal variant="ink" delay={…}>` keeps content visible in the server HTML: it only hides elements that
  start below the viewport, so no-JS and anchor jumps still show content. A shared scroll sweep force-shows
  anything the user flung past, so fast scrolling never leaves blank sections.
- `Tilt.tsx`: scroll-linked 3D tilt-in for showcase panels (`TILT` constants).
- Only opacity/transform/filter animate. Reduced motion → no movement.

**Reusable pieces in `components/shipturtle/`**
- `PlaneFlight.tsx`: pinned scroll scene in which a paper plane flies along a path and lands; the caption
  ("Let's diggg in") appears at progress ≥0.97 or once the scene is scrolled past (hysteresis back at 0.9).
- `ScrollWindow.tsx` (+ `DashboardScreens.tsx`): laptop-shaped window that scrolls a tall screenshot inside.
  It keeps the desktop aspect ratio on mobile, is swipe-scrollable, and on touch shows a 44px expand button
  that opens a full-screen `<dialog>` viewer.
- `SectionNav.tsx`: radio-tuner section dial fixed at the left (≥1280px with hover). Ticks every 3°, a fixed
  orange needle shows the current section, and the wheel over the dial browses without scrolling the page
  (spring back on leave). Click jumps the heading to 96px from the top. Below 1280 / touch it becomes a
  bottom-left pill that opens a bottom sheet. It needs `id`s on section wrappers and the `SECTIONS` list
  updated per page, plus `#content` (show) and the thank-you title id (hide).
- `BackToTop.tsx`: fixed bottom-centre button, appears once `#about` reaches the top.
- `NextProject.tsx`: "View other projects" pill linking to the next entry in `PROJECTS`, wrapping around.
  `THIS_PAGE` and `LEAVING_BG` are hard-coded per page, so copy it into the new folder and change both.
  It shows a cursor-following hover preview on desktop (`previews/<id>.webp`) and a thumbnail on mobile,
  and navigates via `usePageTransition`.
- `ProblemsMobile.tsx`: below 960, stacks the problem circles with 28px gaps and connector dots.
- `fonts.ts`: Instrument Serif via next/font (the case-study display serif).

### Adding a new case study (`<slug>` is kebab-case)
1. Copy `docs/case-study-template.md` to `components/<slug>/CLAUDE.md` and fill it in from the Figma frame
   (tokens, sections, assets) before writing code.
2. `components/<slug>/tokens.module.css`: the case study's tokens on `.page`, exactly as listed in its CLAUDE.md.
3. `app/work/<slug>/page.tsx`: ShipTurtle's metadata pattern, the page root
   `<div className={`${instrumentSerif.variable} ${tokens.page}`}>`, sections, then the fixed chrome.
4. `components/<slug>/`: one PascalCase file + CSS Module per Figma section, named exports,
   `"use client"` only where hooks or motion are used.
5. Top chrome: `<CaseStudyNav revealAfter="<hero id>" />`, `<BackCircle pageBg="<page bg>" slot />` in the
   hero and `<FixedBack pageBg="<page bg>" dock />` (see "Top chrome"). Other "go home" links →
   `navigate("/", "<page bg>", resolvedTheme === "dark" ? "#18191B" : "#EFF0F1")`.
6. Images → `public/images/<slug>/`, referenced as `/images/<slug>/file.ext` from plain `<img>`.
7. Linking a case study from home: add or edit a `PROJECTS` entry with `id`, `title`, `description`,
   `tags`, `team`, `cta: "read"`, `href: "/work/<slug>"`, `bgColor: "<page bg>"` (+ `introBackground` if it
   opens on a full-screen intro). Add the `id` to the `Project["id"]` union and an image component in
   `ProjectImage`. Card art → `public/images/projects/`; also make `public/images/projects/previews/<id>.webp`
   (560×280). The card image slot is 570×375 at 1440.
8. Stop dev, `npm run build`, then check the case study at 1440, 1280, 1024, 768, 390 and 360 and the landing
   cards at 1440, 1024 and 390 and on touch.

## Conventions
- Components: PascalCase files, named exports (`export function Hero()`), one section per file.
- Routes and image folders: kebab-case slugs. New image filenames: kebab-case, no spaces
  (some older Vasna/Buried assets have spaces, so don't copy that).
- Images: SVG for vectors/icons/dividers, PNG for raster (JPG is acceptable for photos, WebP for previews).
  Plain `<img>` is used everywhere, not `next/image`. Compress large images before adding them (some current
  Vasna files are >3MB and make that page slow).
- Comments explain *why* a value matches Figma. Keep that style when porting tricky bits.
- Get the exact spacing, sizes and assets from the Figma node (Figma MCP) and don't guess them.
