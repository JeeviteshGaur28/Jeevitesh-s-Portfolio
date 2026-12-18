import { CARD_ORDER } from "@/lib/motion";
import { Reveal } from "./Reveal";
import styles from "./ProcessSection.module.css";

// "Sketching the choice before the form" (Figma heading 2700:21, wireframe
// strips 2701:830 / 2701:831, squiggles 2701:834 / 2701:835). Text is
// copied verbatim from Figma.
//
// Motion: heading "ink" -> line "body" -> each wireframe strip "card";
// squiggles "fade". On phones the strips keep a readable size and scroll
// sideways inside their own frame.

const STRIPS = [
  {
    src: "/images/shipturtle/wireframes-add.webp",
    alt: "Low-fidelity wireframes of adding a vendor: a dashboard, a choose-your-path screen and a two-column form",
  },
  {
    src: "/images/shipturtle/wireframes-dashboards.webp",
    alt: "Low-fidelity wireframes of three dashboard alternatives with setup tasks and vendor lists",
  },
];

export function ProcessSection() {
  return (
    <section id="sketches" className={styles.section} aria-labelledby="st-process-title">
      <header className={styles.header}>
        <Reveal as="h2" variant="ink" id="st-process-title" className={styles.heading}>
          Sketching the choice before the form
        </Reveal>
        <Reveal as="p" variant="body" className={styles.lead}>
          Two sketches per step, and I kept the version that asked fewer questions up front.
        </Reveal>
      </header>

      <div className={styles.strips}>
        <Reveal variant="card" delay={CARD_ORDER.title} className={styles.strip}>
          <div className={styles.scroller} tabIndex={0} role="region" aria-label="Wireframes, adding a vendor">
            <img src={STRIPS[0].src} alt={STRIPS[0].alt} width={2400} height={478} loading="lazy" />
          </div>
        </Reveal>

        <div className={styles.squiggles} aria-hidden="true">
          <Reveal variant="fade" className={styles.squiggleLeft} aria-hidden>
            <img src="/images/shipturtle/squiggle-process-left.svg" alt="" width={546} height={70} />
          </Reveal>
          <Reveal variant="fade" delay={0.15} className={styles.squiggleRight} aria-hidden>
            <img src="/images/shipturtle/squiggle-process-right.svg" alt="" width={548} height={98} />
          </Reveal>
        </div>

        <Reveal variant="card" delay={CARD_ORDER.title} className={styles.strip}>
          <div className={styles.scroller} tabIndex={0} role="region" aria-label="Wireframes, dashboards">
            <img src={STRIPS[1].src} alt={STRIPS[1].alt} width={2400} height={478} loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
