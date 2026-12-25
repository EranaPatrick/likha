"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getLikeState, toggleLike } from "@/app/actions";
import { formatPrice, type Artwork } from "@/lib/art";
import styles from "./DetailPanel.module.css";

export default function DetailPanel({
  artwork,
  onClose,
}: {
  artwork: Artwork;
  onClose: () => void;
}) {
  const router = useRouter();
  const [likes, setLikes] = useState(artwork.likes);
  const [liked, setLiked] = useState(false);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    let live = true;
    setLikes(artwork.likes);
    setLiked(false);
    getLikeState(artwork.id).then((s) => {
      if (!live) return;
      setSignedIn(s.signedIn);
      setLiked(s.liked);
      setLikes(s.likes);
    });
    return () => {
      live = false;
    };
  }, [artwork.id, artwork.likes]);

  function like() {
    if (signedIn === false) {
      router.push("/login");
      return;
    }
    start(async () => {
      const r = await toggleLike(artwork.id);
      if (!r) {
        router.push("/login");
        return;
      }
      setLiked(r.liked);
      setLikes(r.likes);
    });
  }

  return (
    <aside className={styles.panel} aria-label={artwork.title}>
      <button type="button" className={`${styles.close} caps`} onClick={onClose}>
        [ X ]
      </button>
      <h2 className={`${styles.title} caps`}>{artwork.title}</h2>
      <Link href={`/artists/${artwork.artist}`} className={`${styles.artist} caps`}>
        {artwork.artistName}
      </Link>
      <dl className={styles.facts}>
        <dt className="caps">Medium</dt>
        <dd>{artwork.medium}</dd>
        <dt className="caps">Size</dt>
        <dd>{artwork.size}</dd>
        <dt className="caps">Year</dt>
        <dd>{artwork.year}</dd>
        <dt className="caps">Price</dt>
        <dd>{formatPrice(artwork.price)}</dd>
      </dl>
      <p className={styles.desc}>{artwork.description}</p>
      <div className={`${styles.actions} caps`}>
        <button type="button" className={styles.action} onClick={like} disabled={pending}>
          {liked ? "Liked" : "Like"} [ {likes} ]
        </button>
        <button type="button" className={styles.action}>
          Follow {artwork.artistName}
        </button>
        <button type="button" className={styles.action}>
          Inquire
        </button>
      </div>
      {signedIn !== true && <p className={styles.note}>Sign in to like, follow or inquire.</p>}
    </aside>
  );
}
