import { SECTION_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "@/components/shipturtle/Reveal";
import { SectionHead } from "./SectionHead";
import s from "./Section.module.css";
import styles from "./ResearchApproach.module.css";

// Figma 3121:7470 "Research approach": heading + intro, four big numbers
// with dark tags (3009:8760), and the published-evidence footnote
// (3095:451). Text is copied verbatim from Figma.

const STATS = [
  { n: "4", label: ["Student", "interviews"] },
  { n: "5", label: ["Apps", "reviewed"] },
  { n: "50", label: ["Students", "surveyed"] },
  { n: "66", label: ["Review signals", "coded"] },
];

export function ResearchApproach() {
  return (
    <section id="research" className={s.section} aria-labelledby="hg-research-title">
      <div className={s.inner}>
        <SectionHead
          id="hg-research-title"
          title="Research approach"
          intro="Exploratory research across student experiences, app reviews and published studies."
        />

        <RevealGroup as="ul" delay={SECTION_ORDER.media} className={styles.stats}>
          {STATS.map((stat) => (
            <Reveal as="li" variant="card" key={stat.n} className={styles.stat}>
              <span className={styles.number}>{stat.n}</span>
              <span className={styles.tag}>
                {stat.label[0]}
                <br />
                {stat.label[1]}
              </span>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal as="p" variant="body" className={styles.note}>
          <strong>*</strong>Published evidence: Boswell &amp; Kober (2016) found a moderate association between food
          cues/craving and eating or weight outcomes (r = .33; 45 reports, 3,292 participants). This does not establish
          that a pause prompt works.
        </Reveal>
      </div>
    </section>
  );
}
