import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArtistWorks from "@/components/ArtistWorks";
import FollowButton from "@/components/FollowButton";
import {
  getArtistBySlug,
  getArtistSlugsAndNames,
  getArtworks,
} from "@/lib/queries";
import styles from "./page.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);
  if (!artist) return { title: "Likha" };
  return {
    title: `${artist.name} / Likha`,
    description: artist.bio,
  };
}

async function ArtistContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);
  if (!artist) notFound();

  const artists = await getArtistSlugsAndNames();
  const works = (await getArtworks()).filter((a) => a.artist === artist.slug);
  const i = artists.findIndex((a) => a.slug === artist.slug);
  const prev = artists[(i - 1 + artists.length) % artists.length];
  const next = artists[(i + 1) % artists.length];

  return (
    <>
      <header className={styles.head}>
        <h1 className={`${styles.name} caps`}>{artist.name}</h1>
        <p className={`${styles.meta} caps`}>
          {artist.city} / [ {works.length} ] {works.length === 1 ? "work" : "works"}
        </p>
        <p className={styles.bio}>{artist.bio}</p>
        <FollowButton artistId={artist.id} />
      </header>

      <ArtistWorks works={works} />

      <nav className={`${styles.pager} caps`}>
        <Link href={`/artists/${prev.slug}`}>[ &lt; ] {prev.name}</Link>
        <Link href={`/artists/${next.slug}`}>{next.name} [ &gt; ]</Link>
      </nav>
    </>
  );
}

export default function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className={styles.page}>
      <Suspense fallback={null}>
        <ArtistContent params={params} />
      </Suspense>
    </main>
  );
}
