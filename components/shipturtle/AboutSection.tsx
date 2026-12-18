import { Reveal } from "./Reveal";
import styles from "./AboutSection.module.css";

// Figma 2683:53 ("SHIPTURTLE / About the Company") and 2683:57
// ("Vendor onboarding"). Text is copied verbatim from Figma.
// Motion (lib/motion.ts): eyebrow + headings "ink", paragraphs "body"
// (250ms after their heading), the closing statement after that.
export function AboutSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="st-about-title">
      <div className={styles.company}>
        <Reveal as="p" variant="ink" className={styles.eyebrow}>
          SHIPTURTLE
        </Reveal>
        <Reveal as="h2" variant="ink" className={styles.heading} id="st-about-title">
          About the Company
        </Reveal>
        <Reveal as="p" variant="body" className={styles.lead}>
          <a href="https://www.shipturtle.com/" target="_blank" rel="noopener noreferrer" className={styles.link}>
            ShipTurtle
          </a>{" "}
          is a multi-vendor marketplace SaaS platform and shipping-automation app best known as a Shopify-native app
          that helps merchants turn an online store into a B2C, B2B, C2C, rental, service, or hyperlocal marketplace.
        </Reveal>
      </div>

      <div className={styles.onboarding}>
        <Reveal as="h3" variant="ink" className={styles.accentHeading}>
          Vendor onboarding
        </Reveal>
        <Reveal as="p" variant="body" className={styles.body}>
          is how a ShipTurtle marketplace owner adds the sellers who list products in their store, either by inviting
          them or by entering their details themselves.
        </Reveal>
        <Reveal as="p" variant="body" delay={0.45} className={styles.statement}>
          The redesign makes the right way in obvious, shows what&apos;s left once an account is created, and says
          when a seller is ready to sell.
        </Reveal>
      </div>
    </section>
  );
}
