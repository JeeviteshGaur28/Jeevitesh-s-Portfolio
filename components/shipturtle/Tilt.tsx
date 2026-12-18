"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { MOBILE_Y, TILT } from "@/lib/motion";
import { useIsMobile } from "./Reveal";

// "tilt": scroll-linked entrance for big showcase panels (hero laptop,
// after-dashboard, ...). As the panel enters, rotateX 18deg -> 0,
// scale 0.92 -> 1, y 60 -> 0, finishing when its top reaches 30% of the
// viewport. Follows the scroll both ways (not once), smoothed by a spring.
//
// The scroll target is the untransformed outer wrapper, so the tilt never
// feeds back into its own measurement. The outer wrapper also carries the
// perspective. Until JS has mounted (and always under reduced motion) the
// panel is rendered flat, so it reads fine without JS.

export function Tilt({ children, className, innerClassName }: { children: ReactNode; className?: string; innerClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mobile = useIsMobile();
  const [enabled, setEnabled] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: [...TILT.offset] });
  const p = useSpring(scrollYProgress, TILT.spring);
  const rotateX = useTransform(p, [0, 1], [mobile ? TILT.rotateXMobile : TILT.rotateX, 0]);
  const scale = useTransform(p, [0, 1], [TILT.scale, 1]);
  const y = useTransform(p, [0, 1], [mobile ? TILT.y * MOBILE_Y : TILT.y, 0]);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    p.jump(scrollYProgress.get()); // start at the current scroll position, no spring-in on load
    setEnabled(true);
  }, [p, scrollYProgress]);

  return (
    <div ref={ref} className={className} style={{ perspective: TILT.perspective }} data-tilt="">
      <motion.div className={innerClassName} style={enabled ? { rotateX, scale, y } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}
