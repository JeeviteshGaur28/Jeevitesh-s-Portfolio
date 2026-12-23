import { BackToTop } from "../shipturtle/BackToTop";
import styles from "./HomeChrome.module.css";

// The home page's share of the case-study chrome: the shared back-to-top
// button, in the landing colours. Rendered outside ScaleStage in page.tsx
// (it is position: fixed). The header, with the page's navigation, is
// HomeHeader.tsx; the case studies' section dial is not used here.

export function HomeBackToTop() {
  return <BackToTop className={styles.top} />;
}
