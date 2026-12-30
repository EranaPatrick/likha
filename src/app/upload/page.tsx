import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import UploadForm from "./UploadForm";
import styles from "./page.module.css";

export const metadata = {
  title: "Upload / Likha",
  robots: { index: false },
};

async function Body() {
  const session = await auth();
  const uid = session?.user?.id;
  if (!uid) redirect("/login");
  const artist = await db.artist.findUnique({ where: { userId: uid } });
  if (!artist) redirect("/account");
  return <UploadForm />;
}

export default function UploadPage() {
  return (
    <main className={styles.page}>
      <h1 className={`${styles.title} caps`}>Upload work</h1>
      <Suspense fallback={null}>
        <Body />
      </Suspense>
    </main>
  );
}
