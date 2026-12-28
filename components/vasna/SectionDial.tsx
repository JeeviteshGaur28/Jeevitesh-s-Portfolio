"use client";

import { useEffect, useRef } from "react";
import { SectionNav } from "../shipturtle/SectionNav";
import styles from "./SectionNav.module.css";

// The section dial on the left (shared with ShipTurtle and Kuldhara): a
// tuner dial from 1280px with a mouse, a "Sections" pill and bottom sheet
// on smaller screens and touch. Each id sits on a section wrapper and the
// dial jumps to that section's <h2>. It shows once "About the project"
// reaches the top and hides when the "thank you" line comes into view.
//
// Colours come from SectionNav.module.css on this wrapper, which the dial,
// pill and sheet inherit. Sections marked data-vs-dark (dark teal) flip the
// dial to cream while they sit under it (the middle of the screen), and the
// pill while they sit under it (the bottom).
const SECTIONS = [
  { id: "project", label: "The project" },
  { id: "research", label: "Research question" },
  { id: "people", label: "Who we met" },
  { id: "interviews", label: "In their words" },
  { id: "power", label: "Power map" },
  { id: "day", label: "A day in the market" },
  { id: "findings", label: "Findings" },
  { id: "outcome", label: "The board game" },
  { id: "decisions", label: "Design decisions" },
  { id: "iterations", label: "Iterations" },
  { id: "testing", label: "User testing" },
  { id: "elements", label: "Inside the box" },
  { id: "finished", label: "Ready to play" },
  { id: "team", label: "Team" },
] as const;

// the pill's middle: 16px from the bottom, 44px tall
const PILL_FROM_BOTTOM = 38;

export function SectionDial() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const darks = Array.from(document.querySelectorAll<HTMLElement>("[data-vs-dark]"));
    const over = (y: number) =>
      darks.some((d) => {
        const r = d.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      });

    let frame = 0;
    const check = () => {
      frame = 0;
      const vh = window.innerHeight;
      el.toggleAttribute("data-dial-dark", over(vh / 2));
      el.toggleAttribute("data-pill-dark", over(vh - PILL_FROM_BOTTOM));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={styles.vasna}>
      <SectionNav sections={SECTIONS} startAnchor="vs-hero" showAfter="project" hideAt="vs-thanks" />
    </div>
  );
}
