import { CARD_ORDER } from "@/lib/motion";
import { Reveal } from "./Reveal";
import styles from "./SolutionsSection.module.css";

// "So, what did I make better?" (Figma header 2701:895) and the five
// solutions (frame 2727:1285, 1088 wide, at x 176). Each solution: a pale
// 560px numeral behind, the text block (420 wide, left on odd / right on
// even solutions), a "Solves" chip, then its screenshot(s). Text is copied
// verbatim from Figma. This section is the target of the hero's
// "See Final Screens" button.
//
// Motion: header "ink" -> "body"; per solution: numeral "fade" -> title
// "ink" -> body "body" -> chip -> screenshot(s) "card".

type Shot = { src: string; alt: string };
type Solution = {
  n: string;
  title: string;
  body: string;
  solves: string;
  side: "left" | "right";
  shots: Shot[];
};

const SOLUTIONS: Solution[] = [
  {
    n: "1",
    title: "Choose before you type",
    body: "Adding a vendor now opens on two labelled paths, “Send an invitation” and “Enter details yourself”, each with one sentence on who fills in what. The public registration link moves to Registration settings, where it is explained.",
    solves: "Problem 1 · Three ways in, all at once",
    side: "left",
    shots: [{ src: "/images/shipturtle/solution-add.webp", alt: "Redesigned Add a vendor screen with two cards: Invite the vendor, and Enter details yourself" }],
  },
  {
    n: "2",
    title: "Created is not the same as ready",
    body: "The result screen confirms the account, marks it “Setup incomplete” and lists what is left: shipping and warehouses, payout details, products and store connection, access and permissions, each with its own button.",
    solves: "Problem 2 · “Created” looked like “ready to sell”",
    side: "right",
    shots: [{ src: "/images/shipturtle/solution-created.webp", alt: "Vendor created screen marked Setup incomplete, listing the setup tasks that are left, each with its own button" }],
  },
  {
    n: "3",
    title: "An invitation is tracked on its own",
    body: "Sending an invitation leads to a page that says so, with three stages: invitation sent, registration submitted, application reviewed. The invitations list repeats the rule in plain words: an invitation sent does not mean approved.",
    solves: "Problem 2 · Invitations read as approval",
    side: "left",
    shots: [
      { src: "/images/shipturtle/solution-sent.webp", alt: "Invitation sent screen with three stages: invitation sent, registration submitted, review application" },
      { src: "/images/shipturtle/solution-invitations.webp", alt: "Vendor invitations list with a note that an invitation sent does not mean approved" },
    ],
  },
  {
    n: "4",
    title: "Every label says where it leads",
    body: "“Registration settings”, “How it works” and “Add vendor” replace “Vendor onboarding”, a gear and “Create vendor”. Tabs count what needs attention: approved, pending and invited sellers.",
    solves: "Problem 3 · Icons said what, not where",
    side: "right",
    shots: [{ src: "/images/shipturtle/solution-vendors.webp", alt: "Redesigned Manage vendors list with labelled buttons and Approved, Pending and Invited tabs with counts" }],
  },
  {
    n: "5",
    title: "Explain a field where it is filled in",
    body: "Company name, “the business name used for official records”. Brand name, “the name customers will see”. Store vendor name reuses the brand name unless changed. A note before the button says what happens next.",
    solves: "Problem 4 · Help missing where it was needed",
    side: "left",
    shots: [{ src: "/images/shipturtle/solution-business.webp", alt: "Business details form with a short explanation under each name field and a note before the button" }],
  },
];

// The clickable Figma prototype of the redesign; opens in a new tab.
const PROTOTYPE_HREF =
  "https://www.figma.com/proto/AkKsvT85SqudrfQggfKdWN/Shipturtle-UI-UX-design?node-id=2-5042&viewport=55%2C215%2C0.35&t=Kd59UPhgmJnQNgt4-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2%3A5042&page-id=2%3A1517";

export function SolutionsSection() {
  return (
    <section id="decisions" className={styles.section} aria-labelledby="st-solutions-title">
      <header className={styles.header}>
        <Reveal as="h2" variant="ink" id="st-solutions-title" className={styles.heading}>
          So, what did I make better?
        </Reveal>
        <Reveal as="p" variant="body" className={styles.lead}>
          Five decisions, each answering a problem above.
        </Reveal>
      </header>

      <div className={styles.list}>
        {SOLUTIONS.map((s, i) => (
          <article
            key={s.n}
            className={`${styles.solution} ${s.side === "right" ? styles.right : styles.left} ${s.shots.length > 1 ? styles.pair : ""}`}
            aria-labelledby={`st-solution-${s.n}`}
          >
            <Reveal variant="fade" className={styles.numeral} aria-hidden>
              {s.n}
            </Reveal>

            <div className={styles.text}>
              <Reveal as="h3" variant="ink" delay={CARD_ORDER.title} id={`st-solution-${s.n}`} className={styles.title}>
                {s.title}
              </Reveal>
              <Reveal as="p" variant="body" delay={CARD_ORDER.body} className={styles.body}>
                {s.body}
              </Reveal>
              <Reveal as="p" variant="body" delay={CARD_ORDER.body + 0.1} className={styles.chip}>
                <span className={styles.chipLabel}>Solves</span> {s.solves}
              </Reveal>
            </div>

            <div className={styles.shots}>
              {s.shots.map((shot, k) => (
                <Reveal key={shot.src} variant="card" delay={CARD_ORDER.inner + k * 0.09} className={styles.shot}>
                  <img src={shot.src} alt={shot.alt} width={1440} height={900} loading="lazy" />
                </Reveal>
              ))}
            </div>

            {i === SOLUTIONS.length - 1 && (
              <Reveal variant="body" delay={0.2} className={styles.ctaWrap}>
                <a href={PROTOTYPE_HREF} target="_blank" rel="noopener" className={styles.cta}>
                  <span>See Prototype !!</span>
                  <img src="/images/shipturtle/cta-arrow.svg" alt="" width={14} height={14} className={styles.ctaArrow} />
                </a>
              </Reveal>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
