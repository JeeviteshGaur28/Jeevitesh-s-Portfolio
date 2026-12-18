"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, stagger, useAnimate, type TargetAndTransition, type Variants } from "framer-motion";
import { useTheme } from "next-themes";
import { usePageTransition } from "../PageTransition";
import { Tilt } from "./Tilt";
import styles from "./Hero.module.css";

// Opening sequence, ~2.8s end to end. The splash runs as an awaited chain
// (useAnimate), so each step starts only when the previous one has finished:
//   0.00-0.45  turtle tile resolves (blur -> sharp)
//   0.10-0.77  "ShipTurtle" resolves letter by letter (35ms stagger)
//   +0.25s     hold
//   1.02-1.47  logo + wordmark shrink together, 1 -> 0.72
//   1.47-2.07  splash lifts like a curtain
// The hero content is timed from the moment the lift starts:
//   +0.25      headline word by word, then subline; laptop rises
//   +0.70      nav fades in, then the three cards pop in one after another
// Plays once per browser session, skips on click or Escape, and is off
// under prefers-reduced-motion.

const PAGE_BG = "#ECECEC";
const STORAGE_KEY = "st-intro-played";
const EASE = [0.65, 0, 0.35, 1] as const; // site-wide easing (PageTransition, home reveals)
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_POP = [0.34, 1.56, 0.64, 1] as const;

const WORDMARK = "ShipTurtle";
const HEADLINE = "Created isn’t the same as ready";
const SUBLINE = "Redesigning how ShipTurtle marketplace owners add sellers";

// Runs during HTML parse, before first paint, so a returning visitor (or a
// reduced-motion visitor) never sees the splash flash in and out.
const SKIP_SCRIPT = `try{if(sessionStorage.getItem("${STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.stIntro="skip"}}catch(e){}`;

type Mode = "pending" | "play" | "skip";

// Hero elements have two states: "hidden" (pre-roll) and "show". Delays
// are relative to the moment the splash starts lifting.
function reveal(hidden: TargetAndTransition, delay: number, duration: number, ease: readonly [number, number, number, number] = EASE_OUT): Variants {
  const shown = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" };
  return {
    hidden,
    show: { ...shown, transition: { delay, duration, ease } },
  };
}

const wordVariants = (i: number) => reveal({ opacity: 0, y: "0.35em", filter: "blur(8px)" }, 0.25 + i * 0.06, 0.45);
const sublineVariants = reveal({ opacity: 0, y: 8 }, 0.6, 0.4);
const laptopVariants = reveal({ opacity: 0, y: 72 }, 0.35, 0.75);
const navVariants = reveal({ opacity: 0 }, 0.7, 0.35);
const cardVariants = (i: number) => reveal({ opacity: 0, scale: 0.82, y: 10 }, 0.8 + i * 0.11, 0.35, EASE_POP);

// Pre-animation splash styles, inline so the server HTML already has them
// (no flash of fully drawn letters before hydration).
const LETTER_START = { opacity: 0, filter: "blur(8px)", transform: "translateY(12px)" };
const LOGO_START = { opacity: 0, filter: "blur(8px)", transform: "scale(0.86)" };

export function Hero() {
  const [mode, setMode] = useState<Mode>("pending");
  const [splashGone, setSplashGone] = useState(false);
  const [lifting, setLifting] = useState(false);
  const [splashScope, animate] = useAnimate<HTMLDivElement>();
  const markRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const { navigate } = usePageTransition();
  const { resolvedTheme } = useTheme();

  // Decide before paint whether this visit plays the intro. Read-only on
  // purpose: the "played" flag is written when the intro ends (below), so
  // React Strict Mode's double-run of this effect in dev can't make the
  // second run see its own flag and skip.
  useLayoutEffect(() => {
    let skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      skip = skip || sessionStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      // Storage blocked (private mode etc.): just play it.
    }
    setMode(skip ? "skip" : "play");
    if (skip) setSplashGone(true);
  }, []);

  // The splash sequence, plus click / Escape to skip while it runs.
  useEffect(() => {
    if (mode !== "play") return;
    const splash = splashScope.current;
    const mark = markRef.current;
    const logo = logoRef.current;
    if (!splash || !mark || !logo) return;

    let cancelled = false;
    const running: { stop: () => void }[] = [];
    const run = <T extends { stop: () => void }>(controls: T) => {
      running.push(controls);
      return controls;
    };

    const markPlayed = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    };
    const finish = () => {
      markPlayed();
      setSplashGone(true);
    };
    const skipNow = () => {
      cancelled = true;
      running.forEach((c) => c.stop());
      markPlayed();
      setMode("skip");
      setSplashGone(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skipNow();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", skipNow);

    (async () => {
      // 1. Logo and letters resolve together; await both so the hold
      //    always counts from the last letter, however long that takes.
      await Promise.all([
        run(animate(logo, { opacity: [0, 1], filter: ["blur(8px)", "blur(0px)"], scale: [0.86, 1] }, { duration: 0.45, ease: EASE_OUT })),
        run(
          animate(
            splash.querySelectorAll("[data-letter]"),
            { opacity: [0, 1], filter: ["blur(8px)", "blur(0px)"], y: [12, 0] },
            { duration: 0.35, ease: EASE_OUT, delay: stagger(0.035, { startDelay: 0.1 }) }
          )
        ),
      ]);
      if (cancelled) return;

      // 2-3. Hold ~250ms, then shrink the whole logo + wordmark row.
      await run(animate(mark, { scale: [1, 0.72] }, { duration: 0.45, ease: EASE, delay: 0.25 }));
      if (cancelled) return;

      // 4. Only now lift the curtain; the hero starts revealing with it.
      setLifting(true);
      await run(animate(splash, { y: ["0%", "-100%"] }, { duration: 0.6, ease: EASE }));
      if (cancelled) return;

      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", skipNow);
      finish();
    })();

    return () => {
      cancelled = true;
      running.forEach((c) => c.stop());
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", skipNow);
    };
  }, [mode, animate, splashScope]);

  // Skipping can't just switch variants: "show" and the end state share the
  // same target values, so framer-motion keeps running the delayed "show"
  // animation. Instead the content remounts (keyed on mode) with
  // initial={false}, which renders the end state immediately.
  const motionProps =
    mode === "skip"
      ? { initial: false as const, animate: "show" }
      : { initial: "hidden" as const, animate: lifting ? "show" : "hidden" };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />

      {!splashGone && (
        <div ref={splashScope} className={styles.splash} aria-hidden="true">
          {/* One flex row for logo + wordmark; this container alone takes
              the shrink, so no inline element is ever scaled. */}
          <motion.div ref={markRef} className={styles.splashMark}>
            <div ref={logoRef} className={styles.logoTile} style={LOGO_START}>
              <img src="/images/shipturtle/turtle-logo.svg" alt="" width={110} height={54} />
            </div>
            <p className={styles.wordmark}>
              {WORDMARK.split("").map((ch, i) => (
                <span key={i} data-letter className={styles.letter} style={LETTER_START}>
                  {ch}
                </span>
              ))}
            </p>
          </motion.div>
        </div>
      )}

      <Fragment key={mode === "skip" ? "skip" : "anim"}>
        <motion.header className={styles.nav} variants={navVariants} {...motionProps} data-st-anim>
          <button
            type="button"
            className={styles.brand}
            onClick={() => navigate("/", PAGE_BG, resolvedTheme === "dark" ? "#18191B" : "#EFF0F1")}
          >
            Jeevitesh Gaur <em>Portfolio</em>
          </button>
          <p className={styles.navLabel}>UI/UX Case Study</p>
        </motion.header>

        <section className={styles.hero} aria-labelledby="st-hero-title">
          <h1 id="st-hero-title" className={styles.title}>
            {HEADLINE.split(" ").map((word, i, all) => (
              <span key={i}>
                <motion.span className={styles.word} variants={wordVariants(i)} {...motionProps} data-st-anim>
                  {word}
                </motion.span>
                {i < all.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <motion.p className={styles.subline} variants={sublineVariants} {...motionProps} data-st-anim>
            {SUBLINE}
          </motion.p>

          <div className={styles.stage}>
            <div className={styles.pattern} aria-hidden="true">
              <img src="/images/shipturtle/hero-plus-pattern.png" alt="" />
            </div>

            {/* Laptop + floating cards tilt in as one showcase panel (lib/motion.ts "tilt"); the pattern stays flat. */}
            <Tilt className={styles.tiltLayer} innerClassName={styles.tiltLayer}>
              <motion.div className={styles.laptop} variants={laptopVariants} {...motionProps} data-st-anim>
                <img
                  src="/images/shipturtle/hero-laptop.jpg"
                  alt="The redesigned ShipTurtle admin dashboard on a laptop, showing sales, a Needs attention panel and vendor stores"
                />
              </motion.div>

              <motion.div
                className={`${styles.card} ${styles.cardTotal}`}
                variants={cardVariants(0)}
                {...motionProps}
                data-st-anim
                aria-hidden="true"
              >
                <StatCard label="Total sales" value="₹1,82,400" meta="124 orders" accent />
              </motion.div>

              <motion.div
                className={`${styles.card} ${styles.cardPerDay}`}
                variants={cardVariants(1)}
                {...motionProps}
                data-st-anim
                aria-hidden="true"
              >
                <StatCard label="Sales per day" value="₹26,057" meta="17.7 orders / day" />
              </motion.div>

              <motion.div className={styles.addVendor} variants={cardVariants(2)} {...motionProps} data-st-anim aria-hidden="true">
                <span className={styles.addVendorPlus}>
                  <img src="/images/shipturtle/icon-plus.svg" alt="" width={16} height={16} />
                </span>
                Add vendor
              </motion.div>
            </Tilt>
          </div>
        </section>
      </Fragment>
    </>
  );
}

function StatCard({ label, value, meta, accent }: { label: string; value: string; meta: string; accent?: boolean }) {
  return (
    <>
      <div className={styles.cardHead}>
        <p className={styles.cardLabel}>
          <span className={styles.cardIcon}>
            <img src="/images/shipturtle/icon-chart-line-up.svg" alt="" width={18} height={18} />
          </span>
          {label}
        </p>
        <img className={styles.cardInfo} src="/images/shipturtle/icon-info.svg" alt="" width={17} height={17} />
      </div>
      <p className={`${styles.cardValue} ${accent ? styles.cardValueAccent : ""}`}>{value}</p>
      <p className={styles.cardMeta}>{meta}</p>
    </>
  );
}
