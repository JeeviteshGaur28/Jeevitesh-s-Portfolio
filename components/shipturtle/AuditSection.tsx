import { SECTION_ORDER } from "@/lib/motion";
import { AuditBoards } from "./AuditBoards";
import { Reveal, RevealGroup } from "./Reveal";
import styles from "./AuditSection.module.css";

// "Where ShipTurtle's onboarding stood..." (Figma frame 2657:436,
// y 6107-8184): heading + intro 2687:595, method chips 2691:654,
// footnote 2693:658, then the audit frame 2694:753: three screenshots with
// their pins rebuilt as HTML, linked to the notes beside them (see
// AuditBoards). Text is copied verbatim from Figma.
//
// Motion (lib/motion.ts): heading "ink" -> intro "body" -> chips (90ms
// stagger) -> footnote; then each board (pins draw in, notes follow).

const METHODS = ["Navigation and usability review", "Visual hierarchy & layout review", "Heuristic evaluation", "Task walkthrough"];

export function AuditSection() {
  return (
    <section id="audit" className={styles.section} aria-labelledby="st-audit-title">
      <header className={styles.header}>
        <Reveal as="h2" variant="ink" id="st-audit-title" className={styles.heading}>
          Where ShipTurtle&apos;s onboarding stood...
        </Reveal>
        <Reveal as="p" variant="body" className={styles.intro}>
          A walkthrough of the test account of the product, screen by screen, plus a pass on visual hierarchy
          <strong>. 21 findings: 16 possible friction</strong>, 4 that already work well, 1 that needs checking.{" "}
          <strong>The key ones are pinned below.</strong>
        </Reveal>
      </header>

      <RevealGroup as="ul" delay={SECTION_ORDER.media} className={styles.methods} aria-label="Audit methods">
        {METHODS.map((m) => (
          <Reveal as="li" variant="body" key={m} className={styles.method}>
            {m}
          </Reveal>
        ))}
      </RevealGroup>

      <div className={styles.body}>
        <Reveal as="p" variant="body" delay={0} className={styles.note}>
          *Here&apos;s the starting point: ShipTurtle&apos;s test account, seeded with a few real records so every
          onboarding flow could be audited.
        </Reveal>

        <AuditBoards />
      </div>
    </section>
  );
}
