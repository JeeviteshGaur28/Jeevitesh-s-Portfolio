import { CARD_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "./Reveal";
import styles from "./PerformSection.module.css";

// "So, how will it perform?" (Figma frame 2724:1282, 896 wide): intro, the
// test-plan table (Task / Counts as better when) and the measures chips.
// Text is copied verbatim from Figma. Below 768px the table becomes cards.
//
// Motion: heading "ink" -> intro "body" -> rows one by one (60ms) -> chips.

const TASKS = [
  { task: "Invite a seller, then say what happens next", better: "The owner names the next stage without opening help" },
  { task: "Add a seller yourself, then say what is left before they can sell", better: "All four setup tasks are named from the result screen" },
  { task: "Change what every new seller is asked", better: "The first click lands on Registration settings" },
  { task: "Close the tour, then reopen it", better: "One click to close; reopened from How it works" },
];

const MEASURES = ["Success without help", "Time on task", "First click", "Confidence, 1 to 5"];

export function PerformSection() {
  return (
    <section id="testing" className={styles.section} aria-labelledby="st-perform-title">
      <header className={styles.header}>
        <Reveal as="h2" variant="ink" id="st-perform-title" className={styles.heading}>
          So, how will it perform?
        </Reveal>
        <Reveal as="p" variant="body" className={styles.lead}>
          It hasn’t been tested with marketplace owners yet. This is the plan for the first round: five owners or staff
          who add sellers, 30 minutes each, on the original product and the prototype.
        </Reveal>
      </header>

      <div className={styles.table}>
        <Reveal variant="body" delay={CARD_ORDER.title} className={styles.headRow}>
          <div className={styles.rowInner}>
            <span>Task</span>
            <span>Counts as better when</span>
          </div>
        </Reveal>
        <RevealGroup stagger="inner" delay={CARD_ORDER.body} className={styles.rows}>
          {TASKS.map((t) => (
            <Reveal key={t.task} variant="row" className={styles.row}>
              <div className={styles.rowInner}>
                <span className={styles.task}>
                  {t.task}
                </span>
                <span className={styles.better}>
                  <span className={styles.cardLabel}>Counts as better when</span>
                  {t.better}
                </span>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>

      <RevealGroup as="ul" stagger="inner" delay={CARD_ORDER.inner} className={styles.measures} aria-label="Measured per task">
        <Reveal as="li" variant="row" className={styles.measuresLabel} aria-hidden>
          Measured per task:
        </Reveal>
        {MEASURES.map((m) => (
          <Reveal as="li" variant="row" key={m} className={styles.measure}>
            {m}
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
}
