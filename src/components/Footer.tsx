import Link from "next/link";
import BackToTop from "./BackToTop";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className="caps">Likha</span>
      <span className={styles.note}>Art by independent artists [ 2026 ]</span>
      <span className={styles.links}>
        <Link href="/" className={`caps ${styles.link}`}>
          Work
        </Link>
        <Link href="/artists" className={`caps ${styles.link}`}>
          Artists
        </Link>
        <Link href="/about" className={`caps ${styles.link}`}>
          About
        </Link>
        <Link href="/login" className={`caps ${styles.link}`}>
          Sign in
        </Link>
        <BackToTop />
      </span>
    </footer>
  );
}
