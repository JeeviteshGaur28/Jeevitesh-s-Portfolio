"use client";

import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { usePageTransition } from "@/components/PageTransition";
import { PROJECTS } from "@/components/home/FeaturedProjects";
import styles from "./Footer.module.css";

// "View next project" (Figma 3136:489): the next readable entry in the
// homepage's PROJECTS list, as ShipTurtle's NextProject does (Hungrish is
// first there, so this is ShipTurtle).
//
// Mouse, 960px and wider: hovering shows the preview card from ShipTurtle's
// NextProject (cover, title, a line of description) above the button,
// drifting up to 8px with the cursor. Its right edge lines up with the
// button's, because the button sits at the footer's right edge and the
// footer clips (rounded photo). Touch and narrow screens: no preview.
const THIS_PAGE = "/work/hungrish";
// The page's own --hg-bg, for the covering panel of the page transition.
const LEAVING_BG = "#FFFFFF";
// One cover photo per project, 560x280 (public/images/projects/previews).
const PREVIEW = (id: string) => `/images/projects/previews/${id}.webp`;
const DRIFT = 8;

const readable = PROJECTS.filter((p) => p.cta === "read" && p.href);
const here = readable.findIndex((p) => p.href === THIS_PAGE);
const NEXT = readable[(here + 1) % readable.length];

export function FooterNext() {
  const { navigate } = usePageTransition();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const x = useSpring(dx, { stiffness: 300, damping: 30 });
  const y = useSpring(dy, { stiffness: 300, damping: 30 });

  if (!NEXT?.href) return null;
  const href = NEXT.href;

  const canPreview = () => window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 960px)").matches;

  const onMove = (e: PointerEvent) => {
    if (reduce) return; // the card stays put under reduced motion
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const cx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const cy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    dx.set(Math.max(-1, Math.min(1, cx)) * DRIFT);
    dy.set(Math.max(-1, Math.min(1, cy)) * DRIFT);
  };

  return (
    <div
      ref={wrapRef}
      className={styles.nextWrap}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && canPreview()) setHover(true);
      }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        setHover(false);
        dx.set(0);
        dy.set(0);
      }}
    >
      <AnimatePresence>
        {hover && (
          <motion.div className={styles.preview} style={{ x, y }} aria-hidden="true">
            <motion.div
              className={styles.previewCard}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: reduce ? 0.12 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <img className={styles.previewCover} src={PREVIEW(NEXT.id)} alt="" width={280} height={112} />
              <div className={styles.previewBody}>
                <p className={styles.previewTitle}>{NEXT.title}</p>
                <p className={styles.previewDesc}>{NEXT.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
    </div>
  );
}
