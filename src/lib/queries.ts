import { db } from "./db";
import type { Artwork } from "@/lib/art";

// same shape the ui already uses (artist = slug)
export async function getArtworks(): Promise<Artwork[]> {
  const rows = await db.artwork.findMany({
    include: {
      artist: { select: { slug: true, name: true, city: true } },
      _count: { select: { likedBy: true } },
    },
    orderBy: { year: "desc" },
  });
  return rows.map(({ artist, createdAt, artistId, _count, ...w }) => {
    void createdAt;
    void artistId;
    // likes = real rows in the Like table
    return {
      ...w,
      likes: _count.likedBy,
      artist: artist.slug,
      artistName: artist.name,
      artistCity: artist.city,
    };
  });
}

export async function getFeaturedArtworks(): Promise<Artwork[]> {
  const all = await getArtworks();
  return all.filter((a) => a.featured);
}

export async function getArtists() {
  return db.artist.findMany({
    orderBy: { name: "asc" },
    include: { artworks: { select: { medium: true } } },
  });
}

export async function getArtistBySlug(slug: string) {
  return db.artist.findUnique({ where: { slug } });
}

export async function getArtistSlugsAndNames() {
  return db.artist.findMany({
    orderBy: { name: "asc" },
    select: { slug: true, name: true },
  });
}

export async function getInboxForUser(userId: string) {
  return db.inquiry.findMany({
    where: { artwork: { artist: { userId } } },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      message: true,
      createdAt: true,
      user: { select: { name: true, email: true } },
      artwork: { select: { title: true, slug: true } },
    },
  });
}
