import { Suspense } from "react";
import Featured from "@/components/Featured";
import Feed from "@/components/Feed";
import { getArtworks } from "@/lib/queries";

async function FeedData() {
  const artworks = await getArtworks();
  return <Feed artworks={artworks} />;
}

export default function Home() {
  return (
    <main>
      <Suspense fallback={null}>
        <Featured />
      </Suspense>
      <Suspense fallback={null}>
        <FeedData />
      </Suspense>
    </main>
  );
}
