import { Suspense } from "react";
import { IntelligenceFeed } from "@/components/intelligence-feed";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-line bg-elevated px-5 py-10 text-sm text-muted">
          Loading intelligence feed…
        </div>
      }
    >
      <IntelligenceFeed />
    </Suspense>
  );
}
