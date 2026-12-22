import type { ReactNode } from "react";
import { CARD_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "@/components/shipturtle/Reveal";
import styles from "./Snapshot.module.css";

// Figma 2982:4324 "Project Snapshot". Text is copied verbatim from Figma.
// Motion: card -> title (ink) -> fields (body, 60ms apart).

const CONTRIBUTION = [
  "Survey (50 students) and 4 interviews",
  "Competitor review analysis (5 apps)",
  "Research synthesis and insights",
  "Flows and information architecture",
  "UI design, characters and illustration",
  "Motion and design system",
];

const INTENT = [
  {
    title: "Support at the decision point",
    body: "A prompt inside the delivery app avoids asking students to open a separate app.",
  },
  {
    title: "A suggestion, not a verdict",
    body: "AI suggests a possible reason from confirmed check-ins. Students confirm, correct or skip.",
  },
  {
    title: "Eating remains a valid choice",
    body: "Wait, take a break or order. No calories, scores or streaks.",
  },
];

const TAGS = [
  "Mobile app",
  "UX research",
  "Behaviour design",
  "Wellbeing",
  "AI UX",
  "Onboarding",
  "Illustration",
  "Design system",
];

function Field({ label, big, children }: { label: string; big?: boolean; children: ReactNode }) {
  return (
    <Reveal variant="body" className={styles.field}>
      {/* "TAGS" is Onest Medium 16 in Figma while the other labels are 13 (intended) */}
      <dt className={big ? `${styles.label} ${styles.labelBig}` : styles.label}>{label}</dt>
      <dd className={styles.value}>{children}</dd>
    </Reveal>
  );
}

export function Snapshot() {
  return (
    <section id="snapshot" className={styles.wrap} aria-labelledby="hg-snapshot-title">
      <Reveal variant="card" className={styles.card}>
        <h2 id="hg-snapshot-title" className={styles.title}>
          <Reveal as="span" variant="ink" delay={CARD_ORDER.title} className={styles.titleText}>
            Project Snapshot
          </Reveal>
        </h2>
        <div className={styles.body}>
          <RevealGroup as="dl" stagger="inner" delay={CARD_ORDER.body} className={styles.column}>
            <Field label="PROJECT TYPE">Solo project</Field>
            <Field label="MY CONTRIBUTION">
              <ul className={styles.bullets}>
                {CONTRIBUTION.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Field>
            <Field label="PROJECT">Self-initiated · 2026</Field>
            <Field label="PLATFORM">Proposed iOS and Android experience inside delivery apps</Field>
            <Field label="STATUS">High-fidelity concept · not user-tested</Field>
          </RevealGroup>

          <RevealGroup as="dl" stagger="inner" delay={CARD_ORDER.body} className={styles.column}>
            <Field label="SUMMARY">
              An optional check-in at the point of ordering, helping students reflect on an urge and choose what
              happens next.
            </Field>
            <Field label="DESIGN INTENT">
              <ul className={styles.bullets}>
                {INTENT.map((item) => (
                  <li key={item.title}>
                    <strong className={styles.intentTitle}>{item.title}</strong>
                    <span className={styles.intentBody}>{item.body}</span>
                  </li>
                ))}
              </ul>
            </Field>
            <Field label="TAGS" big>
              <ul className={styles.tags}>
                {TAGS.map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </Field>
          </RevealGroup>
        </div>
      </Reveal>
    </section>
  );
}
