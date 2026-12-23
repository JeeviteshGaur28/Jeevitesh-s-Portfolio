"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
  Lenis smooth scrolling for the Hungrish page only (mounted in
  app/work/hungrish/page.tsx). Not site-wide: the landing page and the other
  case studies keep their native scrolling.

  - Driven by GSAP's ticker, and every Lenis scroll updates ScrollTrigger, so
    the pinned screens showcase and Lenis never disagree about the position.
  - Stopped while the hero intro holds the page (html.hg-intro).
  - Elements that handle the wheel themselves opt out with
    data-lenis-prevent (the section dial, its sheet, the persona overlay);
    any open <dialog> is skipped too.
  - Off under prefers-reduced-motion (the page scrolls natively).
  Other components reach the instance through getLenis() to scroll smoothly
  without fighting it (section nav, back to top, the showcase).
*/

let instance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return instance;
}

/** Scroll to a page y: through Lenis when it runs, natively otherwise. */
export function scrollToY(y: number, reduced = false, opts?: { duration?: number; easing?: (t: number) => number }) {
  if (instance && !reduced) instance.scrollTo(y, { duration: opts?.duration ?? 1, easing: opts?.easing });
  else window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.1,
      anchors: true,
      prevent: (node) => node.nodeName === "DIALOG",
    });
    instance = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const root = document.documentElement;
    const sync = () => (root.classList.contains("hg-intro") ? lenis.stop() : lenis.start());
    const watch = new MutationObserver(sync);
    watch.observe(root, { attributes: true, attributeFilter: ["class"] });
    sync();

    return () => {
      watch.disconnect();
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33); // GSAP's default
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
