import Link from "next/link";
import { auth, signOut } from "@/auth";
import { db } from "@/lib/db";

export default async function Account() {
  const session = await auth();
  const user = session?.user;

  if (!user) return <Link href="/login">Sign in</Link>;

  const artist = user.id
    ? await db.artist.findUnique({ where: { userId: user.id }, select: { id: true } })
    : null;

  const first = (user.name ?? user.email ?? "").split(" ")[0];

  async function out() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <>
      {artist && <Link href="/inbox">Inbox</Link>}
      <Link href="/account">{first}</Link>
      <form action={out}>
        <button type="submit">Sign out</button>
      </form>
    </>
  );
}
