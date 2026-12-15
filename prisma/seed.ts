import { PrismaClient } from "@prisma/client";
import { artists, artworks } from "../src/data/artworks";

const db = new PrismaClient();

async function main() {
  for (const a of artists) {
    await db.artist.upsert({
      where: { slug: a.slug },
      update: { name: a.name, city: a.city, bio: a.bio },
      create: { slug: a.slug, name: a.name, city: a.city, bio: a.bio },
    });
  }

  for (const w of artworks) {
    const artist = await db.artist.findUniqueOrThrow({ where: { slug: w.artist } });
    const data = {
      title: w.title,
      medium: w.medium,
      size: w.size,
      description: w.description,
      year: w.year,
      price: w.price,
      width: w.width,
      height: w.height,
      image: w.image,
      featured: w.featured,
      likes: w.likes,
      artistId: artist.id,
    };
    await db.artwork.upsert({
      where: { slug: w.slug },
      update: data,
      create: { slug: w.slug, ...data },
    });
  }

  console.log(`seeded ${artists.length} artists, ${artworks.length} artworks`);
}

main().finally(() => db.$disconnect());
