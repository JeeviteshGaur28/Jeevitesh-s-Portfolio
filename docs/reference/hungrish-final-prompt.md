# Hungrish case study: final update prompt

Update the Hungrish case study page. There are three parts: the screens ring, the back button and the top bar. Stay on the current branch. Do not push, merge or deploy. Do not change any other page. If something below is already done, check it and leave it. Where this file differs from an earlier prompt, follow this file.

## Part 1: Screens ring

Keep the scroll animation exactly as it looks in `docs/reference/hungrish-screens-ring-reference.html`: ring shape, sizes, spacing, opacity, blur, shadow, and how one screen changes into the next as you scroll. Only change what triggers it.

**Remove**
- The ScrollTrigger pin for this section and the long empty scroll distance it created. The page must never freeze.
- The "1 / 27" counter and the screen name under the main screen.

**New behaviour on desktop**
- The section is a normal block on the page, `100svh` tall.
- Mouse over the screens (inside the oval formed by the ring): wheel or trackpad scrolling turns the ring and the page stays still. Scroll down for the next screen, up for the previous one.
- Mouse anywhere outside that oval, including the corners and the left and right sides: scrolling moves the page as normal.
- One wheel notch moves one screen. The ring moves smoothly with the scroll, then settles on a whole screen.
- Scrolling is the only thing that turns the ring. No dragging, clicking, arrows, autoplay or skip button.

**People must never get stuck or caught by accident**
- On the last screen, scrolling down moves the page on. On the first screen, scrolling up moves the page back up. The ring does not loop from last to first, but it still looks full on both sides at the first and last screen.
- If someone is already scrolling the page and the ring slides under their mouse, the page keeps moving. The ring only takes over when at least 85% of it is in view and a new scroll starts after a pause of about 200ms.
- When the ring reaches its first or last screen, the same scroll must not run straight on into the page. The next new scroll moves the page.

**How to build it:** put a non-passive wheel listener on the section and test whether the pointer is inside the oval. When the ring should turn, call `preventDefault` and `stopPropagation` so Lenis does not receive the event. Otherwise do nothing and let Lenis scroll the page. Use the existing Lenis instance. Do not add a second one.

**Mobile and tablet (touch):** the same ring and the same animation. A sideways swipe on the ring turns it, and an up or down swipe scrolls the page. Use `touch-action: pan-y`. The ring follows the finger and settles on a whole screen. The main screen is about half the viewport width, with 5 small screens on each side. If blur drops frames, remove the blur on mobile and keep the lower opacity.

**Reduced motion:** replace the ring with a simple row of all 27 screens that scrolls sideways.

**Screen readers:** label the section "Hungrish app screens" and keep alt text on all 27 images.

**Look**
- One big, sharp screen in the centre, about 66% of the viewport height on desktop.
- A full ring of much smaller, softer screens around it, 7 on each side on desktop. When settled, every small screen is fully visible.
- The middle screen must be the first thing people notice.

**Placement:** directly after "Five design decisions" and directly before "Where I would draw the line".

**Images:** use all 27 screens, only from `C:\Users\Admin\Desktop\Hungrish\Screens`. Take nothing from Figma. Order:

1. Splash (final)
2. Onboarding 01 Welcome
3. Onboarding 02 You're not alone
4. Onboarding 03 Name
5. Onboarding 04 When cravings hit
6. Onboarding 05 What comes before
7. Onboarding 06 Pick your buddy
8. Onboarding 07 Your plan
9. Onboarding 08 Our promise
10. Onboarding 09 Pick your apps
11. Onboarding 10 Notifications
12. Onboarding 11 All set
13. Main 07b Home (hero image)
14. Main 01 Pop-up over delivery app
15. Main 01c Pop-up over Zomato
16. Main 01d AI thinking
17. Main 02b AI guess
18. Main 03b Choose
19. Main 04b 10-minute pause
20. Main 05 Check-in after
21. Main 06b Your week
22. 08 You
23. Main 08 Toolkit
24. Main 08b Reset with water
25. Main 08c Put it into words
26. Home L-B Illustrated
27. Main 07 Home FINAL

Convert to WebP, about 1500px tall, keeping the transparent corners. The Zomato file has a shadow around it, so crop it to the phone first (x 121 to 1292, y 16 to 2631).

## Part 2: Back button

In the hero, the Hungrish logo and the title "Hungrish" sit in the top left corner. Move the back button just below them:
- Line up its left edge with the left edge of the logo.
- Leave a gap of about 16px on desktop and 12px on mobile.
- Keep its current style, link and hover state. The tap area must be at least 44px high.
- It must not overlap the logo, the hero phone or the wireframe screens at any width.
- If the logo and title only appear after the intro animation, the back button appears with them.

## Part 3: Top bar

Remove the bar at the top of the Hungrish page that lists the sections (Overview, Problem and so on). Delete its code, styles and scroll listeners if only this page uses them. If other pages share it, only stop using it here. Before removing it, note its background, border, text colours, active colour, fonts, sizes and weights.

Then use the bar from my other case studies:
- Look at Kuldhara and Vasna in this repo. Find the bar that appears when you scroll down and has the blinking blue dot showing I'm available for work. If both have it, use the Kuldhara one. Read its code and look at it running before you build.
- Keep from that bar: layout, shape, spacing, position, contents, links, the way it appears on scroll, and the blinking blue dot with its text.
- Change to match the Hungrish bar you are removing: background, border, text colours, active and hover colours, and fonts. The dot stays blue and keeps blinking.
- If it shows the project name, change it to Hungrish. Remove any link to a section that does not exist on this page.
- Reuse the existing component and pass colours and fonts in as props or CSS variables. Do not copy and paste it. Kuldhara and Vasna must look exactly the same as before.
- Hidden during the hero and its intro. It appears after scrolling past the hero, with the same animation as the original.
- It must not cover the small screens at the top of the ring. Leave enough room above the ring for it.
- With reduced motion on, it shows and hides without sliding, and the dot stays solid.
- Keyboard users can reach every link, and a hidden bar cannot be focused.

## Check, fix, check again

1. Screenshot at 1440, 1024, 768, 390 and 360 wide: the hero after the intro, just after the hero, the ring, and the bottom of the page.
2. Mouse over the middle of the ring, real wheel events: one notch down moves one screen and the page does not move. One notch up goes back one.
3. Mouse in a corner or at the side, outside the oval: the page scrolls and the ring does not turn.
4. Scroll fast from the section above with the mouse in the centre of the window: the page must not suddenly stop at the ring in the middle of that scroll.
5. Go through all 27 screens in the order above. Scroll once more on the last screen: the page moves on. Scroll up on the first screen: the page moves back.
6. At 390 wide with touch: a sideways swipe turns the ring, an up or down swipe scrolls the page.
7. Confirm there is no empty space where the pinned scroll used to be, and that the other scroll animations still start in the right place.
8. Confirm the old section bar is gone at every width. Compare the new bar with the original: only the colours, fonts and project name should differ.
9. Open Kuldhara, Vasna and ShipTurtle and confirm nothing changed.
10. Stop the dev server and run `npm run build`. No errors or console warnings.

Commit when everything passes. Then show me the 1440 and 390 screenshots, tell me which case study the bar came from, and list anything you could not do.
