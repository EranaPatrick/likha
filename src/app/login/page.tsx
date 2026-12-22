import Link from "next/link";
import AuthForm from "./AuthForm";
import styles from "./page.module.css";

export const metadata = {
  title: "Sign in / Likha",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <main className={styles.page}>
      <h1 className={`${styles.title} caps`}>Sign in</h1>

      <div className={styles.body}>
        <p>
          You only need an account to like a piece, follow an artist or send
          an inquiry. Everything else is open.
        </p>
      </div>

      <AuthForm />

      <p className={`${styles.links} caps`}>
        <Link href="/">Back to the work</Link>
      </p>
    </main>
  );
}
