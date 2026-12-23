"use client";

import { useEffect, useRef } from "react";
import styles from "./CustomCursor.module.css";

// The site-wide cursor: three flat concentric circles (36px orange at 45%,
// a solid 20px orange, a 3px light dot that is the real click point).
// Mounted once in app/layout.tsx, so it survives page transitions and there
// is only ever one.
//
// - Only for a real mouse: (hover: hover) and (pointer: fine). Touch never
//   sees it, and the native cursor is hidden (html.has-custom-cursor, rules
//   in app/globals.css) only after the first mouse move, once this runs.
// - The inner circle and dot follow the pointer exactly; the outer circle
//   eases after it and settles. Positions are written as transforms inside
//   one requestAnimationFrame loop that stops when the ring has settled.
//   No React state: nothing re-renders while the mouse moves.
// - Over something clickable the ring grows to 52px; pressing shrinks both
//   circles to 85% and they spring back. Text fields hide it and show the
//   native text cursor.
// - It sits in the top layer (popover="manual"), so it also stays above
//   modal <dialog>s such as the section sheets and the persona overlay; it
//   is raised again whenever a dialog opens.
// - Reduced motion: the ring follows with no delay and nothing grows or
//   springs (CSS turns the scale changes off).

const QUERY = "(hover: hover) and (pointer: fine)";

const CLICKABLE = [
  "a[href]",
  "button:not(:disabled)",
  "summary",
  "label",
  "select",
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[role="switch"]',
  '[role="slider"]',
  '[role="option"]',
  '[role="menuitem"]',
  'input:is([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"], [type="image"])',
  // Opt-in for clickable things that are not one of the above.
  '[data-cursor="hover"]',
].join(",");

const TEXT_FIELD = [
  "textarea",
  '[contenteditable]:not([contenteditable="false"])',
  'input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"], [type="image"], [type="hidden"])',
].join(",");

// Share of the remaining distance the ring closes per 60fps frame.
const FOLLOW = 0.22;

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLDivElement>(null);
  const followRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const lead = leadRef.current;
    const follow = followRef.current;
    if (!root || !lead || !follow) return;

    const html = document.documentElement;
    const fine = window.matchMedia(QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canPopover = typeof root.showPopover === "function";
    if (canPopover) root.setAttribute("popover", "manual");

    let running = false; // listeners attached (a fine pointer is present)
    let started = false; // the first mouse move has happened
    let visible = false;
    let x = 0;
    let y = 0;
    let ox = 0;
    let oy = 0;
    let frame = 0;
    let last = 0;
    let recheck = false;

    const setFlag = (name: string, on: boolean) => {
      if (on) root.setAttribute(name, "");
      else root.removeAttribute(name);
    };

    const raise = () => {
      if (!canPopover) return;
      try {
        if (root.matches(":popover-open")) root.hidePopover();
        root.showPopover();
      } catch {
        /* not connected yet, or the browser refused: stays a fixed layer */
      }
    };

    const classify = (target: Element | null) => {
      setFlag("data-text", !!target?.closest(TEXT_FIELD));
      const hit = target?.closest(CLICKABLE);
      setFlag("data-hover", !!hit && !hit.closest('[aria-disabled="true"]'));
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = last ? Math.min(now - last, 64) : 16.667;
      last = now;

      lead.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      const a = reduce.matches ? 1 : 1 - Math.pow(1 - FOLLOW, dt / 16.667);
      ox += (x - ox) * a;
      oy += (y - oy) * a;
      const settled = Math.abs(x - ox) < 0.1 && Math.abs(y - oy) < 0.1;
      if (settled) {
        ox = x;
        oy = y;
      }
      follow.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;

      if (recheck) {
        recheck = false;
        classify(document.elementFromPoint(x, y));
      }

      if (!settled) frame = requestAnimationFrame(tick);
      else last = 0;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      setFlag("data-visible", true);
    };

    const hide = () => {
      visible = false;
      setFlag("data-visible", false);
      setFlag("data-press", false);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        // A touchscreen laptop: hand the screen back to the finger.
        hide();
        html.classList.remove("has-custom-cursor");
        return;
      }
      x = e.clientX;
      y = e.clientY;
      if (!started) {
        started = true;
        raise();
      }
      if (!visible) {
        // Arriving (first move, or back into the window): no glide in from
        // the last place it was seen.
        ox = x;
        oy = y;
        html.classList.add("has-custom-cursor");
        classify(e.target as Element);
        show();
      }
      schedule();
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "touch") classify(e.target as Element);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") setFlag("data-press", true);
    };

    const onUp = () => {
      setFlag("data-press", false);
      // A click can open or move things under a still pointer.
      recheck = true;
      schedule();
    };

    const onScroll = () => {
      if (!visible) return;
      recheck = true;
      schedule();
    };

    // relatedTarget is null when the pointer leaves the window (or enters
    // an iframe, which draws its own cursor).
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) hide();
    };

    const onBlur = () => setFlag("data-press", false);

    // A modal dialog opens in the top layer above us: step back on top.
    const dialogs = new MutationObserver((list) => {
      if (started && list.some((m) => m.target instanceof HTMLDialogElement && m.target.open)) raise();
    });

    const start = () => {
      if (running) return;
      running = true;
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerover", onOver, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      window.addEventListener("pointercancel", onUp, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true, capture: true });
      window.addEventListener("blur", onBlur);
      document.addEventListener("mouseout", onOut);
      dialogs.observe(html, { subtree: true, attributes: true, attributeFilter: ["open"] });
    };

    const stop = () => {
      if (!running) return;
      running = false;
      started = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("mouseout", onOut);
      dialogs.disconnect();
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      hide();
      html.classList.remove("has-custom-cursor");
      if (canPopover && root.matches(":popover-open")) root.hidePopover();
    };

    const onQuery = () => (fine.matches ? start() : stop());
    onQuery();
    fine.addEventListener("change", onQuery);

    return () => {
      fine.removeEventListener("change", onQuery);
      stop();
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      <div ref={followRef} className={styles.track}>
        <span className={styles.ring} />
      </div>
      <div ref={leadRef} className={styles.track}>
        <span className={styles.core} />
        <span className={styles.dot} />
      </div>
    </div>
  );
}
