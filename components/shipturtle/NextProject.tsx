"use client";

import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { usePageTransition } from "../PageTransition";
import { PROJECTS } from "../home/FeaturedProjects";
import styles from "./NextProject.module.css";

// "View other projects" in the Thank You band: links to the next project in
// the homepage's own list (same data, same order). ShipTurtle isn't in that
// list yet, so it counts as last and wraps to the first readable project;
// "Coming soon" cards (no page) are skipped.
//
// Pointer devices: hovering shows a preview card (cover, title, line of
// description) above the button that drifts up to 8px with the cursor.
// Narrow screens: the button sits under "for reading !!" with a small
// thumbnail of the project inside it.

const THIS_PAGE = "/work/shipturtle";
// The home cards are collages; these are a single cover photo of each,
// resized for the 280px preview (public/images/projects/previews).
const PREVIEW = (id: string) => `/images/projects/previews/${id}.webp`;
// Colour behind the button (the band at "Thank You"), for the page
// transition's covering panel.
const LEAVING_BG = "#FFDBD1";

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

  const canPreview = () => window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 960px)").matches;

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
          navigate(href, LEAVING_BG, NEXT.bgColor ?? "#FFFFFF");
        }}
      >
        <img className={styles.thumb} src={PREVIEW(NEXT.id)} alt="" width={32} height={32} />
        <span>View other projects</span>
        <span className={styles.srOnly}>, next: {NEXT.title}</span>
        <img src="/images/shipturtle/cta-arrow.svg" alt="" width={14} height={14} className={styles.arrow} />
      </a>
    </div>
  );
}
