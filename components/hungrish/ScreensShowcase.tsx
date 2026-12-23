"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { getLenis } from "./SmoothScroll";
import styles from "./ScreensShowcase.module.css";

/*
  Screens ring: every app screen, in a normal 100svh section between "Five
  design decisions" and "Where I drew the line". The look and the move from
  one screen to the next are ported from the designer's tested reference,
  docs/reference/hungrish-screens-ring-reference.html. Only the trigger is
  different (docs/reference/hungrish-final-prompt.md): nothing is pinned and
  the page never freezes.

  Look
  - One big screen in the middle (sharp, full opacity, soft purple shadow).
    The rest sit small on a full ellipse around it, evenly spaced along the
    arc: nearest at the bottom left / right, up both sides, meeting at the
    back above the main screen. 7 a side on desktop, 5 below 700px. They
    shrink (38% -> 21% of the main height), fade (.78 -> .5) and blur
    (.8 -> 1.5px) towards the back. The ring always looks full (distances
    wrap round), but the screens themselves do not loop: 1 .. 27.
  - The ring sits below a reserved strip (--hg-shots-top) so the fixed
    "Available for work" bar never covers its back screens.

  Desktop (mouse / trackpad)
  - A wheel gesture that starts with the pointer inside the ring's oval
    turns the ring and the page stays still; anywhere else the page scrolls
    (through Lenis) as usual. One notch = one screen; the ring glides with
    the wheel, then settles on a whole screen.
  - The ring answers every time: a gesture that starts after a 200ms pause
    in wheeling, with the pointer inside the oval and at least 60% of the
    section in view where the page's glide will settle, turns it (a glide
    heading past the ring is a fast scroll passing through). Taking it stops the page's leftover Lenis
    glide and eases the section to the top of the window. (It used to refuse
    a gesture while the page was still gliding, or under 85% in view, so
    after scrolling back to it the ring often seemed dead.)
  - A gesture keeps the owner it started with, so a fast page scroll that
    slides the ring under the pointer keeps moving the page, and a ring
    gesture that reaches screen 1 or 27 stops there; the next gesture moves
    the page.
  - Scrolling is the only control: no dragging, clicking, arrows or autoplay.

  Touch
  - A sideways swipe on the ring turns it (it follows the finger, then
    settles); an up / down swipe scrolls the page (touch-action: pan-y).

  Without JS or with reduced motion: a row of all 27 screens that scrolls
  sideways, each with its caption. Only transform, opacity and filter change
  per frame (the main screen's shadow is a layer whose opacity changes).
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
  "This week",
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
const NOTCH_PX = 100; // one wheel notch (Chrome / Edge / Firefox in px mode) = one screen
const GESTURE_GAP_MS = 200; // a pause this long starts a new gesture
const MIN_IN_VIEW = 0.6; // of the section, before the ring may take a gesture
const SETTLE_IDLE_MS = 140;
const GLIDE_S = 0.5;
const SETTLE_S = 0.45;
const SWIPE = 0.6; // px of sideways swipe per screen, as a share of the main screen's width
const CLEAR = 8; // px kept between a settled ring screen and the main screen
// Phones and portrait tablets get the phone ring (5 a side, below the main
// screen): 7 a side on a tall, narrow ellipse made the side screens overlap.
const compact = (W: number, H: number) => W < 700 || W < H * 0.9;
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
  oval: { ax: number; up: number; down: number }; // the area that takes the wheel
};

/** Reference measure() inside the box below the reserved top strip, for a
    given main height h and centre shift dy: ellipse, and even spacing along
    the arc. */
function layout(W: number, H: number, top: number, h: number, dy: number, k = 1): Geo {
  const Hb = H - top;
  const mob = compact(W, H);
  const side = mob ? 5 : 7;
  const front = (mob ? 0.3 : 0.38) * h * k; // k < 1: ring screens shrunk so neighbours don't touch
  const back = (mob ? 0.17 : 0.21) * h * k;
  const cy = top + (mob ? 0.445 : 0.475) * Hb + dy;
  const Ry = cy - top - back / 2 - 14;
  const Rx = Math.min(W / 2 - (mob ? 0.12 : 0.17) * h * AR - (mob ? 22 : 10), 0.62 * Hb);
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
  const oval = {
    ax: Rx + (front * AR) / 2,
    up: Ry + back / 2,
    down: Math.max(Ry, floor - cy) + front / 2,
  };
  return { h, front, back, cx: W / 2, cy, Rx, Ry, floor, side, arc, oval };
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

/** How far the settled ring screens reach into the main screen (+ CLEAR px):
    from above (the back of the ring) and from the sides; and how far two
    neighbouring ring screens overlap (+ CLEAR / 2). */
function overlap(G: Geo) {
  const mw = G.h * AR;
  const m = { l: G.cx - mw / 2 - CLEAR, r: G.cx + mw / 2 + CLEAR, t: G.cy - G.h / 2 - CLEAR, b: G.cy + G.h / 2 + CLEAR };
  let top = 0;
  let side = 0;
  let ring = 0;
  let prev: ReturnType<typeof ringPose> | null = null;
  for (let u = 1; u <= G.side; u++) {
    const q = ringPose(G, u, 1); // symmetric: one side is enough
    const w = q.h * AR;
    const ox = Math.min(q.x + w / 2, m.r) - Math.max(q.x - w / 2, m.l);
    const oy = Math.min(q.y + q.h / 2, m.b) - Math.max(q.y - q.h / 2, m.t);
    if (ox > 0 && oy > 0) {
      if (q.y < m.t) top = Math.max(top, oy);
      else side = Math.max(side, ox);
    }
    // neighbouring ring screens keep CLEAR / 2 apart too (steep part of the oval)
    if (prev) {
      const pw = prev.h * AR;
      const nx = Math.min(q.x + w / 2, prev.x + pw / 2) - Math.max(q.x - w / 2, prev.x - pw / 2);
      const ny = Math.min(q.y + q.h / 2, prev.y + prev.h / 2) + CLEAR / 2 - Math.max(q.y - q.h / 2, prev.y - prev.h / 2);
      if (nx > 0 && ny > 0) ring = Math.max(ring, ny);
    }
    prev = q;
  }
  return { top, side, ring };
}

/** The reference's sizes (main screen 66% of the window height on desktop),
    then one change from it: every settled ring screen stays fully visible.
    Screens reaching in from above move the centre down; from the side, the
    main screen shrinks 3% a step; ring neighbours that touch shrink the ring
    screens (not the main one) 3% a step. */
function measure(W: number, H: number, top: number): Geo {
  const mob = compact(W, H);
  let h = Math.min(mob ? 0.54 * (H - top) : 0.66 * H, ((mob ? 0.5 : 0.42) * W) / AR, 780);
  let dy = 0;
  let k = 1;
  let G = layout(W, H, top, h, dy, k);
  for (let i = 0; i < 40; i++) {
    const o = overlap(G);
    if (!o.top && !o.side && !o.ring) break;
    if (o.side) h *= 0.97;
    else if (o.top) dy += Math.ceil(o.top);
    else k *= 0.97;
    G = layout(W, H, top, h, dy, k);
  }
  return G;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ScreensShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const glowRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useIsoLayoutEffect(() => {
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

        let G = measure(stage.clientWidth, stage.clientHeight, 0);
        const size = () => {
          const top = parseFloat(getComputedStyle(stage).getPropertyValue("--hg-shots-top")) || 0;
          G = measure(stage.clientWidth, stage.clientHeight, top);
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
            d = ((((d + N / 2) % N) + N) % N) - N / 2; // the ring always looks full
            const u = Math.abs(d);
            const sg = d < 0 ? -1 : 1;
            if (u >= G.side + 0.5) {
              // off the ring: invisible but still in the page, so screen
              // readers keep all 27 images in order
              if (shown[i]) {
                shown[i] = false;
                c.style.opacity = "0";
                c.style.filter = "none";
              }
              continue;
            }
            shown[i] = true;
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
            c.style.opacity = String(o);
            c.style.zIndex = String(100 - Math.round(u * 10));
            c.style.transform = `translate3d(${q.x - w / 2}px, ${q.y - q.h / 2}px, 0) scale(${s})`;
            // divided by s: the blur is applied before the scale
            c.style.filter = q.b > 0.05 ? `blur(${((q.b / s) * 0.8).toFixed(2)}px)` : "none";
            const g = glows[i];
            if (g) g.style.opacity = String(u < 0.5 ? 1 - u * 2 : 0);
          }
          section.dataset.screen = String(clamp(Math.round(p), 0, N - 1) + 1);
        };

        size();
        render(0);

        // ---- turning: target is where the ring is heading, last the last whole screen it settled on
        let target = 0;
        let last = 0;
        let settleTimer = 0;
        const glide = (to: number, duration: number) => {
          gsap.to(state, { p: to, duration, ease: "power3.out", overwrite: true, onUpdate: () => render(state.p) });
        };
        // finish the move in the direction of travel (reference snap)
        const settle = () => {
          const m = target - last;
          const k = clamp(Math.abs(m) < 0.12 ? last : m > 0 ? Math.ceil(target - 0.12) : Math.floor(target + 0.12), 0, N - 1);
          last = k;
          target = k;
          glide(k, SETTLE_S);
        };
        const turnBy = (screens: number) => {
          target = clamp(target + screens, 0, N - 1);
          glide(target, GLIDE_S);
          window.clearTimeout(settleTimer);
          settleTimer = window.setTimeout(settle, SETTLE_IDLE_MS);
        };

        // ---- wheel (desktop)
        const inOval = (clientX: number, clientY: number) => {
          const r = stage.getBoundingClientRect();
          const x = (clientX - r.left - G.cx) / G.oval.ax;
          const yy = clientY - r.top - G.cy;
          const y = yy / (yy < 0 ? G.oval.up : G.oval.down);
          return x * x + y * y <= 1;
        };
        // share of the section in view once the page's Lenis glide ends: a
        // glide that will carry the ring off screen is a scroll passing
        // through; one settling onto the ring is not
        const inViewWhenSettled = () => {
          const lenis = getLenis();
          const shift = lenis?.isScrolling ? lenis.targetScroll - window.scrollY : 0;
          const r = section.getBoundingClientRect();
          const t = r.top - shift;
          const seen = Math.min(t + r.height, window.innerHeight) - Math.max(t, 0);
          return seen / r.height;
        };
        let owner: "ring" | "page" = "page";
        let lastWheel = -Infinity;
        const onWheel = (e: WheelEvent) => {
          const now = performance.now();
          const fresh = now - lastWheel > GESTURE_GAP_MS;
          lastWheel = now;
          const px = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
          if (fresh) {
            const dir = Math.sign(px);
            const lenis = getLenis();
            owner =
              dir !== 0 &&
              Math.abs(e.deltaY) >= Math.abs(e.deltaX) &&
              !e.ctrlKey && // pinch zoom
              !(dir > 0 && target >= N - 1) &&
              !(dir < 0 && target <= 0) &&
              inViewWhenSettled() >= MIN_IN_VIEW &&
              inOval(e.clientX, e.clientY)
                ? "ring"
                : "page";
            if (owner === "ring") {
              // stop the page's leftover glide, then bring the whole ring into view
              lenis?.reset();
              const top = section.getBoundingClientRect().top;
              if (Math.abs(top) > 2) {
                if (lenis) lenis.scrollTo(window.scrollY + top, { duration: 0.5 });
                else window.scrollTo({ top: window.scrollY + top, behavior: "smooth" });
              }
            }
          }
          if (owner !== "ring") return; // Lenis scrolls the page
          e.preventDefault();
          e.stopPropagation(); // keep it from Lenis (it listens on window)
          turnBy(clamp(px / NOTCH_PX, -1, 1));
        };
        section.addEventListener("wheel", onWheel, { passive: false });

        // ---- sideways swipe (touch / pen)
        let swipe: { id: number; x: number; y: number; p: number; way: "x" | "y" | null } | null = null;
        const onDown = (e: PointerEvent) => {
          if (e.pointerType === "mouse") return;
          swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, p: target, way: null };
        };
        const onMove = (e: PointerEvent) => {
          if (!swipe || e.pointerId !== swipe.id) return;
          const dx = e.clientX - swipe.x;
          const dy = e.clientY - swipe.y;
          if (!swipe.way) {
            if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              swipe.way = "x";
              stage.setPointerCapture(e.pointerId);
              window.clearTimeout(settleTimer);
            } else if (Math.abs(dy) > 8) swipe.way = "y";
          }
          if (swipe.way !== "x") return;
          target = clamp(swipe.p - dx / (G.h * AR * SWIPE), 0, N - 1);
          gsap.killTweensOf(state);
          state.p = target;
          render(target);
        };
        const onUp = (e: PointerEvent) => {
          if (!swipe || e.pointerId !== swipe.id) return;
          const was = swipe.way;
          swipe = null;
          if (was === "x") settle();
        };
        stage.addEventListener("pointerdown", onDown);
        stage.addEventListener("pointermove", onMove);
        stage.addEventListener("pointerup", onUp);
        stage.addEventListener("pointercancel", onUp);

        const ro = new ResizeObserver(() => {
          size();
          render(state.p);
        });
        ro.observe(stage);

        return () => {
          window.clearTimeout(settleTimer);
          gsap.killTweensOf(state);
          ro.disconnect();
          section.removeEventListener("wheel", onWheel);
          stage.removeEventListener("pointerdown", onDown);
          stage.removeEventListener("pointermove", onMove);
          stage.removeEventListener("pointerup", onUp);
          stage.removeEventListener("pointercancel", onUp);
          delete section.dataset.mode;
          delete section.dataset.screen;
          stage.style.removeProperty("--ring-radius");
          cards.forEach((c) => {
            for (const p of ["transform", "opacity", "z-index", "filter", "width", "height"]) c.style.removeProperty(p);
          });
          glows.forEach((g) => g?.style.removeProperty("opacity"));
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="screens" ref={sectionRef} className={styles.section} aria-label="Hungrish app screens" data-nav-offset="0">
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.halo} aria-hidden="true" />
        <ul className={styles.track}>
          {SCREENS.map((caption, i) => (
            <li
              key={caption}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={styles.card}
            >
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
                draggable={false}
                className={styles.img}
              />
              <p className={styles.rowCaption}>{caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
