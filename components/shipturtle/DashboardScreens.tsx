import Image from "next/image";
import styles from "./ScrollWindow.module.css";

// The two dashboards shown in "In a nutshell", rebuilt as screens rather
// than flat screenshots.
//
// BEFORE is the original ShipTurtle admin, exported from Figma in two
// parts (sidebar 2762:1151, main content 2762:1153). In Figma the whole
// screen is 1890 × 2576: sidebar 325 × 1086 at x 0 (4px lower than the
// main column), main 1565 × 2576 at x 325. Both are sized as percentages
// of that 1890 width, so they scale together; the sidebar is sticky, so
// only the main content moves when the frame scrolls, like the real app.

export type ScreenId = "before" | "after";

export const SCREENS: Record<ScreenId, { title: string; label: string; alt: string }> = {
  before: {
    title: "Original dashboard",
    label: "Original dashboard, scrollable",
    alt: "The original ShipTurtle admin dashboard: a long sidebar menu, an onboarding video banner, setup links and rows of empty stat cards",
  },
  after: {
    title: "Redesigned dashboard",
    label: "Redesigned dashboard, scrollable",
    alt: "The redesigned ShipTurtle admin dashboard: sales and earnings figures, a Needs attention panel, sales trends, connected vendor stores, top vendors, top selling products, order trends and messages",
  },
};

// In the viewer the images load eagerly: it only renders after a tap, and
// lazy-loading inside the dialog left the main column blank for a moment.
export function DashboardScreen({ id, inViewer = false }: { id: ScreenId; inViewer?: boolean }) {
  if (id === "before") {
    return (
      <div className={styles.beforeScreen}>
        <div className={styles.beforeSidebar}>
          <Image
            src="/images/shipturtle/before-sidebar.webp"
            alt=""
            width={650}
            height={2172}
            loading={inViewer ? "eager" : "lazy"}
            sizes={inViewer ? "220px" : "(max-width: 959px) 18vw, 110px"}
          />
        </div>
        <div className={styles.beforeMain}>
          <Image
            src="/images/shipturtle/before-main.webp"
            alt={SCREENS.before.alt}
            width={3130}
            height={5152}
            loading={inViewer ? "eager" : "lazy"}
            sizes={inViewer ? "1100px" : "(max-width: 959px) 80vw, 500px"}
          />
        </div>
      </div>
    );
  }

  return (
    <Image
      src="/images/shipturtle/after-dashboard-full.webp"
      alt={SCREENS.after.alt}
      width={2000}
      height={2592}
      loading={inViewer ? "eager" : "lazy"}
      sizes={inViewer ? "1300px" : "(max-width: 959px) 92vw, 620px"}
      className={styles.afterImage}
    />
  );
}
