import type { DailySummary } from "@/lib/types";
import {
  FOLLOWED_BY_PROPIT_COUNT,
  TRACKED_X_ACCOUNTS_COUNT,
} from "@/data/watchlist";
import { intelligenceTopics } from "@/data/intelligence";

const breakingCount = intelligenceTopics.filter(
  (topic) => topic.trendLevel === "Breaking",
).length;
const highImpactCount = intelligenceTopics.filter(
  (topic) => topic.impactLevel === "High",
).length;

export const dailySummaries: DailySummary[] = [
  {
    date: "24 Dec 2026",
    dateIso: "2026-12-24",
    scanTimeIST: "24 Dec 2026, 4:25 PM IST",
    accountsFollowedCount: FOLLOWED_BY_PROPIT_COUNT,
    trackedAccountsCount: TRACKED_X_ACCOUNTS_COUNT,
    topicsCount: intelligenceTopics.length,
    breakingCount,
    highImpactCount,
    executiveSummary:
      "PropIT Intelligence closed 24 Dec 2026 with 11 clustered Hyderabad developments, including 2 Breaking signals and 8 High-Impact items. The live @propitIndia following list was synced at 4:25 PM IST and now covers 17 followed X accounts. South/Airport aerospace, Metro ownership, West Hyderabad price discovery, and South-West data-centre land demand remain the day's decision-critical threads.",
    keyMovements: [
      "Breaking: India–France ₹3.25 lakh crore Rafale talks keep Hyderabad as the proposed Final Assembly Line location; the deal is not yet formally signed.",
      "Breaking: Telangana completed the L&T takeover of Metro Phase-I, while Central clearance for the Phase-II DPR remains delayed.",
      "November residential registrations fell 27% YoY to 5,075, and West Hyderabad investor resale quotes such as My Home Sayuk have softened about 10%.",
      "Telangana Global Summit pledges of ₹9.70 lakh crore and a ~3 GW Chandanvelly–Hayathabad data-centre pipeline continue to concentrate industrial land demand.",
      "Hyderabad captured 47% of India's Q3 2026 GCC office leasing, showing commercial demand holding up while residential registrations cooled.",
      "SBI sanctioned a ₹4,000 crore GHMC loan for 20 H-CITY projects alongside flyover and road-widening works.",
      "HMDA is advancing a phased e-auction plan for 386 acres in Miyapur targeting up to ₹40,000 crore, with political pushback on amenities.",
      "@propitIndia following list synced: 17 live accounts, including 6 newly added sources pending first intelligence scan.",
    ],
    corridorHighlights: [
      {
        corridorId: "south-airport",
        corridorName: "South / Airport",
        highlight:
          "Rafale FAL positioning and the ₹2,700 crore airport research-hub MoU keep Shamshabad–Adibatla as the day's primary industrial and institutional catalyst.",
      },
      {
        corridorId: "west-it",
        corridorName: "West IT Corridor",
        highlight:
          "GCC leasing strength sits beside softer West Hyderabad resale quotes and the Trump Towers Kokapet groundbreaking set for 30 Jan 2027.",
      },
      {
        corridorId: "core-ghmc",
        corridorName: "Core GHMC",
        highlight:
          "Metro Phase-I state ownership, the SBI ₹4,000 crore civic loan, HYDRAA court scrutiny, and rare-earth manufacturing all moved citywide policy and infrastructure risk.",
      },
      {
        corridorId: "north-west",
        corridorName: "North-West",
        highlight:
          "The Miyapur 386-acre HMDA auction plan remains the land-price benchmark event, with timeline risk from amenity and political objections.",
      },
      {
        corridorId: "north-east",
        corridorName: "North-East",
        highlight:
          "Matrix Pharmacorp's ₹340 crore Genome Valley R&D centre supports life-sciences employment and rental demand outside the West IT belt.",
      },
      {
        corridorId: "outer-south-west",
        corridorName: "Outer South-West",
        highlight:
          "The Chandanvelly–Hayathabad ~3 GW data-centre pipeline continues to anchor hyperscale industrial land and power-infrastructure demand.",
      },
    ],
    actionTakeaways: [
      "Treat Rafale FAL and Metro Phase-II as high-impact but still contingent: monitor official closure and Central DPR approval before underwriting corridor premiums.",
      "Use the November registration dip and ~10% West Hyderabad resale softening as a negotiation window for end-users, while keeping GCC office demand as the medium-term housing support.",
      "Prioritise title and enforcement diligence near HYDRAA-sensitive parcels; the Lothukunta High Court outcome raises the value of documented process.",
      "Watch Miyapur auction phasing and amenity conditions before treating ₹40,000 crore as a locked land-price reset.",
      "Keep the 6 newly synced @propitIndia follows on a first-scan queue before promoting any of them into clustered topic sourcing.",
    ],
    verificationNotes: [
      "Intelligence topics last verified at 24 Dec 2026, 1:15 PM IST. Following-list sync verified at 24 Dec 2026, 4:25 PM IST.",
      "@propitIndia live profile showed following_count 17 at verification. The 17 handles in this desk match that following list.",
      "Follower counts for @IndianTechGuide, @SaiKris74425063, @CredaiHyderabad, @hrebofficial, @HREP_tweets, and @konnect_prop are marked Pending first scan.",
      "@rkproperties8 remains on the additional watchlist and is not followed by @propitIndia.",
      "@AdarAspire returned Not Found on X and is archived, not counted among the 18 active tracked X accounts.",
      "This desk remains read-only: research, discovery, verification, and clustering only.",
    ],
  },
];

export function getDailySummary(dateIso: string) {
  return dailySummaries.find((entry) => entry.dateIso === dateIso);
}

export function getLatestDailySummary() {
  return dailySummaries[0] ?? null;
}
