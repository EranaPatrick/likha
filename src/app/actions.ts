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

  const key = { userId_artworkId: { userId, artworkId } };
  const existing = await db.like.findUnique({ where: key });
  if (existing) await db.like.delete({ where: key });
  else await db.like.create({ data: { userId, artworkId } });

  const likes = await db.like.count({ where: { artworkId } });
  return { liked: !existing, likes };
}

export async function getLikeState(
  artworkId: string,
): Promise<{ signedIn: boolean; liked: boolean; likes: number }> {
  const session = await auth();
  const userId = session?.user?.id;
  const likes = await db.like.count({ where: { artworkId } });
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

export async function sendInquiry(
  artworkId: string,
  message: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { ok: false, error: "Sign in first." };

  const text = message.trim();
  if (text.length < 5) return { ok: false, error: "Write a bit more." };
  if (text.length > 1000) return { ok: false, error: "Too long, keep it under 1000." };

  const art = await db.artwork.findUnique({ where: { id: artworkId }, select: { id: true } });
  if (!art) return { ok: false, error: "Artwork not found." };

  await db.inquiry.create({ data: { userId, artworkId, message: text } });
  return { ok: true };
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function enableArtistProfile(): Promise<{ ok: boolean }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { ok: false };

  const user = await db.user.findUnique({
    where: { id: userId },
    include: { artist: true },
  });
  if (!user) return { ok: false };
  if (user.artist) return { ok: true };

  const name = user.name || user.email.split("@")[0];
  const base = slugify(name) || "artist";
  let slug = base;
  let n = 2;
  while (await db.artist.findUnique({ where: { slug } })) {
    slug = `${base}-${n++}`;
  }

  await db.artist.create({
    data: { slug, name, city: "", bio: "", userId },
  });
  return { ok: true };
}
