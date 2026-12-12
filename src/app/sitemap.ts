import type { MetadataRoute } from "next";
import { artists } from "@/data/artworks";

const base = "https://likha.example";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base },
    { url: `${base}/artists` },
    { url: `${base}/about` },
    ...artists.map((a) => ({ url: `${base}/artists/${a.slug}` })),
  ];
}
