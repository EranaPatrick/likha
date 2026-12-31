import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import Link from "next/link";
import { db } from "@/lib/db";
import { enableArtistProfile } from "@/app/actions";
import styles from "./page.module.css";

export const metadata = {
  title: "Account / Likha",
  robots: { index: false },
};

async function AccountBody() {
  const session = await auth();
  const uid = session?.user?.id;
  if (!uid) redirect("/login");

  const user = await db.user.findUnique({
    where: { id: uid },
    include: { artist: true },
  });
  if (!user) redirect("/login");

  async function becomeArtist() {
    "use server";
    await enableArtistProfile();
    redirect("/account");
  }

  return (
    <>
      <h1 className={`${styles.title} caps`}>Account</h1>

      <div className={styles.block}>
        <p className={`${styles.label} caps`}>Name</p>
        <p className={styles.value}>{user.name || "No name set"}</p>
      </div>

      <div className={styles.block}>
        <p className={`${styles.label} caps`}>Email</p>
        <p className={styles.value}>{user.email}</p>
      </div>

      <div className={styles.block}>
        <p className={`${styles.label} caps`}>Artist profile</p>
        {user.artist ? (
          <p className={styles.value}>
            <Link href={`/artists/${user.artist.slug}`}>View your page</Link>
            {" / "}
            <Link href="/upload">Upload work</Link>
          </p>
        ) : (
          <form action={becomeArtist}>
            <p className={styles.value}>
              Switch this on to show up in the artists list and upload work.
            </p>
            <button type="submit" className={`${styles.action} caps`}>
              [ ] I&apos;m an artist
            </button>
          </form>
        )}
      </div>
    </>
  );
}

export default function AccountPage() {
  return (
    <main className={styles.page}>
      <Suspense fallback={null}>
        <AccountBody />
      </Suspense>
    </main>
  );
}
