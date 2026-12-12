import Link from "next/link";
import { artists, artworks } from "@/data/artworks";
import styles from "./page.module.css";

export const metadata = {
  title: "Artists / Likha",
  description: "Everyone who has work on Likha",
};

export default function ArtistsPage() {
  return (
    <main className={styles.page}>
      <h1 className={`${styles.title} caps`}>
        Artists [ {artists.length} ]
        <span className={styles.total}>{artworks.length} works</span>
      </h1>

      <ul className={styles.list}>
        {artists.map((a) => {
          const works = artworks.filter((w) => w.artist === a.slug);
          const count = works.length;
          const mediums = [...new Set(works.map((w) => w.medium))].join(" / ");
          return (
            <li key={a.slug} className={styles.row}>
              <Link href={`/artists/${a.slug}`} className={`${styles.name} caps`}>
                {a.name}
              </Link>
              <span className={`${styles.city} caps`}>
                {a.city}
                {mediums && <span className={styles.mediums}>{mediums}</span>}
              </span>
              <span className={`${styles.count} caps`}>[ {count} ]</span>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
