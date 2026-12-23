"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./BackToTop.module.css";

// Fixed back-to-top circle, bottom centre. Appears (fade + rise 8px) once
// "About the Company" reaches the top of the viewport and stays for the
// rest of the page, Thank You band included.
//
// Shared: the home page passes `className` for its colours (--btt-*
// custom properties, which default to the ShipTurtle values).

type BackToTopProps = {
  /** Shown once this element's top reaches the top of the viewport. */
  showAfter?: string;
  className?: string;
};

export function BackToTop({ showAfter = "about", className }: BackToTopProps = {}) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const anchor = document.getElementById(showAfter);
      setShown(!!anchor && anchor.getBoundingClientRect().top <= 0);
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
  }, [showAfter]);

  return (
    <div
      className={className ? `${styles.wrap} ${className}` : styles.wrap}
      data-shown={shown || undefined}
      {...(shown ? {} : { inert: "" as unknown as boolean, "aria-hidden": true })}
    >
      <button
        type="button"
        className={styles.top}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M9 14.5V3.5M4 8.5l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
