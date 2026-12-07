"use client";

import styles from "./Footer.module.css";

export default function BackToTop() {
  function up() {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  }
  return (
    <button type="button" className={`caps ${styles.link} ${styles.topBtn}`} onClick={up}>
      Top
    </button>
  );
}
