# Jeevitesh Gaur — Portfolio

A personal design portfolio: one home page and some long, hand-built case study pages.
Each page is a pixel-faithful port of a **1440px-wide Figma canvas**, from the file "The Only Design"
(Figma file key `bKSmzVXlqS87cEn1PQGlar`).

## Stack
- Next.js 14.2 (App Router), React 18, TypeScript (strict), path alias `@/*` → project root
- Tailwind CSS 3.4 (`darkMode: "class"`), plus CSS Modules for the Buried-in-the-Crowd case study
- framer-motion 11 for animation, next-themes for light/dark mode
- No CMS and no data layer. All content is hard-coded JSX.

## Run / build / deploy
- `npm install`, then `npm run dev` → http://localhost:3000
- `npm run build` runs the production build. Run it before pushing, because it catches type and route errors.
- `npm run lint` has no ESLint config yet, so the first run will prompt you to set one up.
- Deploy: Vercel → https://jeevitesh-s-portfolio.vercel.app. The repo has no `vercel.json` or `.vercel/`, so
  it deploys through Vercel's GitHub integration from `github.com/JeeviteshGaur28/Jeevitesh-s-Portfolio`.
  Pushing to `main` deploys production. `next.config.mjs` is empty (defaults).

## Folder map
```
app/
  layout.tsx            fonts, metadata, ThemeProvider, PageTransitionProvider
  page.tsx              home (IntroLoader + ScaleStage + home sections + fixed BottomNav)
  globals.css           Tailwind directives only
  home-responsive.css   home-only <1440px responsive layer, keyed on data-* attributes
  fonts/                self-hosted Fraunces variable TTFs
  work/<slug>/page.tsx  one route per case study: kuldhara, vasna, buried-in-the-crowd, shipturtle
  icon.svg              site favicon (placeholder "JG" mark)
components/
  ScaleStage.tsx        scales the 1440 canvas up on wider screens (see below)
  PageTransition.tsx    slip-up panel transition + usePageTransition()
  IntroLoader.tsx       home splash
  home/                 Hero, FeaturedProjects, Loadout, TestimonialsAboutFooter, BottomNav, AudioPlayer
  <slug>/               one folder of section components per case study
lib/motion.ts           shared scroll-motion presets (used by shipturtle; reuse for new case studies)
public/images/<slug>/   images per case study; public/images/projects/ = home card art,
                        public/images/projects/previews/ = 560×280 webp covers for the next-project hover card
public/audio/           AudioPlayer track
```
Ignore these when exploring: `node_modules .next deliverables output tmp .codex* .impeccable* .agents
.taste-skill* .project-audit-source .figma-review Jeevi-case-study-test`. They hold scratch or tool output, and the root `*.png`/`*.md` files are review screenshots and research notes.

## Layout model (important)
- Everything is authored at a fixed **1440px** width with px values taken straight from Figma
  (`w-[1440px]`, `text-[52px]`, `px-[27px]` …). Keep using exact arbitrary-value classes and don't round them off.
- `<ScaleStage>` wraps the page `<main>`. At ≥1440px it uniformly `transform: scale()`s the
  canvas to fill the viewport. Below 1440 it does nothing.
- **Anything `position: fixed` (navs, back buttons, BottomNav) must render OUTSIDE ScaleStage.**
  A transformed ancestor breaks fixed positioning.
- Breakpoints (home only, in `app/home-responsive.css`): `<1440`, `1024–1199`, `<1024`, `<768`,
  `(hover:none)`. Target elements with `data-*` hooks (`data-home-frame`, `data-project-card`, …)
  and `!important`. Case study pages are **not responsive** yet.

## Design system
**Fonts** (CSS vars set in layout.tsx, Tailwind classes in tailwind.config.ts):
`font-bricolage` (home headings/UI), `font-outfit` (small UI, tags, footer links),
`font-lato` (body copy in case studies), `font-fraunces` (serif display, case-study headings;
self-hosted on purpose for the correct `&` glyph, so don't switch it to next/font/google),
`font-mono` (JetBrains Mono: CTA labels like BACK/READ), `font-gochi` (handwritten accents).

**Colours** (hard-coded hex, no tokens):
- Home light bg `#EFF0F1`, dark bg `#18191B`. Ink `#0C0C0C` / `#18191B`. Hairlines `#c3c4c8` at 0.8px
- Brand accent orange `#FE5B2A` (CTAs, dots, transition panel). Tag blue `#0059FF` on `rgba(0,89,255,0.11)`
- Case-study page backgrounds: Kuldhara `#FFF9F0`, Vasna `#193C3C`, Buried `#E9E4D7`
- Dark mode is home only, via `dark:` classes. Theme images swap with paired
  `dark:hidden` / `hidden dark:block` `<img>`s (e.g. `plus-grid.png` / `plus-grid-dark.png`).

**Shared patterns**
- Orange pill CTA: `rounded-[98px] bg-[#fe5b2a]` + backdrop-blur + inset highlight span + drop
  shadow (see `ReadPill` in FeaturedProjects, `BackButton` in vasna).
- Neumorphic chips on home: soft dual box-shadows (SKILLS label).
- Section divider: `SectionDivider` in `components/kuldhara/Ornaments.tsx`.
- No global nav or footer component exists. Each case study has its own `CaseStudyNav`
  (fades in after 96px scroll; avatar + "Available for work" + email pill), its own `BackButton`, and
  its own `ContactArea`/footer. Copy the closest one into the new folder and adapt it.

**Animation**
- framer-motion: scroll reveals use `whileInView` with `viewport={{ once: true, amount: 0.2 }}`,
  `opacity 0→1, scale 0.92→1`, `duration 0.5`, ease `[0.65, 0, 0.35, 1]`.
- Page transitions: never use a plain `<Link>` between home and a case study. Call
  `usePageTransition().navigate(href, leavingBg, arrivingBg)`. The panel takes the leaving page's
  bg colour while covering and the arriving page's colour while revealing.
- Respect `prefers-reduced-motion` (PageTransition already does).

## Adding a new case study (`<slug>` is kebab-case)
1. `app/work/<slug>/page.tsx`: export `metadata` with
   `title: "<Name> — Case Study"` and a one-line `description`. Render the fixed chrome
   (`<BackButton/>`, `<CaseStudyNav/>`) first, then `<ScaleStage><main className="mx-auto w-[1440px]">…`
   (Vasna is the cleanest template).
2. `components/<slug>/`: one PascalCase file per Figma section (`Hero.tsx`, `ResearchProcess.tsx`…),
   named exports, `"use client"` only where hooks or motion are used.
3. `BackButton` → `navigate("/", "<page bg>", resolvedTheme === "dark" ? "#18191B" : "#EFF0F1")`.
4. Images → `public/images/<slug>/`, referenced as `/images/<slug>/file.png` from plain `<img>`.
5. Link from home: add or edit an entry in the `PROJECTS` array in
   `components/home/FeaturedProjects.tsx` with `href: "/work/<slug>"`, `bgColor: "<page bg>"`,
   `cta: "read"`. Card art goes in `public/images/projects/`. Cards render in rows of two.
6. Footer links point to `/`, `/#featured-projects`, `/#about`. Contact email is jeeviteshgaur28@gmail.com.
7. `npm run build`, then check at 1440 and at a wider width (ScaleStage).

## Conventions
- Components: PascalCase files, named exports (`export function Hero()`), one section per file.
- Routes and image folders: kebab-case slugs. New image filenames: kebab-case, no spaces
  (some older Vasna/Buried assets have spaces, so don't copy that).
- Images: SVG for vectors/icons/dividers, PNG for raster (JPG is acceptable for photos). Plain `<img>` is used
  everywhere, not `next/image`. Compress large PNGs before adding them (some current files are >3MB).
- Comments explain *why* a value matches Figma. Keep that style when porting tricky bits.
- Styling: Tailwind arbitrary values by default. CSS Modules exist in buried-in-the-crowd and shipturtle.
- Get the exact spacing, sizes and assets from the Figma node (Figma MCP) and don't guess them.

## ShipTurtle (`/work/shipturtle`): the responsive, reusable template
Unlike the older case studies, ShipTurtle is **fully responsive** and is NOT wrapped in ScaleStage.
Use it as the starting point for new case studies. Rules it follows:
- Fluid `clamp()` type and spacing, CSS Modules per section, grids collapse to one column below 960px.
  No absolute positioning for layout (decorative only). No text under 13px (12px in dense design-system
  tiles, 11px in hero cards). Tap targets ≥44px. No sideways scroll at 360px.
- Check at 1440, 1280, 1024, 768, 390 and 360.
- Metadata in `page.tsx` sets `metadataBase`, canonical, `openGraph` and `twitter` with an explicit
  `images` entry (`/images/shipturtle/og-image.png`, 1200×630). Don't use the `opengraph-image.*`
  convention file: it drops `og:image:alt`.
- Fixed chrome rendered after `<main>`: `<BackToTop/>`, `<SectionNav/>`.

**Motion system** (`lib/motion.ts` + `components/shipturtle/Reveal.tsx`)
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
- `NextProject.tsx`: "View other projects" pill linking to the next `cta: "read"` entry in `PROJECTS`
  (exported from `FeaturedProjects.tsx`), wrapping around. It shows a cursor-following hover preview on
  desktop and a thumbnail on mobile, and navigates via `usePageTransition`.
- `ProblemsMobile.tsx`: below 960, stacks the problem circles with 28px gaps and connector dots.
- `fonts.ts`: Instrument Serif via next/font (shipturtle display serif).
