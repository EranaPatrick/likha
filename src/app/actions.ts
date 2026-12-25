"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";

// returns the new state, or null if not signed in
export async function toggleLike(
  artworkId: string,
): Promise<{ liked: boolean; likes: number } | null> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return null;

  const existing = await db.like.findUnique({
    where: { userId_artworkId: { userId, artworkId } },
  });

  if (existing) {
    await db.like.delete({ where: { userId_artworkId: { userId, artworkId } } });
    const a = await db.artwork.update({
      where: { id: artworkId },
      data: { likes: { decrement: 1 } },
      select: { likes: true },
    });
    return { liked: false, likes: Math.max(0, a.likes) };
  }

  await db.like.create({ data: { userId, artworkId } });
  const a = await db.artwork.update({
    where: { id: artworkId },
    data: { likes: { increment: 1 } },
    select: { likes: true },
  });
  return { liked: true, likes: a.likes };
}
