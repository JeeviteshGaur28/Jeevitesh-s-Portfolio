"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, scrollToY } from "./SmoothScroll";
import styles from "./ScreensShowcase.module.css";

/*
  Screens ring: every app screen, pinned between "Five design decisions" and
  "Where I drew the line". Ported from the designer's tested reference,
  docs/reference/hungrish-screens-ring-reference.html (its numbers win).

  - One big screen in the middle (sharp, full opacity, soft purple shadow).
    The rest sit small on a full ellipse around it, evenly spaced along the
    arc: nearest at the bottom left / right, up both sides, meeting at the
    back above the main screen. 7 a side on desktop, 5 below 700px. They
    shrink (38% -> 21% of the main height), fade (.78 -> .5) and blur
    (.8 -> 1.5px) towards the back.
  - Closed loop: distances wrap round, so the ring is full on the first and
    last screen too.
  - One ScrollTrigger (pin + scrub .6) turns progress p from 0 to n - 1 over
    35vh of scroll per screen; render(p) places every card from its signed
    distance to p, so forwards and backwards are the same move.
  - Snap goes through the page's Lenis (SmoothScroll.tsx), not ScrollTrigger's
    snap (the two fight: a notch bounced back, a fling jumped to the end).
    110ms after scrolling rests it finishes the move in the direction of
    travel.
  - Only transform, opacity and filter change per frame (the main screen's
    shadow is a layer whose opacity changes).
  - Without JS or with reduced motion: no pin, no blur, no Lenis; a row
    that scrolls sideways with a caption under each screen.
*/

const SCREENS = [
  "Splash",
  "Welcome",
  "You’re not alone",
  "Your name",
  "When cravings hit",
  "What comes before",
  "Pick your buddy",
  "Your plan",
  "Our promise",
  "Pick your apps",
  "Notifications",
  "All set",
  "Home, evening",
  "The pop-up",
  "The pop-up in a real app",
  "Thinking",
  "The guess",
  "Choose",
  "The pause",
  "Check-in",
  "Your week",
  "You",
  "Toolkit",
  "Reset with water",
  "Put it into words",
  "Home, illustrated",
  "Home",
];

const N = SCREENS.length;
const src = (i: number) => `/images/hungrish/screens/${String(i + 1).padStart(2, "0")}.webp`;

const AR = 402 / 874; // the app's screen frame
const SCROLL_PER_SCREEN = 0.35; // of the viewport height
const SNAP_IDLE = 110; // ms without scrolling before the ring settles
const SNAP_S = 0.45;
const CLEAR = 8; // px kept between a settled ring screen and the main screen
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

type Geo = {
  h: number; // main screen height
  front: number; // nearest ring screen height
  back: number; // farthest
  cx: number;
  cy: number;
  Rx: number;
  Ry: number;
  floor: number; // lowest centre a ring screen may have
  side: number;
  arc: (u: number) => number; // ring slot (1 .. side + .5) -> angle (0 front, PI back)
};

/** Reference measure() for a given main height h and centre shift dy:
    ellipse, and even spacing along the arc. */
function layout(W: number, H: number, h: number, dy: number): Geo {
  const mob = W < 700;
  const side = mob ? 5 : 7;
  const front = (mob ? 0.3 : 0.38) * h;
  const back = (mob ? 0.17 : 0.21) * h;
  const cy = (mob ? 0.445 : 0.475) * H + dy;
  const Ry = cy - back / 2 - 14;
  const Rx = Math.min(W / 2 - (mob ? 0.12 : 0.17) * h * AR - (mob ? 22 : 10), 0.62 * H);
  const floor = H - front / 2 - (mob ? 64 : 10);

  // arc length along the half ellipse, sampled
  const M = 400;
  const pts = [0];
  for (let k = 1; k <= M; k++) {
    const a = ((k - 0.5) / M) * Math.PI;
    pts.push(pts[k - 1] + (Math.hypot(Rx * Math.cos(a), Ry * Math.sin(a)) * Math.PI) / M);
  }
  // the first ring slot clears the main screen: beside it on desktop, below it on phones
  const need = (h * AR) / 2 + (front * AR) / 2 + Math.max(10, 0.02 * W);
  const a1 = mob ? Math.acos(clamp((h / 2 + front / 2 + 10) / Ry, 0, 0.95)) : Math.asin(clamp(need / Rx, 0, 0.98));
  const L = pts[M];
  const s1 = pts[Math.round((a1 / Math.PI) * M)];
  const arc = (u: number) => {
    const s = lerp(s1, L, (u - 1) / (side + 0.5 - 1));
    let lo = 0;
    let hi = M;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (pts[m] < s) lo = m;
      else hi = m;
    }
    return ((lo + (s - pts[lo]) / (pts[hi] - pts[lo] || 1)) / M) * Math.PI;
  };
  return { h, front, back, cx: W / 2, cy, Rx, Ry, floor, side, arc };
}

/** How far the settled ring screens reach into the main screen (+ CLEAR px):
    from above (the back of the ring) and from the sides. */
function overlap(G: Geo) {
  const mw = G.h * AR;
  const m = { l: G.cx - mw / 2 - CLEAR, r: G.cx + mw / 2 + CLEAR, t: G.cy - G.h / 2 - CLEAR, b: G.cy + G.h / 2 + CLEAR };
  let top = 0;
  let side = 0;
  for (let u = 1; u <= G.side; u++) {
    const q = ringPose(G, u, 1); // symmetric: one side is enough
    const w = q.h * AR;
    const ox = Math.min(q.x + w / 2, m.r) - Math.max(q.x - w / 2, m.l);
    const oy = Math.min(q.y + q.h / 2, m.b) - Math.max(q.y - q.h / 2, m.t);
    if (ox > 0 && oy > 0) {
      if (q.y < m.t) top = Math.max(top, oy);
      else side = Math.max(side, ox);
    }
  }
  return { top, side };
}

/** The reference's sizes, then one change from it: every settled ring screen
    stays fully visible. In the reference the two back screens tuck ~14px
    under the main screen's top (desktop) and, on portrait tablets, side
    screens slip behind it. Screens reaching in from above move the centre
    down (desktop: 23px); from the side, the main screen shrinks 3% a step. */
function measure(W: number, H: number): Geo {
  const mob = W < 700;
  let h = Math.min(mob ? 0.54 * H : 0.66 * H, ((mob ? 0.5 : 0.42) * W) / AR, 780);
  let dy = 0;
  let G = layout(W, H, h, dy);
  for (let i = 0; i < 12; i++) {
    const o = overlap(G);
    if (!o.top && !o.side) break;
    if (o.side) h *= 0.97;
    else dy += Math.ceil(o.top);
    G = layout(W, H, h, dy);
  }
  return G;
}

function ringPose(G: Geo, u: number, sg: number) {
  const a = G.arc(u);
  const depth = (1 - Math.cos(a)) / 2; // 0 front, 1 back
  return {
    x: G.cx + sg * G.Rx * Math.sin(a),
    y: Math.min(G.cy + G.Ry * Math.cos(a), G.floor),
    h: lerp(G.front, G.back, depth),
    o: lerp(0.78, 0.5, depth),
    b: lerp(0.8, 1.5, depth),
  };
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ScreensShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const glowRefs = useRef<(HTMLSpanElement | null)[]>([]);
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
      "(prefers-reduced-motion: no-preference)",
      () => {
        const cards = cardRefs.current.filter((c): c is HTMLLIElement => !!c);
        const glows = glowRefs.current;
        const shown = cards.map(() => true);
        section.dataset.mode = "ring";

        let G = measure(stage.clientWidth, stage.clientHeight);
        const size = () => {
          G = measure(stage.clientWidth, stage.clientHeight);
          stage.style.setProperty("--ring-radius", `${G.h * 0.055}px`);
          cards.forEach((c) => {
            c.style.width = `${G.h * AR}px`;
            c.style.height = `${G.h}px`;
          });
        };

        const state = { p: 0 };
        const render = (p: number) => {
          for (let i = 0; i < N; i++) {
            const c = cards[i];
            let d = i - p;
            d = ((((d + N / 2) % N) + N) % N) - N / 2; // closed loop: the ring is always full
            const u = Math.abs(d);
            const sg = d < 0 ? -1 : 1;
            if (u >= G.side + 0.5) {
              if (shown[i]) {
                shown[i] = false;
                c.style.visibility = "hidden";
              }
              continue;
            }
            let q;
            if (u >= 1) q = ringPose(G, u, sg);
            else {
              const r = ringPose(G, 1, sg);
              const t = smooth(u);
              const k = Math.pow(u, 1.7);
              q = {
                x: lerp(G.cx, r.x, t),
                y: lerp(G.cy, r.y, k),
                h: lerp(G.h, r.h, k),
                o: lerp(1, r.o, clamp((t - 0.25) / 0.75, 0, 1)),
                b: r.b * clamp((t - 0.35) / 0.65, 0, 1),
              };
            }
            const o = q.o * clamp((G.side + 0.5 - u) / 0.5, 0, 1);
            const s = q.h / G.h;
            const w = G.h * AR * s;
            if (!shown[i]) {
              shown[i] = true;
              c.style.visibility = "visible";
            }
            c.style.opacity = String(o);
            c.style.zIndex = String(100 - Math.round(u * 10));
            c.style.transform = `translate3d(${q.x - w / 2}px, ${q.y - q.h / 2}px, 0) scale(${s})`;
            // divided by s: the blur is applied before the scale
            c.style.filter = q.b > 0.05 ? `blur(${((q.b / s) * 0.8).toFixed(2)}px)` : "none";
            const g = glows[i];
            if (g) g.style.opacity = String(u < 0.5 ? 1 - u * 2 : 0);
          }
          const a = clamp(Math.round(p), 0, N - 1);
          if (a !== activeRef.current) {
            activeRef.current = a;
            setActive(a);
          }
        };

        size();
        render(0);

        const tween = gsap.to(state, {
          p: N - 1,
          ease: "none",
          onUpdate: () => render(state.p),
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

        const onRefresh = () => {
          size();
          render(state.p);
        };
        ScrollTrigger.addEventListener("refresh", onRefresh);

        // Snap through Lenis once scrolling rests, finishing the move in the
        // direction of travel (reference): a notch forward lands one screen
        // on, a notch back one screen back, a fling stops on a whole screen.
        let last = 0;
        let idle = 0;
        const settle = () => {
          if (!st) return;
          const lenis = getLenis();
          const y = lenis ? lenis.scroll : window.scrollY;
          if (y <= st.start || y >= st.end) return;
          const f = ((y - st.start) / (st.end - st.start)) * (N - 1);
          const m = f - last;
          if (Math.abs(f - Math.round(f)) < 0.01) {
            last = Math.round(f);
            return;
          }
          const k = clamp(Math.abs(m) < 0.12 ? last : m > 0 ? Math.ceil(f - 0.12) : Math.floor(f + 0.12), 0, N - 1);
          last = k;
          scrollToY(st.start + ((st.end - st.start) * k) / (N - 1), false, { duration: SNAP_S, easing: easeOutCubic });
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
          ScrollTrigger.removeEventListener("refresh", onRefresh);
          stRef.current = null;
          delete section.dataset.mode;
          stage.style.removeProperty("--ring-radius");
          cards.forEach((c) => {
            for (const p of ["transform", "opacity", "z-index", "visibility", "filter", "width", "height"]) c.style.removeProperty(p);
          });
          glows.forEach((g) => g?.style.removeProperty("opacity"));
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  /** Scroll so screen i is the main one (no-op without the ring). */
  const go = useCallback((i: number, duration = 0.9) => {
    const st = stRef.current;
    if (!st) return;
    const target = clamp(i, 0, N - 1);
    scrollToY(st.start + ((st.end - st.start) * target) / (N - 1), false, { duration });
  }, []);

  // Left / right arrows move one screen while the ring is pinned, unless
  // focus is in a field or another widget. Nothing is trapped: Tab and the
  // up / down keys keep working as usual.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const st = stRef.current;
      if (!st?.isActive || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
      const t = e.target as HTMLElement | null;
      if (t && t !== document.body && !stageRef.current?.contains(t)) return;
      e.preventDefault();
      go(activeRef.current + (e.key === "ArrowRight" ? 1 : -1), 0.6);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Static row (reduced motion): left / right scroll the row by one screen.
  // In the ring the window listener above handles the arrows.
  const onStageKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir || stRef.current) return;
    const row = e.currentTarget.querySelector("ul");
    const card = row?.querySelector("li");
    if (!row || !card) return;
    e.preventDefault();
    row.scrollBy({ left: dir * card.getBoundingClientRect().width, behavior: "auto" });
  };

  return (
    <section id="screens" ref={sectionRef} className={styles.section} aria-label="All Hungrish app screens" data-nav-offset="0">
      <div
        ref={stageRef}
        className={styles.stage}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="App screens. Use the left and right arrow keys to move between them."
        onKeyDown={onStageKey}
      >
        <div className={styles.halo} aria-hidden="true" />
        <ul className={styles.track}>
          {SCREENS.map((caption, i) => (
            <li
              key={caption}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={styles.card}
              aria-current={i === active ? "true" : undefined}
            >
              <button type="button" tabIndex={-1} className={styles.cardBtn} onClick={() => go(i)} aria-label={`Show ${caption}`}>
                <span
                  ref={(el) => {
                    glowRefs.current[i] = el;
                  }}
                  className={styles.glow}
                  aria-hidden="true"
                />
                <Image
                  src={src(i)}
                  alt={`${caption} screen of the Hungrish app`}
                  width={690}
                  height={1500}
                  sizes="(max-width: 699px) 50vw, 360px"
                  className={styles.img}
                />
              </button>
              <p className={styles.rowCaption}>{caption}</p>
            </li>
          ))}
        </ul>
        <p className={styles.counter} aria-live="polite">
          <span className={styles.count}>
            {active + 1} / {N}
          </span>
          <span className={styles.caption}>{SCREENS[active]}</span>
        </p>
      </div>
    </section>
  );
}
