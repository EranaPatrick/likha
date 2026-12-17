import { db } from "./db";
import type { Artwork } from "@/data/artworks";

// same shape the ui already uses (artist = slug)
export async function getArtworks(): Promise<Artwork[]> {
  const rows = await db.artwork.findMany({
    include: { artist: { select: { slug: true } } },
    orderBy: { year: "desc" },
  });
  return rows.map(({ artist, createdAt, artistId, ...w }) => {
    void createdAt;
    void artistId;
    return { ...w, artist: artist.slug };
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
