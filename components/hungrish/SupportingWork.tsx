import Image from "next/image";
import s from "./Section.module.css";
import styles from "./SupportingWork.module.css";

/*
  Explore the supporting work (Figma 3019:260). Card only, no animation:
  the designer will build the opened views and the motion later (overnight
  prompt). Until then the "+" is drawn but is not a button, so there is no
  control that does nothing. TODO(designer): make each card open its detail.

  Fix to the frame: the glass caption is fixed at 85px in Figma, so the
  two-line titles push the detail line out of it; here the caption grows.
*/

const CARDS = [
  {
    id: "competitor",
    title: "Competitor analysis",
    detail: "5 apps · 66 review signals",
    photo: "/images/hungrish/support-competitor.webp",
    alt: "Hands taking notes in a notebook beside a phone",
  },
  {
    id: "journey",
    title: "User journey map",
    detail: "From urge to decision",
    photo: "/images/hungrish/support-journey.webp",
    alt: "A person sticking notes on a wall",
  },
  {
    id: "ia",
    title: "Information architecture",
    detail: "Tonight · Week · Toolkit · You",
    photo: "/images/hungrish/support-ia.webp",
    alt: "A hand sketching wireframes and arrows on paper",
  },
];

export function SupportingWork() {
  return (
    <section id="supporting-work" className={s.section} aria-labelledby="supporting-work-title">
      <div className={s.inner}>
        <h2 id="supporting-work-title" className={`${s.title} ${styles.heading}`}>
          Explore the supporting work
        </h2>
        <ul className={styles.panel}>
          {CARDS.map((c) => (
            <li key={c.id} className={styles.card}>
              <div className={styles.photo}>
                <Image src={c.photo} alt={c.alt} fill sizes="(max-width: 959px) min(480px, 100vw), 361px" className={styles.img} />
              </div>
              <div className={styles.caption}>
                <div className={styles.text}>
                  <h3 className={styles.name}>{c.title}</h3>
                  <p className={styles.detail}>{c.detail}</p>
                </div>
                <span className={styles.plus} aria-hidden="true">
                  <svg viewBox="0 0 28 28" width="28" height="28" focusable="false">
                    <path d="M14 2v24M2 14h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
