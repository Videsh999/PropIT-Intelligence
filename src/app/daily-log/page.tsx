import type { Metadata } from "next";
import { DailyLogView } from "@/components/daily-log-view";

export const metadata: Metadata = {
  title: "Daily Log · PropIT Intelligence",
  description:
    "Day-to-day Hyderabad intelligence summaries, corridor movements, and verification notes.",
};

export default function DailyLogPage() {
  return <DailyLogView />;
}
