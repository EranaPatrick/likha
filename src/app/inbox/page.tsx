import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getInboxForUser } from "@/lib/queries";
import styles from "./page.module.css";

export const metadata = {
  title: "Inbox / Likha",
  robots: { index: false },
};

function when(d: Date) {
  return d.toISOString().slice(0, 10);
}

async function Inbox() {
  const session = await auth();
  const uid = session?.user?.id;
  if (!uid) redirect("/login");

  const items = await getInboxForUser(uid);

  return (
    <>
      <h1 className={`${styles.title} caps`}>Inbox [ {items.length} ]</h1>

      {items.length === 0 ? (
        <p className={styles.empty}>
          Nothing yet. Inquiries about your work will show up here.
        </p>
      ) : (
        <ul className={styles.list}>
          {items.map((i) => (
            <li key={i.id} className={styles.row}>
              <p className={`${styles.meta} caps`}>
                <span>{i.artwork.title}</span>
                <span>{when(i.createdAt)}</span>
              </p>
              <p className={styles.message}>{i.message}</p>
              <p className={`${styles.from} caps`}>
                From{" "}
                <a href={`mailto:${i.user.email}`}>
                  {i.user.name || i.user.email}
                </a>
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function InboxPage() {
  return (
    <main className={styles.page}>
      <Suspense fallback={null}>
        <Inbox />
      </Suspense>
    </main>
  );
}
