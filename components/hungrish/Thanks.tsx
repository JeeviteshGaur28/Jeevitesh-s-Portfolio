import Image from "next/image";
import styles from "./Thanks.module.css";

/* Thanks (Figma 3136:454). SectionNav hides once this line reaches it. */

export function Thanks() {
  return (
    <div className={styles.thanks}>
      <p id="hg-thanks-title" className={styles.line}>
        Thanks for reading till the end!
        <Image src="/images/hungrish/buddy-wink.webp" alt="" width={112} height={112} sizes="56px" className={styles.buddy} />
      </p>
    </div>
  );
}
