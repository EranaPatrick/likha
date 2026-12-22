"use client";

import { useActionState, useState } from "react";
import { logIn, signUp } from "./actions";
import styles from "./page.module.css";

export default function AuthForm() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [inState, inAction, inPending] = useActionState(logIn, undefined);
  const [upState, upAction, upPending] = useActionState(signUp, undefined);

  const signingUp = mode === "up";
  const state = signingUp ? upState : inState;
  const pending = signingUp ? upPending : inPending;

  return (
    <form action={signingUp ? upAction : inAction} className={styles.form}>
      {signingUp && (
        <label className={styles.field}>
          <span className="caps">Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
      )}
      <label className={styles.field}>
        <span className="caps">Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className={styles.field}>
        <span className="caps">Password</span>
        <input
          name="password"
          type="password"
          autoComplete={signingUp ? "new-password" : "current-password"}
          minLength={signingUp ? 8 : undefined}
          required
        />
      </label>

      {state?.error && <p className={styles.error}>{state.error}</p>}

      <div className={`${styles.actions} caps`}>
        <button type="submit" disabled={pending}>
          {pending ? "..." : signingUp ? "Create account" : "Sign in"}
        </button>
        <button
          type="button"
          className={styles.switch}
          onClick={() => setMode(signingUp ? "in" : "up")}
        >
          {signingUp ? "I have an account" : "New here"}
        </button>
      </div>
    </form>
  );
}
