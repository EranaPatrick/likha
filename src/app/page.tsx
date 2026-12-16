import { Suspense } from "react";
import Featured from "@/components/Featured";
import Feed from "@/components/Feed";

export default function Home() {
  return (
    <main>
      <Suspense fallback={null}>
        <Featured />
      </Suspense>
      <Feed />
    </main>
  );
}
