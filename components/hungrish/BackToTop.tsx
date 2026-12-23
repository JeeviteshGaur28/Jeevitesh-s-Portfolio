"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { scrollToY } from "./SmoothScroll";
import styles from "./BackToTop.module.css";

// Fixed back-to-top circle, bottom centre. Copied from
// components/shipturtle/BackToTop.tsx (its anchor is hard-coded there).
// Appears (fade + rise 8px) as soon as the hero has scrolled away (the
// Snapshot reaches the top of the viewport, like ShipTurtle's first section)
// and stays for the rest of the page (hidden while the screens ring is pinned).

export function BackToTop() {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const about = document.getElementById("snapshot");
      // Steps aside while the screens ring is pinned: its counter sits where
      // this button does, and the ring must fit one window.
      const ring = document.querySelector<HTMLElement>('#screens[data-mode="ring"]')?.getBoundingClientRect();
      const pinned = !!ring && ring.top <= 1 && ring.bottom >= window.innerHeight - 1;
      setShown(!!about && about.getBoundingClientRect().top <= 0 && !pinned);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={styles.wrap} data-shown={shown || undefined} {...(shown ? {} : { inert: "" as unknown as boolean, "aria-hidden": true })}>
      <button
        type="button"
        className={styles.top}
        aria-label="Back to top"
        onClick={() => scrollToY(0, !!reduced)}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M9 14.5V3.5M4 8.5l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
