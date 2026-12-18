"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring, type AnimationPlaybackControls } from "framer-motion";
import { DashboardScreen, SCREENS, type ScreenId } from "./DashboardScreens";
import styles from "./ScrollWindow.module.css";

// A framed dashboard that scrolls inside itself.
//
//  Mouse / trackpad (pointer: fine)
//    custom "Scroll ↕" cursor; the wheel scrolls the image natively, and
//    once it hits the top or bottom the page carries on (normal scroll
//    chaining, no wheel handlers, nothing hijacked).
//  Touch (pointer: coarse)
//    same window shape as desktop; a swipe inside it scrolls the dashboard
//    (and the page carries on at the top / bottom). A small expand button
//    in the corner opens a full-screen <dialog> to read it larger.
//  Keyboard
//    the frame is focusable (tabIndex 0) and the arrow keys scroll it.
//  First view
//    a one-time hint scrolls ~80px down and back over 1.2s (skipped under
//    prefers-reduced-motion, and cancelled if the visitor scrolls it).

const HINT_PX = 80;
const HINT_DELAY_S = 0.9; // let the media reveal (0.2s delay + 0.7s) finish first

export function ScrollWindow({ id, ratio }: { id: ScreenId; ratio: string }) {
  const meta = SCREENS[id];
  const scrollRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hintRef = useRef<AnimationPlaybackControls | null>(null);
  const [atBottom, setAtBottom] = useState(false);
  const [cursorOn, setCursorOn] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const inView = useInView(scrollRef, { once: true, amount: 0.5 });

  // Custom cursor position, lightly smoothed.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const cx = useSpring(mx, { stiffness: 900, damping: 60, mass: 0.4 });
  const cy = useSpring(my, { stiffness: 900, damping: 60, mass: 0.4 });

  useEffect(() => setMounted(true), []);

  const updateFade = useCallback(() => {
    const el = scrollRef.current;
    if (el) setAtBottom(el.scrollTop + el.clientHeight >= el.scrollHeight - 2);
  }, []);
  useEffect(updateFade, [updateFade]);

  // One-time scroll hint the first time the frame is half in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (!inView || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.scrollHeight - el.clientHeight < HINT_PX) return; // nothing to scroll to
    // 0.6s down + 0.6s back = ~1.2s round trip.
    hintRef.current = animate(0, HINT_PX, {
      duration: 0.6,
      delay: HINT_DELAY_S,
      ease: "easeInOut",
      repeat: 1,
      repeatType: "reverse",
      onUpdate: (v) => {
        el.scrollTop = v;
      },
    });
    return () => hintRef.current?.stop();
  }, [inView]);

  const stopHint = () => {
    hintRef.current?.stop();
    hintRef.current = null;
  };

  // --- custom cursor (mouse only) ---
  const isMouse = (e: React.PointerEvent) =>
    e.pointerType === "mouse" && window.matchMedia("(pointer: fine)").matches;

  const onPointerEnter = (e: React.PointerEvent) => {
    if (!isMouse(e)) return;
    mx.jump(e.clientX);
    my.jump(e.clientY);
    cx.jump(e.clientX);
    cy.jump(e.clientY);
    setCursorOn(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isMouse(e)) return;
    mx.set(e.clientX);
    my.set(e.clientY);
    if (!cursorOn) setCursorOn(true);
  };
  const onPointerLeave = () => setCursorOn(false);

  // --- touch viewer ---
  const openViewer = () => {
    stopHint();
    setViewerOpen(true);
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closeViewer = () => dialogRef.current?.close();
  const onViewerClosed = () => {
    setViewerOpen(false);
    document.documentElement.style.overflow = "";
  };

  return (
    <>
      <div
        className={styles.window}
        style={{ "--ratio": ratio } as CSSProperties}
      >
        <div
          ref={scrollRef}
          className={styles.scroller}
          tabIndex={0}
          role="region"
          aria-label={meta.label}
          onScroll={updateFade}
          onWheel={stopHint}
          onPointerDown={stopHint}
          onKeyDown={stopHint}
          onPointerEnter={onPointerEnter}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <DashboardScreen id={id} />
        </div>
        <span className={styles.fade} data-hidden={atBottom || undefined} aria-hidden="true" />
        <button type="button" className={styles.expand} onClick={openViewer} aria-label={`${meta.title}: open full screen`}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 2h4v4M6 14H2v-4M14 2l-5 5M2 14l5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {cursorOn && (
              <motion.div
                className={styles.cursor}
                style={{ x: cx, y: cy }}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
              >
                Scroll ↕
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <dialog ref={dialogRef} className={styles.viewer} aria-label={meta.title} onClose={onViewerClosed}>
        <div className={styles.viewerBar}>
          <p className={styles.viewerTitle}>{meta.title}</p>
          <button type="button" className={styles.viewerClose} onClick={closeViewer} aria-label="Close" autoFocus>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className={styles.viewerScroll} data-screen={id}>
          {viewerOpen && <DashboardScreen id={id} inViewer />}
        </div>
      </dialog>
    </>
  );
}
