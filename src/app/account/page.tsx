import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import styles from "./page.module.css";

export const metadata = {
  title: "Account / Likha",
  robots: { index: false },
};

async function AccountBody() {
  const session = await auth();
  const uid = session?.user?.id;
  if (!uid) redirect("/login");

  const user = await db.user.findUnique({ where: { id: uid } });
  if (!user) redirect("/login");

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
