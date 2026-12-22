# Hungrish case study: hero intro (phone fades into the hero) — Claude Code prompt

Put `hungrish-hero-intro-prototype.html` in `docs/reference/` first. It is a working prototype of the whole sequence and the source of truth for timings. Then paste everything below the line into Claude Code in the portfolio repo.

---

## Task

Build the hero of the Hungrish case study page (`/work/hungrish`). The page itself opens normally (white page, the site's normal nav). The hero is **the Hungrish splash screen**, and it opens like this:

1. A phone is centred on the white page and plays the approved Hungrish app intro inside it.
2. The splash screen and the hero image are the same artwork (purple screen, character, "hungrish" wordmark, "kind of hungry?"). So the phone simply fades away and its purple screen grows into the full hero panel. The character and wordmark move up a little and scale slightly, so it reads as one picture getting bigger.
3. As the panel finishes growing, the **meta labels** and the **three wireframe phones** dissolve in (fade and rise gently). They are not part of the intro itself.
4. The page scroll unlocks. The hero stays settled.

This is a rough plan from the designer. If you see a clearly better way to do any part, do it and tell me what you changed and why.

Read first: root `CLAUDE.md`, `docs/case-study-template.md`, `components/hungrish/CLAUDE.md` (create it from the template first if it does not exist yet), `lib/motion.ts`, and `components/shipturtle/`.

## Rules

- **Text in the hero:** "hungrish", "kind of hungry?" and the meta labels only. The labels are **Mobile app · UI/UX · Interaction design · 2026** (confirm the exact labels with me). No headline, no one-liner, no name or nav text I did not ask for, no visible "Skip" or "Replay" buttons. (A visually hidden `<h1>` for accessibility is fine.)
- **Three wireframe phones** sit along the bottom edge of the hero, tilted −5° / 0° / +5°, partly cropped by the panel. In the prototype they are plain wireframe cards. Replace them with real screen exports (Pop-up `2835:1405`, Pause `2825:1693`, Home day `2840:2978` from Figma node `2836:2434`) unless I say to keep the wireframe look. Use the shared `Tilt` for the pose.
- **Nothing of the above appears during the phone intro.** It only dissolves in during the morph.
- **Light only.** No black or dark backgrounds anywhere in the sequence. Page is white. The panel gradient is `#D9D0FF → #A896F2 → #7D6BDC` (the approved intro ended at `#5E49C5`; do not go that dark). Yellow `#FDCA49` only on the buddy.
- Wordmark font: Bricolage Grotesque 700, tagline Onest 500, both loaded with `next/font`, not a CDN. No Instrument Serif. If `components/hungrish/CLAUDE.md` sets other type rules for the page, that file wins for the page; the hero lockup stays in the app's wordmark face.
- Respect the existing responsive rules: fluid `clamp()` type, no sideways scroll at 360px.

## Reference prototype

`docs/reference/hungrish-hero-intro-prototype.html`. Open it, press **R** to replay, and port it to React. Keep its technique:

- **One full-size panel, clipped.** `.clipA` is as big as the hero and is clipped with `clip-path: inset(... round R)` to the phone's rectangle. The morph animates that `inset()` from the phone rect to the hero card rect (`inset(72px 24px 24px round 40px)`; 12px sides on mobile). Nothing animates `width`, `height` or `top`.
- **Two nested clips.** Inside the panel, `.reveal` has its own `circle()` clip that opens the purple screen (the approved intro step). Because the clips are nested they intersect on their own. When the circle finishes, set its `clip-path` to `none` and cancel the animation, otherwise the final panel stays circular.
- **The phone is separate.** It is only the cream screen, status bar and falling purple dot, plus a shadow element. It fades out as the panel grows over it.
- **Same centre.** Phone, falling dot, circle origin and lockup share one centre point `(W/2, phoneTop + 0.46 × phoneHeight)`. The lockup then translates up to about 25% of the panel height (20% on mobile) and scales (`clamp(0.9, 1.5, panelWidth × 0.17 / wordWidth)`, `× 0.5` on mobile), with the same easing as the panel (`cubic-bezier(.76,0,.24,1)`, 1150 ms), so it looks like one object moving. Use `offsetWidth` for the word width so it ignores transforms. The labels sit just under the lockup.
- **Phone size.** `s = min(1, (heroHeight − 120) / 874, 0.84 × heroWidth / 402)`, exposed as `--s`. All phone-internal sizes are `calc(Npx * var(--s))`.
- **Dot on the i.** The tiny character sits on the dotless `ı`, positioned from the real glyph's measured ascent (`measureText().actualBoundingBoxAscent`) after fonts load. Recompute on resize. Measure before the lockup is scaled.

## Timeline (ms from page load)

| Time | What happens |
|---|---|
| 0 | White page and nav visible. Phone centred, cream screen. Scroll locked. |
| 0–1500 | Purple dot falls and bounces, soft shadow. |
| 1500–1860 | One slow breath in (dot scales to 1.3). |
| 1860–2760 | Circle opens to the purple screen inside the phone shape. |
| 2380–3530 | Yellow dot grows into the character; "hungrish" rises letter by letter. |
| 3530–4650 | Tiny character settles on the i; "kind of hungry?" fades in. Character breathes (loop). |
| 4650–5800 | **Morph.** Panel grows from phone to hero card. Phone, shadow and status bar fade. Lockup moves up and scales slightly. |
| 5350–6250 | Labels dissolve in (fade + 10 px rise). |
| 5450–6550 | Three wireframe phones rise from the bottom edge, 110 ms apart. |
| ~6300 | Scroll unlocks. |

Keep the intro itself (0–4650) exactly as approved. Only the morph is new.

## Behaviour

- **Scroll lock** while the sequence runs, without layout shift (`scrollbar-gutter: stable`).
- **Skip:** `Esc`, or a click or scroll after 1 s. No visible button; keep a visually hidden "Skip intro" button as the first focusable element, shown only on keyboard focus. Skipping jumps to the final hero state.
- **Plays once per browser session** (`sessionStorage`). `?intro=1` forces it. Repeat visits show the final hero state instantly.
- **`prefers-reduced-motion`:** render the final hero state immediately.
- **No flash:** the first server-rendered frame is the plain white hero area at full height (`100svh`, min 640 px). With JS disabled, show the final state.
- **Accessibility:** the intro is decorative (`aria-hidden`). A visually hidden `<h1>` ("Hungrish, kind of hungry?"). The character has an accessible label.
- **Performance:** animate only `transform`, `opacity`, `clip-path`. Cancel animations on unmount. Use the Web Animations API like the prototype, or the project's motion library if `lib/motion.ts` already wraps it. One client component, e.g. `components/hungrish/HeroIntro.tsx`.

## Responsive

Check 1440, 1280, 1024, 768, 390 and 360.

- Desktop: phone about 60–70% of viewport height. Mobile (390/360): phone about 84% of the width; final panel inset 12 px; labels wrap to two rows; phones bleed off the bottom edge.
- On resize after the intro, recompute and apply the final state without replaying. No horizontal scroll at 360.

## Work order (stop for review after each)

1. Static final hero (panel, lockup, labels, three phones; no animation) at all breakpoints. Screenshot it.
2. Add the intro and the morph. Screenshot frames at 1.0, 2.5, 3.8, 5.0, 5.6 and 6.5 s on desktop and 390 px.
3. Add skip, scroll lock, reduced motion, once-per-session. Test each.
4. `npm run build` (stop `npm run dev` first).

Do not commit until I have reviewed steps 1 and 2.

## Done when

- Opening `/work/hungrish` shows the phone intro, then the phone fades into the hero with no jump, flicker or double image. It reads as the same picture getting bigger.
- Nothing but the phone intro plays at first; the labels and the three phones dissolve in during the morph. No dark backgrounds at any point.
- Skip and reduced motion land on the identical final state.
- `npm run build` passes and there is no console error.
