"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getLikeState, sendInquiry, toggleLike } from "@/app/actions";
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
  const [asking, setAsking] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    setLikes(artwork.likes);
    setLiked(false);
    setAsking(false);
    setMessage("");
    setSent(false);
    setError("");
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

  function inquire() {
    if (signedIn === false) {
      router.push("/login");
      return;
    }
    setAsking(true);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    start(async () => {
      const r = await sendInquiry(artwork.id, message);
      if (!r.ok) {
        setError(r.error);
        return;
      }
      setSent(true);
      setAsking(false);
      setMessage("");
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
        <button type="button" className={styles.action} onClick={inquire}>
          Inquire
        </button>
      </div>
      {sent && <p className={styles.note}>Sent. The artist will see it in their inbox.</p>}
      {asking && (
        <form className={styles.inquiry} onSubmit={submit}>
          <label className={`${styles.label} caps`} htmlFor="inquiry-msg">
            Message to {artwork.artistName}
          </label>
          <textarea
            id="inquiry-msg"
            className={styles.textarea}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={1000}
            required
          />
          {error && <p className={styles.note}>{error}</p>}
          <div className={`${styles.actions} caps`}>
            <button type="submit" className={styles.action} disabled={pending}>
              Send
            </button>
            <button type="button" className={styles.action} onClick={() => setAsking(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
      {signedIn !== true && <p className={styles.note}>Sign in to like, follow or inquire.</p>}
    </aside>
  );
}
