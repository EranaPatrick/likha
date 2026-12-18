import type { MetadataRoute } from "next";
import { getArtistSlugsAndNames } from "@/lib/queries";

const base = "https://likha.example";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const artists = await getArtistSlugsAndNames();
  return [
    { url: base },
    { url: `${base}/artists` },
    { url: `${base}/about` },
    ...artists.map((a) => ({ url: `${base}/artists/${a.slug}` })),
  ];
}
