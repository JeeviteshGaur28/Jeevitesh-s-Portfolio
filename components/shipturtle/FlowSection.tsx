import { CARD_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "./Reveal";
import styles from "./FlowSection.module.css";

// Figma (frame 2657:436, y 5027-6149):
//   eyebrow 2687:570, question tile 2745:49 + glow 2745:55,
//   "Who this is for" 2687:574, squiggle 2687:603,
//   intro 2691:605 (lead + four steps), plus pattern 2691:656, "?" 2687:568.
// Text is copied verbatim from Figma.
//
// Motion (lib/motion.ts): eyebrow "ink" -> question tile "card" -> its
// question "ink" -> "Who this is for" "body"; then the lead "body" and
// ‘design process’ "ink", and the four steps staggered 90ms.

const STEPS = [
  { n: "1", title: "Audit the onboarding flow", body: "21 findings across three routes" },
  { n: "2", title: "Map the routes", body: "Invite, enter details yourself, shared registration form" },
  { n: "3", title: "Explore in low fidelity", body: "Two alternatives for each step" },
  { n: "4", title: "Build the system and prototype", body: "A design system and ten linked screens" },
];

export function FlowSection() {
  return (
    <section id="question" className={styles.section} aria-labelledby="st-flow-title">
      {/* Figma "Numeral" 2687:568: the big "?" beside the landing and the
          question tile. A decoration of this section, never clipped. */}
      <Reveal variant="fade" className={styles.numeral} aria-hidden>
        ?
      </Reveal>

      <div className={styles.pattern} aria-hidden="true">
        <img src="/images/shipturtle/hero-plus-pattern.png" alt="" />
      </div>

      <div className={styles.inner}>
        <Reveal as="h2" variant="ink" id="st-flow-title" className={styles.eyebrow}>
          I started with one flow and one question
        </Reveal>

        <div className={styles.question}>
          <span className={styles.glow} aria-hidden="true" />
          <Reveal variant="card" delay={0.15} className={styles.tile}>
            <Reveal as="p" variant="ink" delay={0.15 + CARD_ORDER.title} className={styles.questionText}>
              Can an owner invite a seller, finish setup and understand approval without confusion
            </Reveal>
          </Reveal>
        </div>

        <Reveal as="p" variant="body" delay={0.15 + CARD_ORDER.body} className={styles.audience}>
          <strong>Who this is for</strong>: the marketplace owner, or whoever on their team adds sellers. They&apos;re
          running a business, not learning software, so every extra decision costs them.
        </Reveal>

        <div className={styles.process}>
          <Reveal variant="fade" className={styles.squiggle} aria-hidden>
            <img src="/images/shipturtle/squiggle.svg" alt="" width={522} height={189} />
          </Reveal>

          <div className={styles.lead}>
            <Reveal as="p" variant="body" delay={0} className={styles.leadText}>
              From a test account to a clickable prototype in one week, through a simple four-step
            </Reveal>
            <Reveal as="p" variant="ink" delay={0.2} className={styles.leadAccent}>
              ‘design process’
            </Reveal>
          </div>

          <RevealGroup as="ol" delay={0.25} className={styles.steps}>
            {STEPS.map((s) => (
              <Reveal as="li" variant="body" key={s.n} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {s.n}
                </span>
                <span className={styles.stepText}>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <span className={styles.stepBody}>{s.body}</span>
                </span>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
