# Hungrish case study: overnight build prompt for Claude Code

How to use: put `hungrish-hero-intro-prototype.html` and `hungrish-hero-intro-prompt.md` in `docs/reference/`, then paste everything below the line into Claude Code. Start Claude Code in a mode that will not stop to ask for approval on file edits and normal dev commands, and keep the computer awake.

---

## Mission

Build the **entire Hungrish case study** at `/work/hungrish` in this repo, working on your own through the night, in loops: **build → render and check → fix → check again**. I am asleep. Do not stop to ask me questions. Decide, write the decision in the log, and carry on. Keep going until the whole page is built and has passed the final checks below. When it is done, stop and write the final report. I will tell you what to do next in the morning.

## Read first

1. Root `CLAUDE.md`, `docs/case-study-template.md`, and `components/hungrish/CLAUDE.md` (create it from the template first if it is missing).
2. `lib/motion.ts` and `components/shipturtle/` (`Reveal`, `Tilt`, `ScrollWindow`, `SectionNav`, `BackToTop`, `NextProject`). Reuse them; do not rebuild what exists.
3. `docs/reference/hungrish-hero-intro-prompt.md` and `docs/reference/hungrish-hero-intro-prototype.html` for the hero opening. Build the hero exactly as described there.
4. Figma file `bKSmzVXlqS87cEn1PQGlar` through the Figma MCP. Run `whoami` first. If the file is not reachable, log it, use any exported images and docs already in the repo, and keep going.
   - Case study layout and copy: "Hungrish Case Study" node `2982:2760` on page `2901:10238` (longer variant `3009:7961`). **This frame is the source of truth for sections, order and copy.**
   - App screens: section `2836:2434` (Pop-up `2835:1405`, AI thinking `2847:2138`, AI guess `2831:1341`, Choose `2831:1453`, Pause `2825:1693`, Check-in `2819:1699`, Week `2826:1741`, Home night `2847:2031`, Home day `2840:2978`, Toolkit `2843:2004/2100/2140`, You `2814:1543`, Onboarding 01–11).
   - Personas: nodes `2994:211`, `2994:244`, `2994:292`, `2994:340`.
   - Design-system bento: wrapper `3028:211`.
   - Decisions section: `3073:427` (five rows).
   Export the images you need as compressed WebP into `public/images/hungrish/` with `width` and `height` set, and use `next/image`.

## Hard rules (never break)

- **Branch:** work on a new branch `hungrish-case-study`. Commit after each finished section with a clear message. **Never push, never merge to main, never deploy, never force anything.**
- **Do not change** the ShipTurtle page, the landing page, or shared components in a way that changes how they behave. If you must touch a shared file, make an additive change and note it in the log. Delete nothing that you did not create.
- **Content:** never invent quotes, numbers or results. Research is exploratory (50-response survey, 4 interviews, 5 apps / 66 review signals). There was no usability test, no real AI and no detection of delivery-app use; those are a Figma prototype only. Use only the quotes and numbers that are in the Figma frame or the repo docs. If something is missing, leave a clearly marked placeholder and list it in the report. Sample data on the You screen must be placeholders ("Aanya" and an example email), never real personal data. Keep the "no gamification" decision explicit.
- **Look:** white page, near-black text, one soft purple family, yellow only on the buddy, one small accent. No dark or black section backgrounds. **No small eyebrow labels above headings. No Instrument Serif.** Fonts and tokens come from `components/hungrish/CLAUDE.md`. Fluid `clamp()` type, grids collapse below 960 px, no sideways scroll at 360 px.
- Do not install global packages or run destructive commands. Stop `npm run dev` before `npm run build`.

## Page structure

Build the sections in the order of Figma node `2982:2760`. From what I told you, the order and the animation for each is:

1. **Hero** — phone intro that fades into the hero (see the reference docs). Meta labels and three wireframe phones dissolve in during the morph.
2. **Problem and solution** — animation A below.
3. **Research and survey** — normal.
4. **What students told me** — normal.
5. **User personas** — animation B below.
6. **Insights** — normal, no animation.
7. **Explore the supporting work** — build only the card. No animation. I will do this one myself later.
8. **How might we** — animation C below.
9. **Every remaining section in the Figma frame** (flow, decisions, visual language / design system, iterations, onboarding, closer look, principles, outcome, footer and next project). **No animation in these**, except the design system (animation D).

"Normal" means the project's standard `Reveal` fade-up from `lib/motion.ts` and nothing else. After "How might we", use no scroll animation at all, only static layout, except animation D. You may add small extra polish to sections 1–8 only if it uses `lib/motion.ts` presets, costs no performance, and you list it in the log.

## The animations

**A. Problem → solution (scroll-driven).** This section has a left line, a gradient block in the middle, and a right line. The yellow buddy icon sits in the centre of the gradient. After the Problem content, as the user scrolls, the buddy **pops up**, then **travels along the left line**, and as it moves it **reveals the gradient**. It then **travels along the right line** and as it moves it **reveals the Solution**. Make it scroll-linked (scrubbed), so it can be run forwards and backwards with the scroll, and smooth. Check the Figma frame for the exact positions of the lines and gradient. On mobile, stack the sections and let the buddy travel down the lines. With reduced motion, show everything revealed and the buddy at rest.

**B. User personas (hover / plus).** Three persona cards (Aanya, Kabir, Meera). When the user **hovers a card, or clicks its plus icon**, that card expands into the **full persona** (use the persona content from the Figma persona nodes; its width matches a persona card in the layout), and the other two cards **slide to the two far ends and shrink to slim, thin vertical strips**. Moving away or clicking again returns all three to the normal layout. Make it smooth (one shared easing, about 450–600 ms, animate `transform`/`flex-grow` without layout jank), add a short hover-intent delay (about 120 ms) so it does not flicker, and make the plus a real `<button>` with `aria-expanded`, focus-visible styles and Enter/Space support. Touch devices: tap the plus. On mobile, use a vertical accordion instead.

**C. How might we (typing).** When the section scrolls into view, a **typing cursor types out the how-might-we statement(s)** character by character with a blinking caret. Play once. Keep the full text in the DOM for screen readers (visually typed, accessibly complete), and show the full text immediately with reduced motion.

**D. Design system (colour hover).** In the colour palette there are **no visible labels** (no hex code or colour name) by default. When the user **hovers a colour swatch** (or focuses it with the keyboard, or taps it on touch), that swatch **expands to take the space of about one and a half of the existing rectangles** (neighbours make room), and its **hex code and name pop out**: if the hex code is on the right side it slides in **from right to left**, and the name (for example "Lavender") slides in **from left to right**. It must be as smooth as possible: one easing, no jumps, no layout shift in the rest of the page. Keep the name and hex available to screen readers at all times (`aria-label`), and show them as visible text on focus/tap too.

## The loop (this is how you work all night)

For **each section**:
1. Build it (semantic HTML, responsive from 360 px up).
2. Run `npm run build` and lint. Fix errors.
3. Render it with Playwright (install it as a dev dependency if it is missing) at **1440, 1280, 1024, 768, 390 and 360** wide. Save screenshots in `qa/hungrish/<section>/`.
4. Compare each screenshot with the Figma screenshot of the same section (Figma MCP `get_screenshot`): layout, spacing, copy, colours, type, order. Check for overlap, clipped text, empty gaps, sideways scroll, broken images, console errors, and anything that looks wrong or "AI-made".
5. For each animated section, also test the animation: capture frames at several scroll positions or hover states, check that it is smooth, starts and ends cleanly, and is also correct with reduced motion.
6. If anything is wrong, fix it and go back to step 2. Allow up to 5 rounds per section. If it still fails after 5, log the problem clearly and move on.
7. Commit the section.

After all sections are built, do a **whole-page pass**: scroll the full page at every width, check the scroll-linked animation A from top to bottom and back, check hover/focus/tap paths for B and D, check C, check keyboard navigation and focus order, check that no horizontal scroll exists at 360 px, check there are no console errors or hydration warnings, check image sizes and loading (LCP image priority, lazy for the rest), and confirm the section nav and back-to-top work. Fix what you find and repeat the whole-page pass. **Finish only after two clean whole-page passes in a row.**

## Log and final report

- Keep `docs/hungrish-build-log.md` updated as you go: decisions you made, assumptions, problems, rounds per section, and anything you left as a placeholder.
- At the end, write `docs/hungrish-final-report.md`: what was built (sections and animations), what passed, what is still open (placeholders, missing assets, anything I should decide), screenshots folder, and the commit list. Then print **HUNGRISH CASE STUDY COMPLETE** and stop. Do not start any other work.
