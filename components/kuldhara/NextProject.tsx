"use client";

import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { usePageTransition } from "../PageTransition";
import { PROJECTS } from "../home/FeaturedProjects";
import styles from "./NextProject.module.css";

// "View next project" in the footer, with a preview of that project.
// Copied from components/shipturtle/NextProject.tsx (THIS_PAGE and
// LEAVING_BG are per page) and styled for Kuldhara: links to the next entry
// in the homepage's PROJECTS list (Buried in the Crowd), wrapping around.
//
// Mouse: hovering shows a preview card (cover, title, line of description)
// above the button that drifts up to 8px with the cursor.
// Touch (no hover): a small thumbnail of the project sits inside the button.

const THIS_PAGE = "/work/kuldhara";
const PREVIEW = (id: string) => `/images/projects/previews/${id}.webp`;
// The page background behind the footer, for the page transition's panel.
const LEAVING_BG = "#FFF9F0";

const readable = PROJECTS.filter((p) => p.cta === "read" && p.href);
const here = readable.findIndex((p) => p.href === THIS_PAGE);
const NEXT = readable[(here + 1) % readable.length];

export function NextProject() {
  const { navigate } = usePageTransition();
  const [hover, setHover] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const x = useSpring(dx, { stiffness: 300, damping: 30 });
  const y = useSpring(dy, { stiffness: 300, damping: 30 });

  if (!NEXT?.href) return null;
  const href = NEXT.href;

  const canPreview = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const onMove = (e: PointerEvent) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const cx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const cy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    dx.set(Math.max(-1, Math.min(1, cx)) * 8);
    dy.set(Math.max(-1, Math.min(1, cy)) * 8);
  };

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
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
          <motion.div className={styles.follow} style={{ x, y }} aria-hidden="true">
            <motion.div
              className={styles.card}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <img className={styles.cover} src={PREVIEW(NEXT.id)} alt="" width={280} height={112} />
              <div className={styles.cardBody}>
                <p className={styles.cardTitle}>{NEXT.title}</p>
                <p className={styles.cardDesc}>{NEXT.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={href}
        className={styles.cta}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab etc.
          e.preventDefault();
          navigate(href, LEAVING_BG, NEXT.bgColor ?? "#FFFFFF", NEXT.introBackground);
        }}
      >
        <img className={styles.thumb} src={PREVIEW(NEXT.id)} alt="" width={32} height={32} />
        <span>View next project</span>
        <span className={styles.srOnly}>: {NEXT.title}</span>
        <svg className={styles.arrow} viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
          <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
