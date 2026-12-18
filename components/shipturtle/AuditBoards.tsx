"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { EASE } from "@/lib/motion";
import { Reveal } from "./Reveal";
import styles from "./AuditSection.module.css";

// The three audit screenshots with their pins rebuilt as HTML, and the
// notes beside them. Pins and notes light each other:
//   - hover / keyboard focus on a note -> its pin highlights (and the
//     other pins on that screenshot dim to 40%); hover a pin -> its note
//   - touch: tapping a note (or a pin) keeps that pair lit until another
//     one is tapped, and scrolls the pin into view if it's off screen
// Pins draw in (clip-path from the top-left, 700ms, 120ms apart) when
// their screenshot is 35% in view; the notes follow (title "ink", line
// "body"). Reduced motion / no JS: everything is simply shown.
//
// Figma: frames 2693:660 / 2693:670 / 2693:681 (803 x 460, 803 x 460,
// 803 x 445). Pin boxes and number tabs are converted from Figma px to
// percentages of their screenshot, so they stay on the same spot at any
// size.

type Pin = { id: number; x: string; y: string; w: string; h: string; tabX: string; tabY: string; kind: "friction" | "works" };
type Note = { id: number; title: string; body: string };
type Board = {
  key: string;
  src: string;
  alt: string;
  size: [number, number];
  frame: [number, number];
  /** "cover" = Figma object-cover; otherwise explicit Figma crop */
  fit: "cover" | { top: string; height: string };
  imageFirst: boolean;
  pins: Pin[];
  notes: Note[];
};

const BOARDS: Board[] = [
  {
    key: "dashboard",
    src: "/images/shipturtle/audit-dashboard.webp",
    alt: "The original ShipTurtle dashboard: an onboarding video banner, a setup panel with its own scrollbar, stat cards and an icon-only sidebar",
    size: [1040, 596],
    frame: [803, 460],
    fit: "cover",
    imageFirst: true,
    pins: [
      { id: 1, x: "52.802%", y: "26.087%", w: "44.707%", h: "16.087%", tabX: "53.425%", tabY: "20.870%", kind: "friction" },
      { id: 2, x: "6.227%", y: "13.261%", w: "46.575%", h: "43.913%", tabX: "6.725%", tabY: "7.826%", kind: "friction" },
      { id: 3, x: "0.249%", y: "6.087%", w: "4.732%", h: "88.261%", tabX: "0.498%", tabY: "1.304%", kind: "friction" },
    ],
    notes: [
      { id: 1, title: "The starting point can sit out of view", body: "“Manage your vendors” lives inside a panel with its own scrollbar." },
      { id: 2, title: "The video takes the most attention", body: "An onboarding video outranks sales and daily tasks." },
      { id: 3, title: "Navigation relies on symbols", body: "Seventeen icons, no labels." },
    ],
  },
  {
    key: "add",
    src: "/images/shipturtle/audit-add-vendor.webp",
    alt: "The original Add new vendor window: a registration link, an invitation field and an eleven-field manual form in one window",
    size: [1040, 599],
    frame: [803, 460],
    fit: "cover",
    imageFirst: false,
    pins: [
      { id: 4, x: "24.907%", y: "9.565%", w: "51.997%", h: "6.057%", tabX: "22.167%", tabY: "5.652%", kind: "friction" },
      { id: 5, x: "20.299%", y: "0.870%", w: "59.153%", h: "25.217%", tabX: "16.314%", tabY: "0.870%", kind: "friction" },
      { id: 6, x: "24.035%", y: "27.174%", w: "51.308%", h: "11.304%", tabX: "19.427%", tabY: "31.087%", kind: "friction" },
    ],
    notes: [
      { id: 4, title: "The registration link has no explanation", body: "A URL with copy and open buttons, and no word on when to share it." },
      { id: 5, title: "Three methods share one window", body: "An invitation field and a full manual form, split by a small “OR”." },
      { id: 6, title: "Three names, no explanation", body: "Company, brand and store vendor name, with no hint of where each appears." },
    ],
  },
  {
    key: "list",
    src: "/images/shipturtle/audit-vendor-list.webp",
    alt: "The original Manage vendors list: Active status next to Not synced and zero products, small setup icons per row, and a green success message",
    size: [1040, 597],
    frame: [803, 445],
    fit: { top: "0.34%", height: "103.58%" },
    imageFirst: true,
    pins: [
      { id: 7, x: "87.671%", y: "40.899%", w: "9.465%", h: "5.169%", tabX: "84.309%", tabY: "41.573%", kind: "friction" },
      { id: 8, x: "86.924%", y: "60.225%", w: "10.212%", h: "6.292%", tabX: "83.313%", tabY: "62.022%", kind: "friction" },
      { id: 9, x: "54.421%", y: "0.899%", w: "45.455%", h: "8.090%", tabX: "54.296%", tabY: "-4.045%", kind: "works" },
    ],
    notes: [
      { id: 7, title: "“Active” does not mean ready to sell", body: "Active, Not synced and zero products sit side by side." },
      { id: 8, title: "Setup hides behind small icons", body: "Shipping and payouts open from a pencil, among four other icons." },
      { id: 9, title: "Works well: creation is acknowledged", body: "The green message confirms the account. It stays." },
    ],
  },
];

const area = (p: Pin) => parseFloat(p.w) * parseFloat(p.h);

const DRAW = {
  hidden: { clipPath: "inset(0% 100% 100% 0%)", transition: { duration: 0 } },
  shown: (i: number) => ({ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.7, ease: EASE, delay: i * 0.12 } }),
};
const TAB = {
  hidden: { opacity: 0, scale: 0.8, transition: { duration: 0 } },
  shown: (i: number) => ({ opacity: 1, scale: 1, transition: { duration: 0.35, ease: EASE, delay: i * 0.12 + 0.25 } }),
};

type Highlight = { hover: number | null; focus: number | null; pinned: number | null };

function useHighlight() {
  const [h, setH] = useState<Highlight>({ hover: null, focus: null, pinned: null });
  const active = h.hover ?? h.focus ?? h.pinned;
  return { active, setH };
}

function Frame({ board, active, onPin, register }: {
  board: Board;
  active: number | null;
  onPin: (id: number | null, touch: boolean) => void;
  register: (id: number, el: HTMLDivElement | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35, once: true });
  // "static" = shown without animation (server HTML, reduced motion, or
  // already on screen at load); "armed" = waiting below the fold.
  const [phase, setPhase] = useState<"static" | "armed">("static");

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ref.current && ref.current.getBoundingClientRect().top >= window.innerHeight) setPhase("armed");
  }, []);

  const state = phase === "static" || inView ? "shown" : "hidden";
  const [fw, fh] = board.frame;
  const hasActive = board.pins.some((p) => p.id === active);
  // Big boxes first so smaller pins inside them (4 inside 5) stay hoverable.
  const ordered = [...board.pins].sort((a, b) => area(b) - area(a));

  return (
    <div ref={ref} className={styles.frame} style={{ aspectRatio: `${fw} / ${fh}` }} data-spotlight={hasActive || undefined}>
      <div className={styles.imageWrap}>
        <img
          src={board.src}
          alt={board.alt}
          width={board.size[0]}
          height={board.size[1]}
          loading="lazy"
          className={board.fit === "cover" ? styles.imageCover : styles.imageCrop}
          style={board.fit === "cover" ? undefined : { top: board.fit.top, height: board.fit.height }}
        />
      </div>

      {ordered.map((p) => {
        const i = board.pins.indexOf(p); // draw order follows the numbers
        const on = p.id === active;
        const cls = `${styles.pin} ${p.kind === "works" ? styles.pinWorks : ""} ${on ? styles.isHot : ""}`;
        const handlers = {
          onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && onPin(p.id, false),
          onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && onPin(null, false),
          onPointerUp: (e: React.PointerEvent) => e.pointerType !== "mouse" && onPin(p.id, true),
        };
        return (
          <div key={p.id} className={cls} data-pin={p.id} aria-hidden="true">
            <motion.div
              ref={(el) => register(p.id, el)}
              className={styles.pinBox}
              style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
              variants={DRAW}
              custom={i}
              initial={false}
              animate={state}
              {...handlers}
            />
            <motion.div
              className={styles.pinTab}
              style={{ left: p.tabX, top: p.tabY }}
              variants={TAB}
              custom={i}
              initial={false}
              animate={state}
              {...handlers}
            >
              {p.id}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export function AuditBoards() {
  const { active, setH } = useHighlight();
  const pinEls = useRef(new Map<number, HTMLDivElement>());
  const register = useCallback((id: number, el: HTMLDivElement | null) => {
    if (el) pinEls.current.set(id, el);
    else pinEls.current.delete(id);
  }, []);

  // Touch: keep the pair lit, and bring the pin on screen if needed.
  const pinTouch = (id: number) => {
    setH((h) => ({ ...h, pinned: id }));
    const el = pinEls.current.get(id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    }
  };

  const onPin = (id: number | null, touch: boolean) => {
    if (touch && id !== null) setH((h) => ({ ...h, pinned: id }));
    else setH((h) => ({ ...h, hover: id }));
  };

  return (
    <>
      {BOARDS.map((board) => (
        <div key={board.key} className={`${styles.row} ${board.imageFirst ? styles.rowImageFirst : styles.rowImageLast}`}>
          <Reveal variant="card" className={styles.shot}>
            <Frame board={board} active={active} onPin={onPin} register={register} />
          </Reveal>

          <ol className={styles.findings} aria-label="Findings">
            {board.notes.map((n, i) => {
              const pin = board.pins.find((p) => p.id === n.id)!;
              const on = n.id === active;
              const delay = 0.5 + i * 0.12;
              return (
                <li
                  key={n.id}
                  tabIndex={0}
                  data-note={n.id}
                  className={`${styles.finding} ${pin.kind === "works" ? styles.positive : ""} ${on ? styles.isHot : ""}`}
                  aria-current={on ? "true" : undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setH((h) => ({ ...h, hover: n.id }))}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setH((h) => ({ ...h, hover: null }))}
                  onPointerUp={(e) => e.pointerType !== "mouse" && pinTouch(n.id)}
                  onFocus={() => setH((h) => ({ ...h, focus: n.id }))}
                  onBlur={() => setH((h) => ({ ...h, focus: null }))}
                >
                  <Reveal as="p" variant="ink" delay={delay} className={styles.findingHead}>
                    <span className={styles.findingNumber}>{n.id}</span>
                    <span className={styles.findingTitle}>{n.title}</span>
                  </Reveal>
                  <Reveal as="p" variant="body" delay={delay + 0.25} className={styles.findingBody}>
                    {n.body}
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </>
  );
}
