"use client";

import { usePageTransition } from "@/components/PageTransition";
import { PROJECTS } from "@/components/home/FeaturedProjects";
import styles from "./Footer.module.css";

// "View next project" (Figma 3136:489): the next readable entry in the
// homepage's PROJECTS list, as ShipTurtle's NextProject does. Hungrish is
// not in that list yet, so it wraps to the first project.
const THIS_PAGE = "/work/hungrish";
// The page's own --hg-bg, for the covering panel of the page transition.
const LEAVING_BG = "#FFFFFF";

const readable = PROJECTS.filter((p) => p.cta === "read" && p.href);
const here = readable.findIndex((p) => p.href === THIS_PAGE);
const NEXT = readable[(here + 1) % readable.length];

export function FooterNext() {
  const { navigate } = usePageTransition();
  if (!NEXT?.href) return null;
  const href = NEXT.href;

  return (
    <a
      href={href}
      className={styles.next}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab etc.
        e.preventDefault();
        navigate(href, LEAVING_BG, NEXT.bgColor ?? "#FFFFFF", NEXT.introBackground);
      }}
    >
      View next project
      <span className={styles.srOnly}>: {NEXT.title}</span>
      {/* Onest's subset has no "→", so it is drawn */}
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
        <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
