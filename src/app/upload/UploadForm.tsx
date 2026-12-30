"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { uploadArtwork } from "@/app/upload-action";
import styles from "./page.module.css";

export default function UploadForm() {
  const [state, action, pending] = useActionState(uploadArtwork, undefined);
  const [dims, setDims] = useState({ width: 0, height: 0 });

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setDims({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  if (state?.slug) {
    return (
      <p className={styles.done}>
        Uploaded. <Link href="/">See it in the feed</Link>
      </p>
    );
  }

  return (
    <form action={action} className={styles.form}>
      <label className={styles.field}>
        <span className="caps">Image</span>
        <input
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={onFile}
          required
        />
      </label>
      <input type="hidden" name="width" value={dims.width} />
      <input type="hidden" name="height" value={dims.height} />
      <label className={styles.field}>
        <span className="caps">Title</span>
        <input name="title" type="text" required />
      </label>
      <label className={styles.field}>
        <span className="caps">Medium</span>
        <input name="medium" type="text" placeholder="Oil on canvas" required />
      </label>
      <label className={styles.field}>
        <span className="caps">Size</span>
        <input name="size" type="text" placeholder="60 x 80 cm" required />
      </label>
      <label className={styles.field}>
        <span className="caps">Price (pesos)</span>
        <input name="price" type="number" min={0} step={1} required />
      </label>
      <label className={styles.field}>
        <span className="caps">Year</span>
        <input
          name="year"
          type="number"
          defaultValue={new Date().getFullYear()}
          required
        />
      </label>
      <label className={styles.field}>
        <span className="caps">Description</span>
        <textarea name="description" rows={4} />
      </label>

      {state?.error && <p className={styles.error}>{state.error}</p>}

      <div className={`${styles.actions} caps`}>
        <button type="submit" disabled={pending}>
          {pending ? "..." : "Upload"}
        </button>
      </div>
    </form>
  );
}
