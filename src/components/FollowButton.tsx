"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getFollowState, toggleFollow } from "@/app/actions";
import styles from "./FollowButton.module.css";

export default function FollowButton({ artistId }: { artistId: string }) {
  const router = useRouter();
  const [following, setFollowing] = useState(false);
  const [pending, start] = useTransition();

  useEffect(() => {
    let live = true;
    getFollowState(artistId).then((s) => {
      if (live) setFollowing(s.following);
    });
    return () => {
      live = false;
    };
  }, [artistId]);

  function click() {
    start(async () => {
      const r = await toggleFollow(artistId);
      if (!r) {
        router.push("/login");
        return;
      }
      setFollowing(r.following);
    });
  }

  return (
    <button type="button" className={`${styles.btn} caps`} onClick={click} disabled={pending}>
      {following ? "Following" : "Follow"}
    </button>
  );
}
