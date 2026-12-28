import Image from "next/image";
import styles from "./Footer.module.css";
import { FooterNext } from "./FooterNext";

/*
  Footer (Figma 3137:7706): the meadow photo from the feature overview under
  a lavender-to-dusk veil, with the designer's name, role, location, links
  and "View next project". Copy fix from the designer: "connect !" ->
  "connect!".
*/

export function Footer() {
  return (
    <footer className={styles.wrap}>
      <div className={styles.footer}>
        <Image src="/images/hungrish/meadow.webp" alt="" fill sizes="(max-width: 1188px) 100vw, 1128px" className={styles.photo} />
        <div className={styles.veil} aria-hidden="true" />
        <div className={styles.content}>
          <div className={styles.id}>
            <p className={styles.name}>Jeevitesh Gaur</p>
            <p className={styles.role}>Interaction Designer · UI/UX Product Designer</p>
          </div>
          <p className={styles.about}>
            Currently based in Ahmedabad, India&rsquo;s Heritage City.
            <br />
            Always happy to connect!
          </p>
          <ul className={styles.links}>
            <li>
              <a href="mailto:jeeviteshgaur28@gmail.com">Email</a>
            </li>
            <li>
              <a href="https://www.behance.net/JeeviteshGaur_Design" target="_blank" rel="noopener noreferrer">
                Behance
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/jeevitesh-gaur-452b84331" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
          <div className={styles.cta}>
            <FooterNext />
          </div>
        </div>
        {/* Figma 3137:7707: along the card's bottom edge */}
        <div className={styles.legal}>
          <p className={styles.copy}>© Jeevitesh Gaur@2026</p>
          <p className={styles.tagline}>Designed through iterations, late nights and caffeine</p>
        </div>
      </div>
    </footer>
  );
}
