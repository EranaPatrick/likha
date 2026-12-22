import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function Account() {
  const session = await auth();
  const user = session?.user;

  if (!user) return <Link href="/login">Sign in</Link>;

  const first = (user.name ?? user.email ?? "").split(" ")[0];

  async function out() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <>
      <span>{first}</span>
      <form action={out}>
        <button type="submit">Sign out</button>
      </form>
    </>
  );
}
