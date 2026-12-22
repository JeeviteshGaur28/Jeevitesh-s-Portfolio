import { SECTION_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "@/components/shipturtle/Reveal";
import styles from "./ProblemSolution.module.css";

// Figma 3126:7480 ("The problem" / "The solution"), connector lines
// 2982:4430–4433 and the Calm buddy 2982:4435 with its glow 2982:4434.
// Text is copied verbatim from Figma. On wide screens the blocks step
// down diagonally, joined to the buddy by two elbow lines; below 960 they
// stack, with a short vertical line above and below the buddy.
//
// Two small deviations from the frame: the left line starts 12 below the
// problem paragraph (in Figma it starts inside it and crosses the text),
// and the solution has the same 26 heading gap as the problem (0 in Figma).

export function ProblemSolution() {
  return (
    <section id="problem" className={styles.section} aria-labelledby="hg-problem-title">
      <div className={styles.inner}>
        <div className={styles.problem}>
          <Reveal as="h2" variant="ink" className={styles.heading}>
            <span id="hg-problem-title">The problem</span>
          </Reveal>
          <Reveal as="p" variant="body" className={styles.body}>
            Students described indecision before ordering: the same urge might come from hunger, boredom or routine.
            The issue isn&apos;t eating late. It&apos;s making a choice when the context is unclear.
          </Reveal>
        </div>

        <RevealGroup className={styles.band} delay={SECTION_ORDER.media} aria-hidden>
          <Reveal variant="fade" className={styles.lineIn}>
            {null}
          </Reveal>
          <Reveal variant="swell" className={styles.buddy}>
            <span className={styles.glow} />
            <img src="/images/hungrish/buddy-calm.svg" alt="" width={68} height={68} className={styles.buddyImg} />
          </Reveal>
          <Reveal variant="fade" className={styles.lineOut}>
            {null}
          </Reveal>
        </RevealGroup>

        <div className={styles.solution}>
          <Reveal as="h2" variant="ink" className={styles.heading}>
            The solution
          </Reveal>
          <Reveal as="p" variant="body" className={styles.body}>
            Hungrish is a proposed check-in inside delivery apps after 10 PM. It offers a possible explanation from
            confirmed check-ins. Students can confirm it, correct it, skip it or continue ordering.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
