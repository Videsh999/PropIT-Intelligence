import type { Metadata } from "next";
import { WatchlistView } from "@/components/watchlist-view";

export const metadata: Metadata = {
  title: "Watchlist & Sources · PropIT Intelligence",
  description:
    "Read-only watchlist of Hyderabad real estate accounts across X, Instagram, and LinkedIn.",
};

export default function WatchlistPage() {
  return <WatchlistView />;
}
