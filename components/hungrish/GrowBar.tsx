"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE, KINDS, adaptTime } from "@/lib/motion";
import { useIsMobile } from "@/components/shipturtle/Reveal";

// A horizontal bar that grows from the left. It has no trigger of its own:
// placed inside a <Reveal>/<RevealGroup>, it follows that reveal's
// hidden/visible state (framer-motion passes variants down), so it is
// visible in the server HTML and under reduced motion like every reveal.
// Uses the "bar" kind's timing from lib/motion.ts on the x axis.
// Decorative unless `label` is given (then it is announced as an image).
export function GrowBar({
  className,
  style,
  label,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  label?: string;
  children?: ReactNode;
}) {
  const mobile = useIsMobile();
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <motion.span
      {...a11y}
      className={className}
      style={{ ...style, originX: 0 }}
      variants={{
        hidden: { scaleX: 0 },
        visible: { scaleX: 1, transition: { duration: adaptTime(KINDS.bar.duration, mobile), ease: EASE } },
      }}
    >
      {children}
    </motion.span>
  );
}
