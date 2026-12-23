import { Reveal, RevealGroup } from "@/components/shipturtle/Reveal";
import s from "./Section.module.css";
import styles from "./Quotes.module.css";

// Figma 3009:8119 "What students told me.": five glass quote cards,
// each tilted, over a faint three-person line drawing (3009:9032) that the
// section clips at its bottom edge. Quotes are verbatim from Figma.
// Wide screens keep the collage; below 960 the cards stack.

const QUOTES = [
  { text: "Like I just had lunch and my phone is full of food. So even then I get hungry.", who: "Participant 01" },
  { text: "Even though my stomach is full, my mind will still be hungry.", who: "Participant 04" },
  { text: "When I have less money and I still crave food. That's when I feel guilty.", who: "Participant 02" },
  { text: "Because I don't have a fixed time for dinner. So I eat heavy snacks.", who: "Participant 03" },
  { text: "I open Swiggy or Zomato and sit and then I watch it for half an hour.", who: "Participant 04" },
];

export function Quotes() {
  return (
    <section id="quotes" className={`${s.section} ${styles.section}`} aria-labelledby="hg-quotes-title">
      <div className={`${s.inner} ${styles.panel}`}>
        <img src="/images/hungrish/quotes-people.svg" alt="" width={911} height={497} loading="lazy" className={styles.people} />

        <Reveal as="h2" variant="ink" id="hg-quotes-title" className={`${s.title} ${styles.title}`}>
          What students told me.
        </Reveal>
        <Reveal as="p" variant="body" className={styles.arrow} aria-hidden>
          ↓
        </Reveal>

        <RevealGroup className={styles.stage}>
          {QUOTES.map((q, i) => (
            <Reveal as="figure" variant="card" key={q.text} className={`${styles.card} ${styles[`card${i + 1}`]}`}>
              <span className={styles.mark} aria-hidden="true">
                “
              </span>
              <blockquote className={styles.quote}>
                <p>{q.text}</p>
              </blockquote>
              <figcaption className={styles.who}>{q.who}</figcaption>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
