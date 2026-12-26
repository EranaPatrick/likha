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

export async function getLikeState(
  artworkId: string,
): Promise<{ signedIn: boolean; liked: boolean; likes: number }> {
  const session = await auth();
  const userId = session?.user?.id;
  const a = await db.artwork.findUnique({ where: { id: artworkId }, select: { likes: true } });
  const likes = a?.likes ?? 0;
  if (!userId) return { signedIn: false, liked: false, likes };
  const row = await db.like.findUnique({
    where: { userId_artworkId: { userId, artworkId } },
  });
  return { signedIn: true, liked: !!row, likes };
}

export async function toggleFollow(
  artistId: string,
): Promise<{ following: boolean } | null> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return null;

  const key = { userId_artistId: { userId, artistId } };
  const existing = await db.follow.findUnique({ where: key });
  if (existing) {
    await db.follow.delete({ where: key });
    return { following: false };
  }
  await db.follow.create({ data: { userId, artistId } });
  return { following: true };
}

export async function getFollowState(
  artistId: string,
): Promise<{ signedIn: boolean; following: boolean }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { signedIn: false, following: false };
  const row = await db.follow.findUnique({
    where: { userId_artistId: { userId, artistId } },
  });
  return { signedIn: true, following: !!row };
}
