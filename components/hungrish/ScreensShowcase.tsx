"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToY } from "./SmoothScroll";
import styles from "./ScreensShowcase.module.css";

/*
  Screens showcase: a pinned, scroll-driven ring of the real app screens
  (after the reference video docs/reference/screens-ring-reference.mp4,
  but with the active screen centred and big).

  - One ScrollTrigger (pin, scrub 0.6) drives a progress
    value p from 0 to n - 1. Every card is placed from its signed distance to
    the active slot, d = index - p, through place(): the same function both
    ways, so the ring never jumps. Only transform and opacity change.
  - Ring geometry: each step out the card is 0.76x smaller, tucked behind
    the one in front with a sliver showing, rising slightly and tilting
    along the arc (the reference's ring turned so the active card sits at
    the bottom centre). Seen screens fan out to the left, upcoming ones to
    the right. Desktop shows 4 on each side, phones 1.
  - Once scrolling rests inside the pin it settles on the nearest screen
    (420ms, power2.inOut, through Lenis).
  - Below the cards: "03 / 15" and the caption, also read out (aria-live).
  - Keyboard: the stage is focusable; left / right arrows (also while the
    stage is pinned) move one screen. Clicking a visible neighbour goes to it.
  - Without JS or with reduced motion there is no pin: the same list shows
    as a horizontally scrollable row with a caption under each screen.

  The You screen is left out: it shows a gmail-style address that may be
  real (see docs/hungrish-build-log.md).
*/

const SCREENS = [
  { slug: "splash", caption: "Splash" },
  { slug: "welcome", caption: "Welcome" },
  { slug: "pick-your-buddy", caption: "Pick your buddy" },
  { slug: "pick-your-apps", caption: "Pick your apps" },
  { slug: "pop-up", caption: "The pop-up" },
  { slug: "thinking", caption: "Thinking" },
  { slug: "the-guess", caption: "The guess" },
  { slug: "choose", caption: "Choose" },
  { slug: "the-pause", caption: "The pause" },
  { slug: "check-in", caption: "Check-in" },
  { slug: "your-week", caption: "Your week" },
  { slug: "home", caption: "Home" },
  { slug: "toolkit", caption: "Toolkit" },
  { slug: "reset-with-water", caption: "Reset with water" },
  { slug: "put-it-into-words", caption: "Put it into words" },
];

const N = SCREENS.length;
const pad = (i: number) => String(i).padStart(2, "0");

/** Ring shape per layout. peek = the sliver of each tucked card, as a share of its own width. */
const RING = {
  wide: { visible: 4, peek: 0.3, rise: 0.05, tilt: 6 },
  narrow: { visible: 1, peek: 0.2, rise: 0.04, tilt: 4 },
};
const STEP = 0.76; // scale per step out: 1, .76, .58, .44, .33
const MIN_SCALE = 0.34;
const FADE = 0.6; // steps over which a card fades beyond the visible ones
const SCROLL_PER_SCREEN = 0.7; // of the viewport height
const SNAP_IDLE = 110; // ms without scrolling before the ring settles on a screen
const SNAP_MS = 420;
const power2InOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ScreensShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        wide: "(min-width: 700px) and (prefers-reduced-motion: no-preference)",
        narrow: "(max-width: 699.98px) and (prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const ring = ctx.conditions?.wide ? RING.wide : RING.narrow;
        const k = Math.log(1 / STEP);
        const spread = 0.5 + ring.peek / k; // x of a card = spread * (1 - STEP^s) card widths
        const cards = cardRefs.current.filter((c): c is HTMLLIElement => !!c);
        const set = cards.map((el) => ({
          el,
          x: gsap.quickSetter(el, "xPercent"),
          y: gsap.quickSetter(el, "yPercent"),
          // the "scale" alias does nothing in a quickSetter: set both axes
          sx: gsap.quickSetter(el, "scaleX"),
          sy: gsap.quickSetter(el, "scaleY"),
          r: gsap.quickSetter(el, "rotation", "deg"),
          o: gsap.quickSetter(el, "opacity"),
          shown: true,
        }));

        const place = (p: number) => {
          set.forEach((c, i) => {
            const d = i - p;
            const s = Math.abs(d);
            const dir = Math.sign(d);
            const fall = 1 - Math.pow(STEP, s); // 0 at the active slot, -> 1 far out
            const opacity = s <= ring.visible ? 1 : Math.max(0, 1 - (s - ring.visible) / FADE);
            c.x(-50 + dir * 100 * spread * fall);
            c.y(-50 - 100 * ring.rise * fall);
            const sc = Math.max(MIN_SCALE, Math.pow(STEP, s));
            c.sx(sc);
            c.sy(sc);
            c.r(-dir * ring.tilt * fall);
            c.o(opacity);
            c.el.style.zIndex = String(1000 - Math.round(s * 100));
            const shown = opacity > 0;
            if (shown !== c.shown) {
              c.shown = shown;
              c.el.style.visibility = shown ? "visible" : "hidden";
              c.el.style.willChange = shown ? "transform, opacity" : "auto";
            }
          });
          const a = Math.min(N - 1, Math.max(0, Math.round(p)));
          if (a !== activeRef.current) {
            activeRef.current = a;
            setActive(a);
          }
        };

        section.dataset.mode = "ring";
        place(0);

        const proxy = { p: 0 };
        const tween = gsap.to(proxy, {
          p: N - 1,
          ease: "none",
          onUpdate: () => place(proxy.p),
          scrollTrigger: {
            trigger: section,
            pin: stage,
            start: "top top",
            end: () => `+=${(N - 1) * window.innerHeight * SCROLL_PER_SCREEN}`,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        const st = tween.scrollTrigger ?? null;
        stRef.current = st;

        // Snap to the nearest screen once scrolling rests. Not ScrollTrigger's
        // own snap: it projects the scroll velocity (a fling or a jump lands
        // screens away) and its scroll tween fights Lenis. This goes through
        // Lenis (scrollToY), so the two never pull against each other.
        let idle = 0;
        let snapping = false;
        const settle = () => {
          if (!st || snapping) return;
          const y = window.scrollY;
          if (y <= st.start + 1 || y >= st.end - 1) return;
          const per = (st.end - st.start) / (N - 1);
          const target = st.start + Math.round((y - st.start) / per) * per;
          if (Math.abs(target - y) < 2) return;
          snapping = true;
          scrollToY(target, false, { duration: SNAP_MS / 1000, easing: power2InOut });
          window.setTimeout(() => (snapping = false), SNAP_MS + 60);
        };
        const onScroll = () => {
          window.clearTimeout(idle);
          idle = window.setTimeout(settle, SNAP_IDLE);
        };
        window.addEventListener("scroll", onScroll, { passive: true });

        // fonts above can shift the start; measure again once they are in
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          window.clearTimeout(idle);
          window.removeEventListener("scroll", onScroll);
          stRef.current = null;
          delete section.dataset.mode;
          // quickSetter values are not reverted by the context: clear them
          // so the static row (reduced motion) starts from clean styles
          gsap.set(cards, { clearProps: "transform,opacity,zIndex,visibility,willChange" });
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  /** Scroll so screen i is the active one (no-op without the ring). */
  const go = useCallback((i: number) => {
    const st = stRef.current;
    if (!st) return;
    const target = Math.min(N - 1, Math.max(0, i));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollToY(st.start + ((st.end - st.start) * target) / (N - 1), reduced);
  }, []);

  // Left / right arrows move one screen while the stage is pinned, even
  // without focus on it (unless focus is in a field or another widget).
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const st = stRef.current;
      if (!st?.isActive || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
      const t = e.target as HTMLElement | null;
      if (t && t !== document.body && !stageRef.current?.contains(t)) return;
      e.preventDefault();
      go(activeRef.current + (e.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Focused stage, ring: arrows (all four) step through the screens.
  // Static row (reduced motion / no ring): left / right scroll the row by one screen.
  const onStageKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!stRef.current) {
      const row = e.currentTarget.querySelector("ul");
      const card = row?.querySelector("li");
      const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!row || !card || !dir) return;
      e.preventDefault();
      row.scrollBy({ left: dir * card.getBoundingClientRect().width, behavior: "auto" });
      return;
    }
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    e.stopPropagation();
    go(activeRef.current + next);
  };

  return (
    <section id="screens" ref={sectionRef} className={styles.section} aria-label="Hungrish app screens" data-nav-offset="0">
      <div
        ref={stageRef}
        className={styles.stage}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="App screens. Use the left and right arrow keys to move between them."
        onKeyDown={onStageKey}
      >
        <ul className={styles.track}>
          {SCREENS.map((sc, i) => (
            <li
              key={sc.slug}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={styles.card}
              aria-current={i === active ? "true" : undefined}
            >
              <button type="button" tabIndex={-1} className={styles.cardBtn} onClick={() => go(i)} aria-label={`Show ${sc.caption}`}>
                <Image
                  src={`/images/hungrish/screens/${sc.slug}.webp`}
                  alt={`${sc.caption} screen of the Hungrish app`}
                  width={690}
                  height={1500}
                  priority={i < 3}
                  sizes="(max-width: 699px) 64vw, 360px"
                  className={styles.img}
                />
              </button>
              <p className={styles.rowCaption}>{sc.caption}</p>
            </li>
          ))}
        </ul>
        <p className={styles.counter} aria-live="polite">
          <span className={styles.count}>
            {pad(active + 1)} / {pad(N)}
          </span>
          <span className={styles.caption}>{SCREENS[active].caption}</span>
        </p>
      </div>
    </section>
  );
}
