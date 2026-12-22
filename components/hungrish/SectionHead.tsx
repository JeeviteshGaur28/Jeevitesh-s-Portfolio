import type { ReactNode } from "react";
import { Reveal } from "@/components/shipturtle/Reveal";
import s from "./Section.module.css";

// Section heading (ink) and optional intro (body, +250ms), centred by
// default as in most Figma sections.
export function SectionHead({
  id,
  title,
  intro,
  align = "center",
  className,
}: {
  /** id for the section's aria-labelledby */
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const cls = [s.head, align === "left" && s.headLeft, className].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      <Reveal as="h2" variant="ink" id={id} className={s.title}>
        {title}
      </Reveal>
      {intro && (
        <Reveal as="p" variant="body" className={s.intro}>
          {intro}
        </Reveal>
      )}
    </div>
  );
}
