"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { scrollToY } from "./SmoothScroll";
import styles from "./SectionNav.module.css";

// Section index for the Hungrish case study. Copied from
// components/shipturtle/SectionNav.tsx (its SECTIONS, anchors and thanks id
// are hard-coded there) with Hungrish's sections, the Snapshot as the
// starting anchor, the "Thanks" line as the end, and --hg- styling.
//
// Section index for the case study.
//
// Dial (1280px and up, mouse / trackpad): a radio-tuner scale on the right
// half of a 520px circle whose centre sits off the left edge. Ticks every
// 3deg, a longer tick per section (16deg apart), and a fixed orange needle
// at 3 o'clock; the scale turns under the needle as the page scrolls, so
// the section being read sits at the needle.
//   Compact (default): ticks, needle and the label under it.
//   Hover / keyboard focus: every label fades in along the scale.
//   Wheel / trackpad over the dial turns the scale only (the page doesn't
//     move) to browse; the label under the needle highlights. Click or
//     Enter jumps there. Leaving the dial springs it back to the page.
// Pill (below 1280px, or touch): "↑↓ Section" at the bottom left; it opens
// a bottom sheet listing the sections.
//
// Both show once the Project Snapshot has scrolled away and hide when
// "Thank You" comes into view.

export const SECTIONS = [
  { id: "problem", label: "The problem" },
  { id: "research", label: "Research" },
  { id: "personas", label: "Personas" },
  { id: "insights", label: "Insights" },
  { id: "hmw", label: "How might we" },
  { id: "the-pause-moved", label: "The pause moved" },
  { id: "decisions", label: "Decisions" },
  { id: "screens", label: "Screens" },
  { id: "design-system", label: "Design system" },
  { id: "next-test", label: "Next test" },
  { id: "carry-forward", label: "Learnings" },
] as const;

const LAST = SECTIONS.length - 1;
const STEP = 16; // deg between sections
const R = 260; // 520px circle
const C = 220; // centre this far off the left edge -> scale at x 40 at 3 o'clock
const LABEL_R = R + 30; // labels sit just outside the section ticks
const SVG_PAD = 40;
const READ_AT = 0.35; // a section is current once its top passes 35% of the viewport
const JUMP_OFFSET = 96; // heading lands this far below the top after a jump
const WHEEL_PX_PER_SECTION = 120;

// Scale: minor ticks every 3deg, from a little before the first section to
// a little after the last, skipping spots where a section tick sits.
const MINOR_TICKS: number[] = [];
for (let a = -36; a <= LAST * STEP + 36; a += 3) {
  if (SECTIONS.some((_, i) => Math.abs(a - i * STEP) < 1.5)) continue;
  MINOR_TICKS.push(a);
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;
const pt = (deg: number, r: number) => {
  const t = (deg * Math.PI) / 180;
  return [round(R + SVG_PAD + r * Math.cos(t), 2), round(R + SVG_PAD + r * Math.sin(t), 2)] as const;
};

export function SectionNav() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(-1); // section in view (-1 = before the first)
  const [needle, setNeedle] = useState(-1); // section under the needle
  const [hovered, setHovered] = useState(-1);
  const [shown, setShown] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Dial position in sections (-1 .. 7). `target` follows the page, or the
  // wheel while browsing; the shown position springs after it.
  const target = useMotionValue(-1);
  const spring = useSpring(target, { stiffness: 220, damping: 28, mass: 0.6 }); // ~300ms settle
  const pos = reduced ? target : spring;
  const rot = useTransform(pos, (p) => round(-p * STEP, 3));
  useMotionValueEvent(pos, "change", (p) => setNeedle(p < -0.5 ? -1 : clamp(Math.round(p), 0, LAST)));

  const pagePos = useRef(-1);
  const browsing = useRef(false);
  const browsePos = useRef(0);

  const anchors = useRef<number[]>([]);
  const measure = useCallback(() => {
    const y = window.scrollY;
    const about = document.getElementById("snapshot");
    const tops = SECTIONS.map((s) => {
      const el = document.getElementById(s.id);
      return el ? el.getBoundingClientRect().top + y : Infinity;
    });
    anchors.current = [about ? about.getBoundingClientRect().top + y : 0, ...tops];
  }, []);

  const update = useCallback(() => {
    const a = anchors.current;
    if (!a.length) return;
    const vh = window.innerHeight;
    const line = window.scrollY + vh * READ_AT;

    // Continuous progress; the turn happens over the last 30% of a
    // section so the current label rests at the needle while it's read.
    let p = -1;
    if (line >= a[a.length - 1]) p = LAST;
    else if (line > a[0]) {
      for (let i = 0; i < a.length - 1; i++) {
        if (line < a[i + 1]) {
          p = i - 1 + smoothstep(0.7, 1, (line - a[i]) / (a[i + 1] - a[i]));
          break;
        }
      }
    }
    pagePos.current = p;
    if (!browsing.current) target.set(p);
    setActive(Math.round(p));

    const content = document.getElementById("content");
    const thanks = document.getElementById("hg-thanks-title");
    const past = content ? content.getBoundingClientRect().top <= 0 : false;
    // Hungrish: the closing sections are short, so the dial hides once the
    // thanks line passes mid-screen (ShipTurtle hides as it enters), which
    // keeps "Learnings" readable at the needle.
    const ended = thanks ? thanks.getBoundingClientRect().top < vh * 0.5 : false;
    // Steps aside while the screens ring is pinned: the ring fills the
    // window and its counter sits where the pill does on phones.
    const ring = document.querySelector<HTMLElement>('#screens[data-mode="ring"]')?.getBoundingClientRect();
    const pinned = !!ring && ring.top <= 1 && ring.bottom >= vh - 1;
    setShown(past && !ended && !pinned);
  }, [target]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
    };
    let timer = 0;
    const remeasure = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        measure();
        update();
      }, 150);
    };
    measure();
    update();
    target.jump(pagePos.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", remeasure);
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", remeasure);
      ro.disconnect();
    };
  }, [measure, update, target]);

  // Wheel / trackpad over the dial turns the scale only. Non-passive so
  // preventDefault stops the page from scrolling.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let snap = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!browsing.current) {
        browsing.current = true;
        browsePos.current = clamp(Math.round(target.get()), 0, LAST);
      }
      const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * 800 : e.deltaY;
      browsePos.current = clamp(browsePos.current + dy / WHEEL_PX_PER_SECTION, 0, LAST);
      target.set(browsePos.current);
      // settle on the nearest section once the wheel stops
      window.clearTimeout(snap);
      snap = window.setTimeout(() => {
        browsePos.current = Math.round(browsePos.current);
        target.set(browsePos.current);
      }, 140);
    };
    nav.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.clearTimeout(snap);
      nav.removeEventListener("wheel", onWheel);
    };
  }, [target]);

  const stopBrowsing = useCallback(() => {
    browsing.current = false;
    target.set(pagePos.current); // spring back to the section in view
  }, [target]);

  const go = useCallback(
    (id: string) => {
      const section = document.getElementById(id);
      if (!section) return;
      // data-nav-offset="0" (the pinned screens showcase): land on the
      // section's own top, where its pin starts
      const own = section.dataset.navOffset;
      const head = own !== undefined ? section : section.querySelector("h2") ?? section;
      // Ignore the heading's reveal offset (it may still be mid-animation).
      const tf = getComputedStyle(head).transform;
      const ty = tf && tf !== "none" ? new DOMMatrixReadOnly(tf).m42 : 0;
      const offset = own !== undefined ? Number(own) : JUMP_OFFSET;
      const top = head.getBoundingClientRect().top - ty + window.scrollY - offset;
      browsing.current = false;
      scrollToY(top, !!reduced); // through Lenis when it runs
      history.replaceState(null, "", `#${id}`);
    },
    [reduced]
  );

  const onLink = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    go(id);
  };

  const openSheet = () => {
    sheetRef.current?.showModal();
    setSheetOpen(true);
  };
  const closeSheet = () => sheetRef.current?.close();
  const pickFromSheet = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    closeSheet();
    requestAnimationFrame(() => go(id));
  };

  const hiddenProps = shown ? {} : { inert: "" as unknown as boolean, "aria-hidden": true };
  const current = active >= 0 ? SECTIONS[active] : null;

  return (
    <>
      {/* ---- Dial ---- */}
      <nav
        ref={navRef}
        className={styles.dial}
        data-lenis-prevent
        aria-label="Case study sections"
        data-shown={shown || undefined}
        data-expanded={expanded || undefined}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => {
          setExpanded(false);
          setHovered(-1);
          stopBrowsing();
        }}
        onFocus={() => setExpanded(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setExpanded(false);
            stopBrowsing();
          }
        }}
        {...hiddenProps}
      >
        {/* the scale: turns under the needle */}
        <motion.svg
          className={styles.scale}
          width={(R + SVG_PAD) * 2}
          height={(R + SVG_PAD) * 2}
          viewBox={`0 0 ${(R + SVG_PAD) * 2} ${(R + SVG_PAD) * 2}`}
          style={{ rotate: rot }}
          aria-hidden="true"
        >
          {MINOR_TICKS.map((a) => {
            const [x1, y1] = pt(a, R);
            const [x2, y2] = pt(a, R + 6);
            return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} className={styles.tickMinor} />;
          })}
          {SECTIONS.map((s, i) => {
            const on = i === needle;
            const [x1, y1] = pt(i * STEP, R);
            const [x2, y2] = pt(i * STEP, R + (on ? 18 : 12));
            return (
              <line
                key={s.id}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={styles.tickSection}
                data-on={on || undefined}
                data-hover={i === hovered || undefined}
              />
            );
          })}
        </motion.svg>

        {/* the needle: fixed at 3 o'clock */}
        <span className={styles.needle} aria-hidden="true" />

        <ol className={styles.items}>
          {SECTIONS.map((s, i) => (
            <DialItem
              key={s.id}
              index={i}
              label={s.label}
              href={`#${s.id}`}
              rot={rot}
              onNeedle={i === needle}
              isCurrent={i === active}
              onHover={(on) => setHovered(on ? i : -1)}
              onClick={onLink(s.id)}
            />
          ))}
        </ol>
      </nav>

      {/* ---- Pill + bottom sheet ---- */}
      <div className={styles.pillWrap} data-shown={shown || undefined} {...hiddenProps}>
        <button type="button" className={styles.pill} onClick={openSheet} aria-haspopup="dialog" aria-expanded={sheetOpen}>
          <span className={styles.pillArrows} aria-hidden="true">
            ↑↓
          </span>
          <span className={styles.pillText}>{current ? current.label : "Sections"}</span>
          <span className={styles.srOnly}>, open the list of case study sections</span>
        </button>
      </div>

      <dialog
        ref={sheetRef}
        className={styles.sheet}
        data-lenis-prevent
        aria-label="Case study sections"
        onClose={() => setSheetOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeSheet(); // tap on the backdrop
        }}
      >
        <div className={styles.sheetInner}>
          <div className={styles.sheetHead}>
            <p className={styles.sheetTitle}>Sections</p>
            <button type="button" className={styles.sheetClose} onClick={closeSheet} aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav aria-label="Case study sections">
            <ol className={styles.sheetList}>
              {SECTIONS.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={styles.sheetLink}
                    aria-current={i === active ? "true" : undefined}
                    onClick={pickFromSheet(s.id)}
                  >
                    <span className={styles.sheetNum}>{String(i + 1).padStart(2, "0")}</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </dialog>
    </>
  );
}

function DialItem({
  index,
  label,
  href,
  rot,
  onNeedle,
  isCurrent,
  onHover,
  onClick,
}: {
  index: number;
  label: string;
  href: string;
  rot: MotionValue<number>;
  onNeedle: boolean;
  isCurrent: boolean;
  onHover: (on: boolean) => void;
  onClick: (e: MouseEvent) => void;
}) {
  // Rounded so server and client render identical styles.
  const angle = useTransform(rot, (r) => index * STEP + r);
  const rad = useTransform(angle, (a) => (a * Math.PI) / 180);
  const x = useTransform(rad, (t) => round(LABEL_R * Math.cos(t) - C, 2));
  const y = useTransform(rad, (t) => round(LABEL_R * Math.sin(t), 2));
  const abs = useTransform(angle, (a) => round(Math.min(90, Math.abs(a)), 2));
  const cos = useTransform(rad, (t) => round(Math.cos(t), 4));
  const sin = useTransform(rad, (t) => round(Math.sin(t), 4));

  return (
    <motion.li
      className={styles.item}
      style={{ x, y, "--abs": abs, "--cos": cos, "--sin": sin } as unknown as CSSProperties}
      data-needle={onNeedle || undefined}
    >
      <a
        href={href}
        className={styles.label}
        aria-current={isCurrent ? "true" : undefined}
        onClick={onClick}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        onFocus={() => onHover(true)}
        onBlur={() => onHover(false)}
      >
        <span className={styles.labelText}>
          <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
          <span className={styles.name}>{label}</span>
        </span>
      </a>
    </motion.li>
  );
}
