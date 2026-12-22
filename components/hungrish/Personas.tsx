"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/shipturtle/Reveal";
import { SectionHead } from "./SectionHead";
import s from "./Section.module.css";
import styles from "./Personas.module.css";

/*
  User personas (Figma 3121:7473), animation B.

  Collapsed: the three portrait cards from the case-study frame (Kabir,
  Aanya, Meera; 363x468 at 1440). Expanded: the content of the persona
  frames 2994:292 (Kabir), 2994:244 (Aanya) and 2994:340 (Meera): the card
  keeps its photo as a narrow portrait (286 in Figma) and a white details
  panel opens beside it, while the other two cards shrink to slim strips at
  the ends of the panel.

  Interaction
  - Mouse (≥960, hover + fine pointer): resting on a card or strip for 120ms
    opens it; leaving the panel for 120ms closes it. A click pins it open
    (hover then no longer switches) until it is closed.
  - The "+" is a real <button aria-expanded>. Opening with it moves focus to
    the "All personas" close pill; closing returns focus to the "+". Esc
    closes. On a strip the same button covers the whole strip.
  - Below 960 the cards stack and the details open below the photo as an
    accordion (one open at a time); the "+" turns into a "×".
  - Widths are explicit (container-query units), so the details panel is laid
    out once at its final width and only fades in: no text reflow while the
    cards resize. Reduced motion: the same states, without transitions.

  Content: verbatim from the Figma persona frames. The interview excerpt is a
  placeholder in Figma too ("[Add verified line from interview notes]"); it is
  shown as a marked placeholder until the designer adds a verified line.
*/

type Signal = { pct: string; label: string };
type Persona = {
  id: string;
  name: string;
  /** card context line (3121:7473) */
  card: string;
  /** expanded context line (2994:*) */
  context: string;
  photo: string;
  alt: string;
  situation: string;
  does: string;
  wants: string;
  frustrates: string;
  signals: Signal[];
  need: string;
};

const PERSONAS: Persona[] = [
  {
    id: "kabir",
    name: "Kabir, 22",
    card: "Routine-led · College student",
    context: "College student · Routine-led",
    photo: "/images/hungrish/persona-kabir.webp",
    alt: "Kabir, a student with glasses and a backpack, looking up with his phone in hand (stock photo)",
    situation: "At the end of a familiar evening routine, opening a delivery app may become automatic.",
    does: "May browse or order at the usual time, before checking what he feels.",
    wants: "Notice patterns without giving up the freedom to enjoy food.",
    frustrates: "Opening a separate app adds another step during the craving.",
    signals: [
      { pct: "34%", label: "named routine" },
      { pct: "24%", label: "named reward" },
      { pct: "50%", label: "felt satisfied after eating" },
    ],
    need: "An in-app prompt informed by confirmed check-ins that\u2019s easy to skip.",
  },
  {
    id: "aanya",
    name: "Aanya, 21",
    card: "Boredom-led · College student",
    context: "College student · Boredom-led",
    photo: "/images/hungrish/persona-aanya.webp",
    alt: "Aanya, a student in a blue top, chin on her hand, surrounded by question marks (stock photo)",
    situation: "Past midnight, she is in bed with her phone and a delivery app is a tap away.",
    does: "May scroll into an order before deciding whether she is actually hungry.",
    wants: "Understand the urge and make a choice she feels okay about.",
    frustrates: "Realising what prompted the order only after it is placed.",
    signals: [
      { pct: "36%", label: "named boredom" },
      { pct: "56%", label: "named late night" },
      { pct: "22%", label: "felt guilty after eating" },
    ],
    need: "A quiet check-in before ordering, with room to decide for herself.",
  },
  {
    id: "meera",
    name: "Meera, 20",
    card: "Stress-led · College student",
    context: "College student · Stress-led",
    photo: "/images/hungrish/persona-meera.webp",
    alt: "Meera, a student with a backpack and a tablet, looking up beside exclamation marks (stock photo)",
    situation: "After a demanding day, she may open a delivery app while feeling stressed.",
    does: "May reach for food for comfort and want to choose without pressure.",
    wants: "Take a brief moment to notice what she needs and decide what to do.",
    frustrates: "A judgemental or compulsory intervention could add more pressure.",
    signals: [
      { pct: "30%", label: "named stress" },
      { pct: "30%", label: "did not want help" },
      { pct: "36%", label: "were unsure about help" },
    ],
    need: "A gentle suggestion with an obvious exit and the option to order.",
  },
];

const INTENT_MS = 120;
const HOVER_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 960px)";
const ROW_QUERY = "(min-width: 960px)";

export function Personas() {
  const [open, setOpen] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const plusRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const canHover = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia(HOVER_QUERY);
    const sync = () => (canHover.current = mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The "+" sits in the summary, which is visibility:hidden while its card
  // is open; it can take focus only after the closed state has rendered.
  const focusPlus = useCallback((i: number) => {
    requestAnimationFrame(() => plusRefs.current[i]?.focus({ preventScroll: true }));
  }, []);

  // Esc closes whatever is open and puts focus back on its "+".
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const i = open;
      setOpen(null);
      setPinned(false);
      if (document.activeElement && closeRefs.current[i]?.contains(document.activeElement)) {
        focusPlus(i);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, focusPlus]);

  const later = useCallback((fn: () => void) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(fn, INTENT_MS);
  }, []);

  const onEnterCard = (i: number) => {
    if (!canHover.current || pinned) return;
    later(() => setOpen(i));
  };

  const onLeavePanel = () => {
    if (!canHover.current || pinned) {
      window.clearTimeout(timer.current);
      return;
    }
    later(() => setOpen(null));
  };

  const openFromButton = (i: number) => {
    window.clearTimeout(timer.current);
    const row = window.matchMedia(ROW_QUERY).matches;
    if (open === i && (pinned || !row)) {
      // Second click on the same "+" (accordion) closes it.
      setOpen(null);
      setPinned(false);
      return;
    }
    setOpen(i);
    setPinned(true);
    if (row) {
      // Focus the close pill once it is visible (it is visibility:hidden
      // until this card is open, so wait a frame).
      requestAnimationFrame(() => closeRefs.current[i]?.focus({ preventScroll: true }));
    }
  };

  const close = (i: number) => {
    window.clearTimeout(timer.current);
    setOpen(null);
    setPinned(false);
    focusPlus(i);
  };

  return (
    <section id="personas" className={s.section} aria-labelledby="personas-title">
      <div className={s.inner}>
        <SectionHead id="personas-title" title="User personas" className={styles.head} />
        <Reveal variant="card" delay={0.25}>
          <div
            className={styles.panel}
            data-open={open === null ? undefined : PERSONAS[open].id}
            onMouseLeave={onLeavePanel}
          >
            {PERSONAS.map((p, i) => {
              const state = open === null ? "rest" : open === i ? "open" : "strip";
              const detailsId = `persona-${p.id}-details`;
              return (
                <article
                  key={p.id}
                  className={styles.card}
                  data-state={state}
                  aria-labelledby={`persona-${p.id}-name`}
                  onMouseEnter={() => onEnterCard(i)}
                >
                  <div className={styles.photo}>
                    <Image
                      src={p.photo}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 959px) min(480px, 100vw), 363px"
                      className={styles.img}
                    />
                  </div>

                  <span className={styles.stripName} aria-hidden="true">
                    {p.name.split(",")[0]}
                  </span>

                  <div className={styles.summary}>
                    <div className={styles.who}>
                      <h3 id={`persona-${p.id}-name`} className={styles.name}>
                        {p.name}
                      </h3>
                      <p className={styles.cardContext}>{p.card}</p>
                    </div>
                    <button
                      type="button"
                      ref={(el) => {
                        plusRefs.current[i] = el;
                      }}
                      className={styles.plus}
                      aria-expanded={open === i}
                      aria-controls={detailsId}
                      aria-label={
                        open === i ? `Close ${p.name.split(",")[0]}'s profile` : `Show ${p.name.split(",")[0]}'s full profile`
                      }
                      onClick={() => openFromButton(i)}
                    >
                      <span className={styles.plusDisc} aria-hidden="true">
                        <svg viewBox="0 0 28 28" width="28" height="28" focusable="false">
                          <path d="M14 2v24M2 14h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                  </div>

                  <div id={detailsId} className={styles.details} role="region" aria-label={`${p.name.split(",")[0]}'s profile`}>
                    <div className={styles.detailsInner}>
                      <div className={styles.detailsBody}>
                      <div className={styles.identity}>
                        <div>
                          <p className={styles.bigName}>{p.name}</p>
                          <p className={styles.context}>{p.context}</p>
                        </div>
                        <button
                          type="button"
                          ref={(el) => {
                            closeRefs.current[i] = el;
                          }}
                          className={styles.closePill}
                          onClick={() => close(i)}
                        >
                          All personas <span aria-hidden="true">&minus;</span>
                        </button>
                      </div>

                      <dl className={styles.facts}>
                        <div>
                          <dt>Situation</dt>
                          <dd>{p.situation}</dd>
                        </div>
                        <div>
                          <dt>What they do</dt>
                          <dd>{p.does}</dd>
                        </div>
                        <div>
                          <dt>What they want</dt>
                          <dd>{p.wants}</dd>
                        </div>
                        <div>
                          <dt>What frustrates them</dt>
                          <dd>{p.frustrates}</dd>
                        </div>
                      </dl>

                      <div className={styles.evidence}>
                        <p className={styles.evidenceLabel}>Research signals · all survey respondents</p>
                        <ul className={styles.signals}>
                          {p.signals.map((sig) => (
                            <li key={sig.label}>
                              <span className={styles.pct}>{sig.pct}</span>
                              <span className={styles.sigLabel}>{sig.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={styles.need}>
                        <p className={styles.needLabel}>What Hungrish should offer</p>
                        <p className={styles.needText}>{p.need}</p>
                      </div>

                      {/* PLACEHOLDER (also in Figma): the designer will add a verified interview line. */}
                      <p className={styles.excerpt} data-placeholder="true">
                        Interview excerpt · [Add verified line from interview notes]
                      </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
        <Reveal as="p" variant="fade" delay={0.45} className={styles.note}>
          Fictional profiles · Stock photos for illustration only; models are not participants. Survey figures apply
          to all 50 respondents.
        </Reveal>
      </div>
    </section>
  );
}
