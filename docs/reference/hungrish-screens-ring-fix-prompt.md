# Hungrish: screens ring, fix prompt for Claude Code

How to use: save `hungrish-screens-ring-reference.html` in the repo at `docs/reference/`, then paste everything below the line into Claude Code.

---

Change the scroll-driven screens section you already built on the Hungrish case study. Stay on the current branch. Do not push, merge or deploy. Touch nothing else on the page.

**Open `docs/reference/hungrish-screens-ring-reference.html` in a browser and read its script before you change anything.** It is a tested, working version of exactly what I want, with my real screens. Port its geometry, focus and snapping into our component. Where this text and the file differ on a number, the file wins. This replaces the ring, screen order and placement in any earlier prompt.

## What is wrong now

1. No focal point. The screens behind are too big, too sharp and too close, so everything competes with the middle one.
2. The screens behind are cut off by the middle one and look like a fan, not a ring.
3. Only 15 screens are used. I want all 27.
4. The section is in the wrong place on the page.

## What to build

**1. Move the section.** It goes directly after "Five design decisions" and directly before "Where I would draw the line". Remove it from where it is now and leave no empty gap there. Update the section nav if it lists this section.

**2. One big screen in the middle.** Centred, sharp, full opacity, soft purple shadow, about 66% of the viewport height on desktop. It is the only sharp, full-strength thing in the section.

**3. A full ring of small screens around it.**
- The small screens sit on a complete ellipse around the main one, evenly spaced: nearest at the bottom left and bottom right, up both sides, meeting at the back, above the main screen. It should read as a circle coming from behind.
- 7 small screens on each side on desktop, 5 on each side on mobile.
- They are much smaller: about 38% of the main screen's height at the front, shrinking to about 21% at the back.
- When settled, every small screen is fully visible. None is hidden behind the main screen or cut off by the window. Small overlaps between neighbours on the ring are fine.
- They are quieter: opacity from about 0.78 at the front to 0.5 at the back, blur from about 0.8px to 1.5px. The main screen has no blur.
- It is a closed loop: on the first and last screen the ring is still full on both sides.

**4. The change between screens.** The next screen comes from the bottom right of the ring, grows, sharpens and takes the centre. The old one shrinks, softens and joins the ring at the bottom left. Every other screen moves one step round. One continuous move tied to scroll, forwards and backwards.

**5. Fits in one window.** The stage is pinned and exactly `100svh`. Main screen, whole ring and counter are all visible at once. Scrolling only turns the ring.

**6. Scroll and snap.** GSAP ScrollTrigger for the pin and scrub, Lenis for smoothing, about 35vh of scroll per screen. **Do not use ScrollTrigger's `snap` option.** It fights with Lenis: one wheel notch bounces back and a fast scroll jumps to the last screen. Snap through `lenis.scrollTo` once scrolling goes idle, as the reference does. Use the site's existing Lenis instance and do not create a second one.

**7. Counter.** `13 / 27  Home, evening` in small text under the main screen. No heading, no eyebrow label.

## All 27 screens, in this order

Use **only** the image files in `C:\Users\Admin\Desktop\Hungrish\Screens`. Do not export, download or redraw any screen from Figma. The order below already comes from my Figma file, so you do not need to open Figma for this.

| # | File | Caption |
|---|---|---|
| 1 | `Hungrish · Splash (final).png` | Splash |
| 2 | `Onboarding · 01 Welcome (Lovi style).png` | Welcome |
| 3 | `Onboarding · 02 You’re not alone (Lovi style).png` | You’re not alone |
| 4 | `Onboarding · 03 Name.png` | Your name |
| 5 | `Onboarding · 04 When cravings hit.png` | When cravings hit |
| 6 | `Onboarding · 05 What comes before.png` | What comes before |
| 7 | `Onboarding · 06 Pick your buddy.png` | Pick your buddy |
| 8 | `Onboarding · 07 Your plan.png` | Your plan |
| 9 | `Onboarding · 08 Our promise.png` | Our promise |
| 10 | `Onboarding · 09 Pick your apps.png` | Pick your apps |
| 11 | `Onboarding · 10 Notifications.png` | Notifications |
| 12 | `Onboarding · 11 All set.png` | All set |
| 13 | `Main · 07b Home (hero image).png` | Home, evening |
| 14 | `Main · 01 Pop-up over delivery app.png` | The pop-up |
| 15 | `Main · 01c Pop-up over Zomato (real).png` | The pop-up in a real app |
| 16 | `Main · 01d AI thinking.png` | Thinking |
| 17 | `Main · 02b AI guess (ink tiles).png` | The guess |
| 18 | `Main · 03b Choose (ink tiles).png` | Choose |
| 19 | `Main · 04b 10-minute pause (tick ring).png` | The pause |
| 20 | `Main · 05 Check-in after.png` | Check-in |
| 21 | `Main · 06b Your week (chart hero).png` | Your week |
| 22 | `08 You.png` | You |
| 23 | `Main · 08 Toolkit.png` | Toolkit |
| 24 | `Main · 08b Tool · Reset with water.png` | Reset with water |
| 25 | `Main · 08c Tool · Put it into words.png` | Put it into words |
| 26 | `Home L-B · Illustrated.png` | Home, illustrated |
| 27 | `Main · 07 Home — FINAL.png` | Home |

- Convert to WebP in `public/images/hungrish/screens/` as `01.webp` to `27.webp`, about 1500px tall. The PNGs are 1206×2622 with transparent rounded corners, so keep the transparency.
- **File 15 is different:** it is 1410×2817 with a shadow around it. Crop it to the phone (x 121–1292, y 16–2631) before converting, or it will look smaller than the rest.
- If a file name does not match because of a special character, match it by its words. Never skip a screen. The build must end with exactly 27.

## Mobile and reduced motion

- **Mobile (below 700px):** same idea. Main screen about half the viewport width, ring around it, nearest two screens below it, counter at the bottom. The reference handles this.
- **Reduced motion:** no pin, no blur, no Lenis. A simple row that scrolls sideways, all 27 screens with captions.
- Arrow keys move one screen while the section is in view, without trapping keyboard users in it. Clicking a small screen brings it to the centre.

## Performance

Animate only `transform`, `opacity` and `filter`. Hide screens that are not on the ring. Load images shortly before the section comes into view. If blur drops frames on mobile, remove the blur there and keep the lower opacity.

## Check, fix, repeat

1. Screenshot screens 1, 13, 14 and 27, plus one frame halfway between 13 and 14, at 1440×900, 1280×720, 768×1024, 390×844 and 360×640. Compare with the reference at the same size.
2. Look at each one and ask: is the middle screen the first thing I see? Is it a full ring? Is every small screen fully visible? If any answer is no, fix it and take the screenshots again.
3. Scroll with real wheel events: one notch forward moves exactly one screen, one notch back returns one, and a fast scroll stops on a whole screen.
4. Count the screens: 27, in the order above.
5. Confirm the section sits between "Five design decisions" and "Where I would draw the line", that the pin releases with no empty gap, and that the other scroll animations still work.
6. Run `npm run build` with the dev server stopped. No errors, no console warnings.

Commit when everything passes. Then show me the 1440 and 390 screenshots and list anything you could not match.
