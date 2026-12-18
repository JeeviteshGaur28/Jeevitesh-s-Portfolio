"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useAnimationControls, type Variants } from "framer-motion";
import { EASE, KINDS, MOBILE_QUERY, STAGGER, VIEWPORT, adaptPose, adaptTime, type MotionKind } from "@/lib/motion";

// Scroll reveals for the ShipTurtle case study. All values live in
// lib/motion.ts; this file only wires them to framer-motion.
//
//   <Reveal variant="ink">        heading / title / label
//   <Reveal variant="body">       paragraph / chip / caption (+250ms by default)
//   <Reveal variant="card">       card, frame, tile
//   <RevealGroup>                 children stagger 90ms (cards, blocks)
//   <RevealGroup stagger="inner"> children stagger 60ms (rows, bars)
//
// Content is never hidden in the server HTML (initial={false}), so it
// reads fine if JS fails. After hydration only elements still below the
// viewport are set to their hidden pose, before paint, so nothing already
// on screen flickers. Under prefers-reduced-motion nothing is hidden.

export type RevealVariant = MotionKind;

// Reads the real value on the very first client render (not a "false"
// server snapshot): elements are armed with their hidden pose in a layout
// effect right after that render, so it must already use the mobile
// distances. Safe for hydration: it only changes animation values, never
// the rendered HTML.
export function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const on = () => setMobile(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return mobile;
}

// `delay` is left out entirely inside a group: an explicit delay (even 0)
// on a child overrides the parent's staggerChildren timing.
function variantsFor(kind: RevealVariant, mobile: boolean, delay?: number): Variants {
  const k = KINDS[kind];
  const transition = {
    duration: adaptTime(k.duration, mobile),
    ease: EASE,
    ...(delay !== undefined && { delay: adaptTime(delay, mobile) }),
  };
  return {
    hidden: adaptPose(k.hidden, mobile),
    visible: { ...adaptPose(k.shown, mobile), transition },
  };
}

const TAGS = {
  div: motion.div,
  section: motion.section,
  header: motion.header,
  p: motion.p,
  span: motion.span,
  h2: motion.h2,
  h3: motion.h3,
  ul: motion.ul,
  ol: motion.ol,
  dl: motion.dl,
  li: motion.li,
  figure: motion.figure,
  a: motion.a,
} as const;

type Tag = keyof typeof TAGS;

// True inside a RevealGroup: the group drives its children's variants.
const InGroup = createContext(false);

// Safety net for skipped reveals. whileInView only fires when an element
// actually intersects the viewport; a fast fling or an anchor jump can carry
// it from below the viewport to above it between two frames, and it would
// then stay hidden. Every armed (hidden) element is registered here; one
// shared, rAF-throttled scroll listener shows any that end up entirely
// above the viewport, instantly (it's off screen, so there's nothing to
// animate).
const pending = new Map<Element, () => void>();
let sweepFrame = 0;

function sweep() {
  sweepFrame = 0;
  pending.forEach((show, el) => {
    if (el.getBoundingClientRect().bottom <= 0) {
      pending.delete(el);
      show();
    }
  });
  if (!pending.size) window.removeEventListener("scroll", onScrollSweep);
}

function onScrollSweep() {
  if (!sweepFrame) sweepFrame = requestAnimationFrame(sweep);
}

function watchSkipped(el: Element, show: () => void) {
  if (!pending.size) window.addEventListener("scroll", onScrollSweep, { passive: true });
  pending.set(el, show);
}

function unwatchSkipped(el: Element | null) {
  if (el) pending.delete(el);
}

// Arms an element for its reveal: hide it (before paint) only if it hasn't
// been seen yet, i.e. it sits entirely below the viewport.
function useArm(skip: boolean) {
  const ref = useRef<HTMLElement>(null);
  const controls = useAnimationControls();
  useLayoutEffect(() => {
    const el = ref.current;
    if (skip || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top >= window.innerHeight) {
      controls.set("hidden");
      watchSkipped(el, () => controls.set("visible"));
    }
    return () => unwatchSkipped(el);
  }, [skip, controls]);
  // Revealed normally: no need to watch it any more.
  const onViewportEnter = () => unwatchSkipped(ref.current);
  return { ref, controls, onViewportEnter };
}

type RevealProps = {
  children?: ReactNode;
  variant?: RevealVariant;
  /** seconds; ignored inside a RevealGroup (the group staggers instead).
   *  Defaults to the kind's own delay (body: 0.25 after its title). */
  delay?: number;
  as?: Tag;
  className?: string;
  id?: string;
  "aria-hidden"?: boolean;
};

export function Reveal({ children, variant = "ink", delay, as = "div", className, ...rest }: RevealProps) {
  const inGroup = useContext(InGroup);
  const mobile = useIsMobile();
  const { ref, controls, onViewportEnter } = useArm(inGroup);
  const M = TAGS[as] as typeof motion.div;
  const style = variant === "bar" ? { originY: 1 } : undefined;

  if (inGroup) {
    return (
      <M ref={ref as never} className={className} style={style} variants={variantsFor(variant, mobile)} data-reveal={variant} {...rest}>
        {children}
      </M>
    );
  }

  return (
    <M
      ref={ref as never}
      className={className}
      style={style}
      variants={variantsFor(variant, mobile, delay ?? KINDS[variant].delay ?? 0)}
      data-reveal={variant}
      initial={false}
      animate={controls}
      whileInView="visible"
      viewport={VIEWPORT}
      onViewportEnter={onViewportEnter}
      {...rest}
    >
      {children}
    </M>
  );
}

type RevealGroupProps = {
  children: ReactNode;
  /** "group" = 90ms (cards, blocks), "inner" = 60ms (rows, bars) */
  stagger?: keyof typeof STAGGER;
  /** seconds before the first child starts */
  delay?: number;
  as?: Tag;
  className?: string;
  id?: string;
  "aria-label"?: string;
};

export function RevealGroup({ children, stagger = "group", delay = 0, as = "div", className, ...rest }: RevealGroupProps) {
  const mobile = useIsMobile();
  const { ref, controls, onViewportEnter } = useArm(false);
  const M = TAGS[as] as typeof motion.div;
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: adaptTime(STAGGER[stagger], mobile), delayChildren: adaptTime(delay, mobile) },
    },
  };

  return (
    <InGroup.Provider value={true}>
      <M
        ref={ref as never}
        className={className}
        variants={variants}
        data-reveal-group=""
        initial={false}
        animate={controls}
        whileInView="visible"
        viewport={VIEWPORT}
        onViewportEnter={onViewportEnter}
        {...rest}
      >
        {children}
      </M>
    </InGroup.Provider>
  );
}
