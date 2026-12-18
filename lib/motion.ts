// Shared scroll-motion system for the ShipTurtle case study.
// Every section uses these values through components/shipturtle/Reveal.tsx
// and components/shipturtle/Tilt.tsx. The opening splash and the
// paper-plane flight have their own choreography and don't use this.
//
// Order inside a section:
//   heading (ink) -> intro (body, +250ms) -> cards (staggered 90ms)
//   -> each card's title (ink) -> its body -> its inner visual.
//
// Only opacity, transform and filter animate, so nothing shifts layout.

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Reveal when 20% of the element is in view, once. */
export const VIEWPORT = { once: true, amount: 0.2 } as const;

export const MOBILE_QUERY = "(max-width: 767.98px)";

/** Mobile: same system, y distances halved, durations (and delays) at 80%. */
export const MOBILE_Y = 0.5;
export const MOBILE_TIME = 0.8;

type Pose = Record<string, number | string>;
export type MotionKind = "ink" | "body" | "card" | "row" | "bar" | "pop" | "fade" | "swell";

export const KINDS: Record<MotionKind, { hidden: Pose; shown: Pose; duration: number; delay?: number }> = {
  /** Headings, card titles, labels: text sits in place, pale -> ink. */
  ink: { hidden: { opacity: 0.15, y: 12, filter: "blur(4px)" }, shown: { opacity: 1, y: 0, filter: "blur(0px)" }, duration: 0.7 },
  /** Paragraphs, chips, captions: follow their title by 250ms. */
  body: { hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 }, duration: 0.6, delay: 0.25 },
  /** White cards, image frames, tiles. */
  card: { hidden: { opacity: 0, y: 24, scale: 0.98 }, shown: { opacity: 1, y: 0, scale: 1 }, duration: 0.7 },
  /** Inner visual: list / table rows (staggered 60ms by their group). */
  row: { hidden: { opacity: 0, y: 8 }, shown: { opacity: 1, y: 0 }, duration: 0.45 },
  /** Inner visual: chart bars (transform-origin bottom). */
  bar: { hidden: { scaleY: 0 }, shown: { scaleY: 1 }, duration: 0.6 },
  /** Inner visual: the highlighted bar's label, last. */
  pop: { hidden: { opacity: 0, scale: 0.8 }, shown: { opacity: 1, scale: 1 }, duration: 0.4 },
  /** Big numerals and decorations. */
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 }, duration: 0.9 },
  /** "fade" plus a slight grow, for large shapes that hold content
   *  (the stacked problem circles on mobile). */
  swell: { hidden: { opacity: 0, scale: 0.96 }, shown: { opacity: 1, scale: 1 }, duration: 0.9 },
};

export const STAGGER = {
  /** grids and lists of cards / blocks */
  group: 0.09,
  /** rows and bars inside a visual */
  inner: 0.06,
};

/** Delays after a card starts, for the card's own content. */
export const CARD_ORDER = { title: 0.2, body: 0.45, inner: 0.65 };

/** Delays inside a section that has no card. */
export const SECTION_ORDER = { heading: 0, body: 0.25, media: 0.45 };

/** Scroll-linked showcase panels. */
export const TILT = {
  rotateX: 18,
  rotateXMobile: 10,
  scale: 0.92,
  y: 60,
  perspective: 1200,
  /** finishes when the element's top reaches 30% of the viewport */
  offset: ["start end", "start 0.3"] as const,
  spring: { stiffness: 100, damping: 30 },
};

/** Apply the mobile rules (y halved, times at 80%) to a pose / timing. */
export function adaptPose(pose: Pose, mobile: boolean): Pose {
  if (!mobile || typeof pose.y !== "number") return pose;
  return { ...pose, y: pose.y * MOBILE_Y };
}

export function adaptTime(seconds: number, mobile: boolean) {
  return mobile ? seconds * MOBILE_TIME : seconds;
}
