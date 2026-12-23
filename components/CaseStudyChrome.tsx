"use client";

import { forwardRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { usePageTransition } from "./PageTransition";
// The landing header's liquid glass, so the bar matches it.
import { GlassFilter, useLiquidGlass } from "./home/GlassFilter";
import styles from "./CaseStudyChrome.module.css";

// Fixed chrome shared by every case study, so they all look and behave the
// same: the "Available for work" bar (the whole bar is the mailto link) and
// the round back button. Colours come from the landing page (its liquid
// glass, #18191B ink), not from any one case study's tokens. Render both
// OUTSIDE ScaleStage: a transformed ancestor breaks `position: fixed`.

/** Top of the docked back button (44px); the bar is centred on it. */
const DOCK_TOP = 17;
/** Without `revealAfter`, the bar shows once the page has scrolled this far. */
const FADE_IN_AT = 100;

// Without `revealAfter`: shown once the page has scrolled `thresholdPx`.
// With `revealAfter` (an element id): shown once that element's bottom is
// above the same line. Checked on scroll (rAF-throttled, passive), so an
// anchor jump straight past the line still counts. The element is looked up
// on every check: ShipTurtle's hero remounts once after load (intro mode),
// and a kept reference would point at the detached first copy.
function useScrolledPast(thresholdPx: number, revealAfter?: string) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = revealAfter ? document.getElementById(revealAfter) : null;
      setPast(el ? el.getBoundingClientRect().bottom < thresholdPx : window.scrollY >= thresholdPx);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [thresholdPx, revealAfter]);

  return past;
}

// Light-blue disc behind a solid blue dot that blinks (a real opacity swing
// plus a small pulse, so it reads as "live"). Still under reduced motion.
function StatusDot({ still }: { still: boolean }) {
  return (
    <svg className={styles.dot} width="22" height="22" viewBox="0 0 25 25" fill="none" aria-hidden="true">
      <rect width="25" height="25" rx="12.5" fill="#D5E0F3" fillOpacity="0.84" />
      <motion.circle
        cx="12.5"
        cy="12.5"
        r="4.5"
        fill="#0059FF"
        animate={still ? undefined : { opacity: [1, 0.15, 1], scale: [1, 1.25, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

type NavProps = {
  /** Show the bar once this element has scrolled away (Hungrish, ShipTurtle:
   *  the end of the hero). Without it the bar shows after 100px of scroll. */
  revealAfter?: string;
};

/** The "Available for work" bar, fixed top centre (top right on phones). */
export function CaseStudyNav({ revealAfter }: NavProps = {}) {
  const past = useScrolledPast(FADE_IN_AT, revealAfter);
  const still = !!useReducedMotion();
  const liquid = useLiquidGlass();

  // Always mounted (so the avatar loads with the page instead of popping in
  // on first show); hidden = transparent + visibility hidden, so it can't be
  // clicked or tabbed to. The fade is CSS (none under reduced motion).
  return (
    <div className={styles.navWrap} data-liquid={liquid || undefined}>
      <a
        href="mailto:jeeviteshgaur28@gmail.com"
        className={styles.nav}
        data-shown={past ? "" : undefined}
        aria-hidden={past ? undefined : true}
        tabIndex={past ? undefined : -1}
      >
        <img src="/images/nav-avatar.png" alt="Jeevitesh Gaur" className={styles.avatar} />
        <span className={styles.status}>
          Available for work
          <StatusDot still={still} />
        </span>
        <span className={styles.email}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={styles.emailLabel}>Email me !</span>
        </span>
      </a>
      {liquid && <GlassFilter />}
    </div>
  );
}

type BackProps = {
  /** The page's background, for the page transition back home. */
  pageBg: string;
  /** Extra class (a page can hook its intro animation on it). */
  className?: string;
  /** This is the hero's own back button that `FixedBack` takes over from. */
  slot?: boolean;
};

/** Round back button, arrow only (the name is the aria-label). 44px. */
export const BackCircle = forwardRef<HTMLButtonElement, BackProps>(function BackCircle(
  { pageBg, className, slot = false },
  ref
) {
  const { navigate } = usePageTransition();
  const { resolvedTheme } = useTheme();

  return (
    <button
      ref={ref}
      type="button"
      aria-label="Back to home"
      data-back-slot={slot ? "" : undefined}
      className={className ? `${styles.back} ${className}` : styles.back}
      onClick={() => navigate("/", pageBg, resolvedTheme === "dark" ? "#18191B" : "#EFF0F1")}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M14 8H2M2 8L7.5 2.5M2 8L7.5 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
});

type FixedBackProps = {
  pageBg: string;
  /** The hero has its own back button (`<BackCircle slot />`). This one
   *  takes over exactly when that one reaches the top line, at the same x,
   *  so it looks like the button sticks there. Without it: always shown. */
  dock?: boolean;
};

/** The back button that stays on screen while the page scrolls. */
export function FixedBack({ pageBg, dock = false }: FixedBackProps) {
  const [shown, setShown] = useState(!dock);
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!dock) return;
    const root = document.documentElement;
    let frame = 0;
    const check = () => {
      frame = 0;
      const slot = document.querySelector<HTMLElement>("[data-back-slot]");
      if (!slot) {
        setShown(true);
        return;
      }
      const r = slot.getBoundingClientRect();
      const docked = r.top <= DOCK_TOP;
      setLeft(Math.round(r.left));
      setShown(docked);
      // the hero's button hides while this one stands in for it
      if (docked) root.setAttribute("data-back-docked", "");
      else root.removeAttribute("data-back-docked");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.removeAttribute("data-back-docked");
    };
  }, [dock]);

  return (
    <div
      className={styles.backWrap}
      data-shown={shown ? "" : undefined}
      style={left !== null ? { left } : undefined}
    >
      <BackCircle pageBg={pageBg} />
    </div>
  );
}
