import type { Metadata } from "next";
import { CorridorsView } from "@/components/corridors-view";

export const metadata: Metadata = {
  title: "Corridors & Market Pulse · PropIT Intelligence",
  description:
    "Signal density, trend levels, and real estate impact across Hyderabad's six growth corridors.",
};

export default function CorridorsPage() {
  return <CorridorsView />;
}
