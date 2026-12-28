import { CARD_ORDER } from "@/lib/motion";
import { Reveal, RevealGroup } from "./Reveal";
import { NextProject } from "./NextProject";
import styles from "./ClosingSections.module.css";

// "What I'd carry forward" (Figma 2701:899) and the "Thank you" footer
// (2701:914, full-width gradient white -> #FFDBD1 -> #FF6C4C). Text is
// copied verbatim from Figma; the footer links use the site's existing
// contact links (same as the home page footer).

const LESSONS = [
  {
    n: "1",
    title: "Name the destination, not the icon",
    body: "Most of the friction I found was vocabulary. Four findings trace back to labels that named an icon instead of where it leads.",
  },
  {
    n: "2",
    title: "Status and progress are different facts",
    body: "“Active” says an account exists. Owners also need to know whether a seller can sell, so the redesign shows both, separately.",
  },
  {
    n: "3",
    title: "An honest audit is a design tool",
    body: "Marking four findings as working kept the success messages, the name reuse and the live previews. Not everything needed redesigning.",
  },
];

export function CarryForwardSection() {
  return (
    <section id="learnings" className={styles.carry} aria-labelledby="st-carry-title">
      <Reveal as="h2" variant="ink" id="st-carry-title" className={styles.carryHeading}>
        What I’d carry forward
      </Reveal>
      <RevealGroup as="ol" className={styles.lessons}>
        {LESSONS.map((l) => (
          <Reveal as="li" variant="card" key={l.n} className={styles.lesson}>
            <span className={styles.lessonNumber} aria-hidden="true">
              {l.n}
            </span>
            <Reveal as="h3" variant="ink" delay={CARD_ORDER.title} className={styles.lessonTitle}>
              {l.title}
            </Reveal>
            <Reveal as="p" variant="body" delay={CARD_ORDER.body} className={styles.lessonBody}>
              {l.body}
            </Reveal>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
}

export function ThankYouFooter() {
  return (
    <footer className={styles.footer} aria-labelledby="st-thanks-title">
      <Reveal as="h2" variant="ink" id="st-thanks-title" className={styles.thanks}>
        Thank You
      </Reveal>
      {/* Right of "Thank You" on wide screens, under "for reading !!" on
          narrow ones (grid areas in the CSS). */}
      <Reveal variant="body" delay={0.2} className={styles.next}>
        <NextProject />
      </Reveal>
      <Reveal as="p" variant="body" className={styles.forReading}>
        for reading !!
      </Reveal>
      <RevealGroup as="ul" stagger="inner" delay={CARD_ORDER.body} className={styles.links} aria-label="Contact">
        <Reveal as="li" variant="row">
          <a href="mailto:jeeviteshgaur28@gmail.com">jeeviteshgaur28@gmail.com</a>
        </Reveal>
        <Reveal as="li" variant="row">
          <a href="https://www.linkedin.com/in/jeevitesh-gaur-452b84331" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </Reveal>
        <Reveal as="li" variant="row">
          <a href="https://www.behance.net/JeeviteshGaur_Design" target="_blank" rel="noopener noreferrer">
            Behance
          </a>
        </Reveal>
      </RevealGroup>
      {/* copyright row along the bottom edge (placement from the Hungrish
          footer, Figma 3137:7707) */}
      <div className={styles.legal}>
        <p>© Jeevitesh Gaur@2026</p>
        <p className={styles.tagline}>Designed through iterations, late nights and caffeine</p>
      </div>
    </footer>
  );
}
