"use client";

import { useLayoutEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { usePageTransition } from "@/components/PageTransition";
import styles from "./HeroIntro.module.css";

// Hungrish hero (Figma 3083:4319) and its opening.
// A phone plays the approved app intro on a white page (port of
// docs/reference/hungrish-hero-intro-prototype.html, same timings), then
// shrinks onto the screen of the phone held in the hero photo while the hero
// dissolves in around it; the photo fades in last, so the hands close over
// the very screen that played the intro. The settled hero is plain CSS; the
// intro removes every inline style when it ends, so skip, reduced motion,
// no JS and repeat visits all land on the identical final state.

/** Page background, as a literal for the page transition (= --hg-bg). */
const PAGE_BG = "#FFFFFF";

/** The phone screen inside the hero photo, as fractions of the photo box
 *  (measured on the purple screen pixels of the 1486 x 1174 export). */
const SCREEN = { x: 0.3863, y: 0.0153, w: 0.2873 };
/** Its corner radius relative to its width (measured, ~62 / 427 px). */
const SCREEN_RADIUS = 0.145;

const LETTERS = ["h", "u", "n", "g", "r", "\u0131", "s", "h"]; // dotless ı: the buddy is its dot
const I_INDEX = 5;

const SEEN_KEY = "hg-intro-seen";

// Runs while the HTML is parsed, before the first paint (hard loads only):
// decides whether the intro plays and, if so, hides the hero so the first
// frame is the white page. Without JS it never runs and the hero shows.
// Client-side navigations decide in the layout effect instead.
const PRE_PAINT = `(function(){try{var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!new URLSearchParams(location.search).has('intro')&&sessionStorage.getItem('${SEEN_KEY}'))return;d.classList.add('hg-intro');d.style.overflow='hidden';d.dataset.hgPre='1'}catch(e){}})()`;

// timing (ms) and easing, as in the prototype
const SOFT = "cubic-bezier(.22,1,.36,1)";
const CALM = "cubic-bezier(.65,0,.35,1)";
const MORPH = "cubic-bezier(.76,0,.24,1)";
const UP = "cubic-bezier(.2,.6,.4,1)";
const DOWN = "cubic-bezier(.5,0,.75,.4)";
const MORPH_MS = 1150;
/** After a client-side navigation the transition panel still covers the
 *  page for its 650ms slide; hold the phone's first frame until it's gone. */
const AFTER_TRANSITION_MS = 600;
/** Clicks and scrolls only skip after this (Esc skips at once). */
const SKIP_GRACE_MS = 1000;

type El = HTMLElement;
type Els = {
  card: El; art: El; pshadow: El; device: El; fall: El; shadow: El; reveal: El; slot: El; glow: El;
  char: El; disc: El; face: El; idot: El; tag: El; cardBg: El; photo: El; word: El;
  spans: El[]; nav: El[]; copy: El[]; chips: El[];
};

/** Sit the tiny buddy on the ı, from the real glyph's ascent. */
function placeIdot(word: El, i: El, base: El, dot: El) {
  const cs = getComputedStyle(word);
  const fs = parseFloat(cs.fontSize);
  const W = word.getBoundingClientRect();
  const k = W.width / (word.offsetWidth || 1) || 1;
  const I = i.getBoundingClientRect();
  let ascent = fs * 0.52;
  const ctx = document.createElement("canvas").getContext("2d");
  if (ctx) {
    ctx.font = `700 ${fs}px ${cs.fontFamily}`;
    ascent = ctx.measureText("\u0131").actualBoundingBoxAscent || ascent;
  }
  const baseY = (base.getBoundingClientRect().top - W.top) / k;
  const size = fs * 0.38, gap = fs * 0.07;
  dot.style.left = `${(I.left - W.left) / k + I.width / k / 2 - size / 2}px`;
  dot.style.top = `${baseY - ascent - gap - size}px`;
}

/** Plays the intro. Returns a function that jumps to the final state. */
function playIntro(el: Els, startDelay: number, onFonts: () => void) {
  const html = document.documentElement;
  const anims: Animation[] = [];
  let done = false;
  const go = (node: El, k: Keyframe[], o: KeyframeAnimationOptions) => {
    const a = node.animate(k, { fill: "forwards", ...o });
    anims.push(a);
    return a;
  };
  const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
  const settled = (a: Animation) => a.finished.then(() => undefined, () => undefined);

  // ---- geometry: the phone centred in the card, in .art's coordinates ----
  const { card, art, device, pshadow } = el;
  const C = card.getBoundingClientRect(), A = art.getBoundingClientRect();
  const s = Math.min(1, (C.height - 120) / 874, (C.width * 0.84) / 402);
  art.style.setProperty("--s", String(s));
  const pw = 402 * s, ph = 874 * s;
  const L = C.left + (C.width - pw) / 2 - A.left;
  const T = C.top + (C.height - ph) / 2 - A.top;
  for (const n of [device, pshadow]) Object.assign(n.style, { left: `${L}px`, top: `${T}px`, width: `${pw}px`, height: `${ph}px` });
  const cx = pw / 2, cy = ph * 0.46; // shared centre: dot, circle, lockup

  // where it lands: the screen of the phone in the photo
  const sc = (SCREEN.w * A.width) / pw;
  const landing = `translate(${SCREEN.x * A.width - L}px, ${SCREEN.y * A.height - T}px) scale(${sc})`;

  window.scrollTo(0, 0);

  // ---- end state: drop every inline style and animation, CSS takes over ----
  const finish = () => {
    if (done) return;
    done = true;
    html.classList.remove("hg-intro");
    html.style.overflow = ""; // scroll unlocks
    el.reveal.style.visibility = "";
    el.reveal.style.clipPath = "";
    for (const a of anims) a.cancel();
    removeEventListener("keydown", onKey);
    removeEventListener("pointerdown", onAny);
    removeEventListener("wheel", onAny);
    removeEventListener("touchmove", onAny);
    removeEventListener("resize", onResize);
    window.clearTimeout(graceTimer);
  };

  // ---- skip: Esc at once; a click, scroll or key after a second ----
  let armed = false;
  const graceTimer = window.setTimeout(() => (armed = true), startDelay + SKIP_GRACE_MS);
  const onAny = () => armed && finish();
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" || (armed && e.key !== "Tab" && e.key !== "Shift")) finish();
  };
  // A real resize mid-intro lands on the final state. Height-only changes
  // (mobile address bar showing/hiding) are ignored.
  const startW = window.innerWidth;
  const onResize = () => { if (window.innerWidth !== startW) finish(); };
  addEventListener("keydown", onKey);
  addEventListener("pointerdown", onAny);
  addEventListener("wheel", onAny, { passive: true });
  addEventListener("touchmove", onAny, { passive: true });
  addEventListener("resize", onResize);

  // ---- timeline ----
  (async () => {
    await Promise.race([document.fonts.ready, wait(1500)]);
    onFonts(); // re-measure the ı dot with the real font
    if (startDelay) await wait(startDelay);
    if (done) return;

    // 1. purple dot falls and bounces (0-1500)
    const Hh = cy + 30 * s;
    const f = go(el.fall, [
      { opacity: 1, transform: `translateY(${-Hh}px) scale(.95,1.06)`, easing: DOWN },
      { opacity: 1, transform: "translateY(0) scale(1.22,.82)", offset: 0.36, easing: UP },
      { opacity: 1, transform: `translateY(${-64 * s}px) scale(.97,1.03)`, offset: 0.6, easing: DOWN },
      { opacity: 1, transform: "translateY(0) scale(1.1,.92)", offset: 0.8, easing: UP },
      { opacity: 1, transform: `translateY(${-14 * s}px) scale(1)`, offset: 0.9, easing: DOWN },
      { opacity: 1, transform: "translateY(0) scale(1)" },
    ], { duration: 1500 });
    go(el.shadow, [
      { opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1.05)", offset: 0.36 },
      { opacity: 0.5, transform: "scale(.7)", offset: 0.6 }, { opacity: 1, transform: "scale(1)", offset: 0.8 },
      { opacity: 0.85, offset: 0.9 }, { opacity: 1, transform: "scale(1)" },
    ], { duration: 1500 });
    await settled(f);
    if (done) return;

    // 2. one slow breath in (1500-1860)
    go(el.shadow, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
    await settled(go(el.fall, [{ opacity: 1, transform: "scale(1)" }, { opacity: 1, transform: "scale(1.3)" }], { duration: 360, easing: CALM }));
    if (done) return;

    // 3. circle opens to the purple screen (1860-2760)
    const R = Math.hypot(cx, Math.max(cy, ph - cy)) + 20;
    el.reveal.style.visibility = "visible";
    const ra = go(el.reveal, [{ clipPath: `circle(${18 * s}px at ${cx}px ${cy}px)` }, { clipPath: `circle(${R}px at ${cx}px ${cy}px)` }], { duration: 900, easing: CALM });
    ra.finished.then(() => { if (!done) { el.reveal.style.clipPath = "none"; ra.cancel(); } }, () => undefined);
    go(el.fall, [{ opacity: 1 }, { opacity: 0 }], { duration: 120, delay: 60 });
    await wait(520);
    if (done) return;

    // 4. yellow dot grows into the character; "hungrish" rises (2380-3530)
    const D = device.getBoundingClientRect(), S = el.slot.getBoundingClientRect();
    const dx = D.left + cx - (S.left + S.width / 2);
    const dy = D.top + cy - (S.top + S.height / 2);
    const g0 = (26 * s) / (S.width * 0.56);
    const g = go(el.char, [
      { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(${g0 * 0.4})` },
      { opacity: 1, transform: `translate(${dx}px,${dy}px) scale(${g0})`, offset: 0.18 },
      { opacity: 1, transform: `translate(${dx * 0.3}px,${dy * 0.3}px) scale(.7)`, offset: 0.6 },
      { opacity: 1, transform: "translate(0,0) scale(1.04,.97)", offset: 0.85 },
      { opacity: 1, transform: "none" },
    ], { duration: 1150, easing: SOFT });
    go(el.disc, [{ opacity: 1 }, { opacity: 1, offset: 0.42 }, { opacity: 0, offset: 0.62 }, { opacity: 0 }], { duration: 1150 });
    go(el.face, [{ opacity: 0 }, { opacity: 0, offset: 0.42 }, { opacity: 1, offset: 0.62 }, { opacity: 1 }], { duration: 1150 });
    go(el.glow, [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { duration: 1200, delay: 500, easing: SOFT });
    el.spans.forEach((sp, n) => go(sp, [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 620 + n * 45, easing: SOFT }));
    await settled(g);
    if (done) return;

    // 5. tiny character settles on the ı; tagline; character breathes (3530-4650)
    go(el.idot, [{ opacity: 0, transform: "translateY(-10px) scale(.4)" }, { opacity: 1, transform: "translateY(0) scale(1.08,.94)", offset: 0.65 }, { opacity: 1, transform: "none" }], { duration: 620, delay: 120, easing: SOFT });
    go(el.tag, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 0.9, transform: "none" }], { duration: 700, delay: 520, easing: SOFT });
    anims.push(el.char.animate([{ transform: "none" }, { transform: "scale(1.025,.985)" }, { transform: "none" }], { duration: 3200, delay: 900, iterations: Infinity, easing: "ease-in-out" }));
    await wait(1120);
    if (done) return;

    // 6. the phone becomes the screen in the hero photo; the hero dissolves
    //    in around it (4650-5800)
    go(pshadow, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
    go(device, [
      { transform: "none", borderRadius: `${48 * s}px` },
      { transform: landing, borderRadius: `${SCREEN_RADIUS * pw}px` },
    ], { duration: MORPH_MS, easing: MORPH });
    const rise = (n: El, delay: number, duration = 800) =>
      go(n, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration, delay, easing: SOFT });
    go(el.cardBg, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
    el.nav.forEach((n, i) => rise(n, 250 + i * 60, 700));
    el.copy.forEach((n, i) => rise(n, 300 + i * 100));
    go(el.word, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 450, easing: "ease-out" });
    el.chips.forEach((n, i) => rise(n, 650 + i * 80, 700));
    // 7. the photo fades in over the landed screen: the hands close around it
    await settled(go(el.photo, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: MORPH_MS - 100, easing: "ease-out" }));
    if (done) return;

    // settled: unlock the page (~6250)
    finish();
  })();

  return finish;
}

const BuddyUse = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 480 480" aria-hidden="true"><use href="#hg-buddy" /></svg>
);

export function HeroIntro() {
  const { navigate } = usePageTransition();
  const { resolvedTheme } = useTheme();
  const goHome = () => navigate("/", PAGE_BG, resolvedTheme === "dark" ? "#18191B" : "#EFF0F1");

  const r = {
    card: useRef<HTMLDivElement>(null), cardBg: useRef<HTMLDivElement>(null), art: useRef<HTMLDivElement>(null),
    pshadow: useRef<HTMLDivElement>(null), device: useRef<HTMLDivElement>(null), fall: useRef<HTMLDivElement>(null),
    shadow: useRef<HTMLDivElement>(null), reveal: useRef<HTMLDivElement>(null), slot: useRef<HTMLDivElement>(null),
    glow: useRef<HTMLDivElement>(null), char: useRef<HTMLDivElement>(null), disc: useRef<HTMLDivElement>(null),
    face: useRef<HTMLDivElement>(null), mark: useRef<HTMLParagraphElement>(null), i: useRef<HTMLSpanElement>(null),
    base: useRef<HTMLElement>(null), idot: useRef<HTMLElement>(null), tag: useRef<HTMLParagraphElement>(null),
    photo: useRef<HTMLImageElement>(null), word: useRef<HTMLParagraphElement>(null),
    logo: useRef<HTMLSpanElement>(null), sections: useRef<HTMLUListElement>(null), byline: useRef<HTMLParagraphElement>(null),
    copy: useRef<HTMLDivElement>(null), floatChip: useRef<HTMLSpanElement>(null), chips: useRef<HTMLUListElement>(null),
  };
  // Decided once per mount, so React's dev double-mount replays the same choice.
  const plan = useRef<{ play: boolean; delay: number } | null>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const mark = r.mark.current!, i = r.i.current!, base = r.base.current!, idot = r.idot.current!;
    const place = () => placeIdot(mark, i, base, idot);

    html.style.scrollbarGutter = "stable"; // no layout shift when the scroll lock lifts
    if (!plan.current) {
      const pre = html.dataset.hgPre === "1"; // the pre-paint script already chose to play
      delete html.dataset.hgPre;
      let play = pre;
      if (!pre) {
        try {
          play = !matchMedia("(prefers-reduced-motion: reduce)").matches &&
            (new URLSearchParams(location.search).has("intro") || !sessionStorage.getItem(SEEN_KEY));
        } catch { play = false; }
      }
      plan.current = { play, delay: pre ? 0 : AFTER_TRANSITION_MS };
    }

    let stop: (() => void) | undefined;
    if (plan.current.play) {
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode: plays each visit */ }
      html.classList.add("hg-intro");
      html.style.overflow = "hidden"; // scroll lock while the intro runs
      place();
      const c = (x: { current: Element | null }) => x.current as El;
      stop = playIntro({
        card: c(r.card), art: c(r.art), pshadow: c(r.pshadow), device: c(r.device), fall: c(r.fall),
        shadow: c(r.shadow), reveal: c(r.reveal), slot: c(r.slot), glow: c(r.glow), char: c(r.char),
        disc: c(r.disc), face: c(r.face), idot, tag: c(r.tag), cardBg: c(r.cardBg), photo: c(r.photo), word: c(r.word),
        spans: Array.from(mark.querySelectorAll("span")),
        nav: [c(r.logo), c(r.sections), c(r.byline)],
        copy: Array.from(r.copy.current!.children) as El[],
        chips: [c(r.floatChip), c(r.chips)],
      }, plan.current.delay, place);
    }

    return () => {
      stop?.();
      html.classList.remove("hg-intro");
      html.style.overflow = "";
      html.style.scrollbarGutter = "";
    };
    // refs are stable; run once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRE_PAINT }} />
      <section className={styles.hero} id="top" aria-labelledby="hg-title">
        {/* first focusable element; visible only on keyboard focus, only during the intro */}
        <button type="button" className={styles.skip} onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }))}>
          Skip intro
        </button>

        <div ref={r.card} className={styles.card}>
          <div ref={r.cardBg} className={styles.cardBg} aria-hidden="true" />

          <header className={styles.nav}>
            <div className={styles.navStart}>
              <button type="button" className={styles.back} onClick={goHome} aria-label="Back to home">
                <span className={styles.btnChip} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M12.5 7H1.5M1.5 7L6.5 2M1.5 7L6.5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className={styles.backLabel}>Back</span>
              </button>
              <span ref={r.logo} className={styles.logo}>
                <span className={styles.logoTile}><BuddyUse /></span>
                hungrish
              </span>
            </div>
            <nav aria-label="Case study">
              <ul ref={r.sections} className={styles.sections}>
                <li><a href="#snapshot" aria-current="true">Overview</a></li>
                <li><a href="#research">Research</a></li>
                <li><a href="#features">Product</a></li>
              </ul>
            </nav>
            <p ref={r.byline} className={styles.byline}>Jeevitesh Gaur · 2026</p>
          </header>

          <div ref={r.copy} className={styles.copy}>
            <h1 id="hg-title" className={styles.title}>Hungry, or just 1{"\u00a0"}AM?</h1>
            <p className={styles.sub}>
              An AI-supported check-in inside delivery apps after 10{"\u00a0"}PM.<br className={styles.br} /> You confirm the suggestion. You choose what happens next.
            </p>
            <a className={styles.cta} href="#content">
              Explore the concept
              <span className={styles.btnChip} aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 3L11 11M11 11V4.5M11 11H4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>

          <div className={styles.stage}>
            <div ref={r.art} className={styles.art}>
              <p ref={r.word} className={styles.word} aria-hidden="true">hungr{"\u0131"}sh</p>

              {/* the intro: the phone that plays the app splash, then lands on the photo's screen */}
              <div className={styles.intro} aria-hidden="true">
                <div ref={r.pshadow} className={styles.pshadow} />
                <div ref={r.device} className={styles.device}>
                  <div className={`${styles.status} ${styles.statusDark}`}><span>9:41</span><span>●●●</span></div>
                  <div ref={r.shadow} className={styles.dotShadow} />
                  <div ref={r.fall} className={styles.fall} />
                  <div ref={r.reveal} className={styles.reveal}>
                    <div className={`${styles.blob} ${styles.b1}`} />
                    <div className={`${styles.blob} ${styles.b2}`} />
                    <div className={`${styles.blob} ${styles.b3}`} />
                    <div className={`${styles.blob} ${styles.b4}`} />
                    <div className={`${styles.status} ${styles.statusLight}`}><span>9:41</span><span>●●●</span></div>
                    <div className={styles.lockup}>
                      <div ref={r.slot} className={styles.slot}>
                        <div ref={r.glow} className={styles.glow} />
                        <div ref={r.char} className={styles.char}>
                          <div ref={r.disc} className={styles.disc} />
                          <div ref={r.face} className={styles.face}><BuddyUse /></div>
                        </div>
                      </div>
                      <p ref={r.mark} className={styles.mark}>
                        {LETTERS.map((ch, n) => (
                          <span key={n} ref={n === I_INDEX ? r.i : undefined}>{ch}</span>
                        ))}
                        <i ref={r.base} className={styles.base} />
                        <i ref={r.idot} className={styles.idot}><BuddyUse /></i>
                      </p>
                      <p ref={r.tag} className={styles.tag}>kind of hungry?</p>
                    </div>
                  </div>
                </div>
              </div>

              <picture>
                <source srcSet="/images/hungrish/hero-hands.webp" type="image/webp" />
                <img
                  ref={r.photo}
                  className={styles.photo}
                  src="/images/hungrish/hero-hands.png"
                  alt="Two hands holding a phone that shows the Hungrish splash screen: the yellow buddy, “hungrish” and “kind of hungry?”"
                  width={743}
                  height={587}
                  fetchPriority="high"
                />
              </picture>
              <span ref={r.floatChip} className={`${styles.chip} ${styles.floatChip}`}>Mobile app concept</span>
            </div>
          </div>

          <ul ref={r.chips} className={styles.chips} aria-label="Project">
            <li><span className={styles.chip}>UX / UI design</span></li>
            <li className={styles.chipMobile}><span className={styles.chip}>Mobile app concept</span></li>
            <li><span className={styles.chip}>iOS · Android</span></li>
          </ul>
        </div>

        {/* the buddy artwork, drawn once and reused */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <g id="hg-buddy">
              <path d="M239 78C280 78 316 85 346 103C332 111 326 129 333 143C341 160 362 166 378 155C393 182 401 217 401 252C401 345 342 403 241 403C140 403 79 348 79 255C79 155 139 78 239 78Z" fill="#FDCA49" />
              <path d="M122 194C129 143 176 106 232 104C267 102 294 110 308 123C318 133 310 145 295 144C231 137 183 155 149 197C137 212 119 211 122 194Z" fill="#FEE094" />
              <path d="M151 289C163.7 289 174 282.3 174 274C174 265.7 163.7 259 151 259C138.3 259 128 265.7 128 274C128 282.3 138.3 289 151 289Z" fill="#FBCABB" />
              <path d="M329 289C341.7 289 352 282.3 352 274C352 265.7 341.7 259 329 259C316.3 259 306 265.7 306 274C306 282.3 316.3 289 329 289Z" fill="#FBCABB" />
              <path d="M158 242C169 226 189 226 200 242C203 247 197 252 193 247C185 237 173 237 165 247C161 252 155 247 158 242Z" fill="#33241A" />
              <path d="M280 242C291 226 311 226 322 242C325 247 319 252 315 247C307 237 295 237 287 247C283 252 277 247 280 242Z" fill="#33241A" />
              <path d="M226 275C234 284 246 284 254 275C258 271 263 276 259 281C249 294 231 294 221 281C217 276 222 271 226 275Z" fill="#33241A" />
            </g>
          </defs>
        </svg>
      </section>
    </>
  );
}
