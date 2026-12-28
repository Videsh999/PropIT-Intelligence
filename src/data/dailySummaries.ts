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
    date: "28 Dec 2026",
    dateIso: "2026-12-28",
    scanTimeIST: "28 Dec 2026, 9:35 AM IST",
    accountsFollowedCount: FOLLOWED_BY_PROPIT_COUNT,
    trackedAccountsCount: TRACKED_X_ACCOUNTS_COUNT,
    topicsCount: intelligenceTopics.length,
    breakingCount,
    highImpactCount,
    executiveSummary:
      "PropIT Intelligence completed the 28 Dec 2026 scan at 9:35 AM IST. @propitIndia still follows 17 accounts, with none newly followed since 27 Dec 2026. There were no breaking approvals or new policy decisions in the window. One new Medium-trend topic was added: PropEquity's Q4 2026 data showing Hyderabad housing sales down 3% YoY to 13,498 units, against an 8% national fall. One topic was updated in place: Amgen's Hyderabad footprint reaching about 8.14 lakh sq ft, reported as the city's largest life sciences GCC. Routine project ads, promotional posts and non-Hyderabad national news were filtered out.",
    keyMovements: [
      "@propitIndia still follows 17 accounts; none were newly followed since 27 Dec 2026.",
      "No breaking approvals or new policy decisions landed in the 27 Dec ~9:20 AM IST to 28 Dec ~9:20 AM IST window.",
      "Medium (new): PropEquity Q4 2026 — Hyderabad sales -3% YoY to 13,498 units (from 13,901); top 9 cities -8% to 1,02,818; new supply -16% to 95,008 (credibly reported).",
      "Update: Amgen's total Hyderabad footprint is reported at about 8.14 lakh sq ft (about 5 lakh at RMZ Spire plus 3.14 lakh at WeWork Phoenix Equinox), overtaking Novartis (about 8 lakh) as the largest life sciences GCC. This comes from social analysis and is not officially confirmed.",
      "Watch (continuing, log only): Section 22-A prohibited-list impasse. On 27 Dec, BRS leader T. Harish Rao alleged delays in delisting DTCP-approved plots in a Sangareddy layout (Deccan Chronicle: https://www.deccanchronicle.com/southern-states/telangana/harish-rao-questions-delays-in-delisting-dtcp-approved-plots-from-22-a-list-2017861). Realtors sought a time-bound resolution (The Hindu, 22 Dec: https://www.thehindu.com/news/national/telangana/property-owners-await-relief-from-section-22-a-restrictions-realtors-seek-time-bound-resolution/article71845105.ece). No new government decision.",
      "Continuing (log only): Telangana's year-end report claims 10.7% growth and ₹9.7 lakh crore in investment proposals (Deccan Chronicle, 27 Dec: https://www.deccanchronicle.com/southern-states/telangana/telangana-government-claims-107-growth-rs-97-lakh-crore-investment-proposals-2017834). This continues the Global Summit topic. CM's line that Future City road connectivity will be done in 3 months was recirculated by @HydUrbanRealty (https://x.com/HydUrbanRealty/status/2137119418832617963).",
      "Filtered (no new topics): Osman Nagar–Gopanapally project launch promotions (DSR Altitudes, Raghava Wave, Radhey Skyverse), Propgo listing ads, Trump Towers Kokapet listing posts, recirculated NH-65 and Budvel trumpet interchange posts, and non-Hyderabad national news.",
    ],
    corridorHighlights: [
      {
        corridorId: "west-it",
        corridorName: "West IT Corridor",
        highlight:
          "Amgen's reported ~8.14 lakh sq ft footprint (RMZ Spire plus WeWork Phoenix Equinox) reinforces life sciences GCC demand for Grade-A and managed office space. A cluster of Osman Nagar–Gopanapally launches was promotional only.",
      },
      {
        corridorId: "south-airport",
        corridorName: "South / Airport",
        highlight:
          "CM's 3-month Future City road connectivity target recirculated (continuing). Budvel trumpet interchange posts were recirculated promotion, not new approvals.",
      },
      {
        corridorId: "core-ghmc",
        corridorName: "Core GHMC",
        highlight: "No new 28 Dec clustered development.",
      },
      {
        corridorId: "north-west",
        corridorName: "North-West",
        highlight: "No new 28 Dec clustered development.",
      },
      {
        corridorId: "north-east",
        corridorName: "North-East",
        highlight: "No new 28 Dec clustered development.",
      },
      {
        corridorId: "outer-south-west",
        corridorName: "Outer South-West",
        highlight:
          "Section 22-A delisting delays (Sangareddy layout) remain a watch item for plotted-development buyers.",
      },
    ],
    actionTakeaways: [
      "Hyderabad's Q4 sales held up better than the national trend (-3% vs -8%); treat it as cooling, not a collapse.",
      "GCC footprint rankings from social accounts stay 'credibly reported' until a company or broker confirms them.",
      "22-A delisting remains a title-risk issue for plotted layouts; check the prohibited-list status before any purchase.",
    ],
    verificationNotes: [
      "Intelligence topics last verified at 28 Dec 2026, 9:35 AM IST. @propitIndia following list re-checked live at 28 Dec 2026, about 9:20 AM IST: 17 accounts, unchanged.",
      "PropEquity figures come from 4 outlets citing the same PropEquity dataset (one primary source).",
      "The Amgen 'largest life sciences GCC' ranking and the ₹474/sq ft/month figure come from social analysis (@HydREGuide, @FutureHyderabad) and are not officially confirmed.",
    ],
  },
  {
    date: "27 Dec 2026",
    dateIso: "2026-12-27",
    scanTimeIST: "27 Dec 2026, 9:25 AM IST",
    accountsFollowedCount: FOLLOWED_BY_PROPIT_COUNT,
    trackedAccountsCount: TRACKED_X_ACCOUNTS_COUNT,
    topicsCount: 16,
    breakingCount: 3,
    highImpactCount: 10,
    executiveSummary:
      "PropIT Intelligence completed the 27 Dec 2026 scan at 9:25 AM IST. @propitIndia still follows 17 accounts, with none newly followed since 26 Dec 2026. It was a quiet weekend window with no breaking approvals or new policy decisions. One new Medium-trend topic was added: GMR Hyderabad International Airport crossing 102 destinations in 2026. Two existing topics were updated in place: Metro Phase-II (state plans to self-fund from April 2027 via loans or HMRL land monetisation if the Centre delays) and the data-centre pipeline (single-source report of a proposed deemed-licence/SEZ/open-market power regime). Routine project ads, promotional posts and non-Hyderabad national news were filtered out.",
    keyMovements: [
      "@propitIndia still follows 17 accounts; none were newly followed since 26 Dec 2026.",
      "No breaking approvals or policy decisions landed in the 26–27 Dec window.",
      "Medium (new): Hyderabad Airport crossed 100 destinations in 2026 — 102 destinations (74 domestic, 28 international) across 19 countries, 35 airlines.",
      "Update: Telangana will wait until March 2027 for the Centre on Metro Phase-II and plans to start work in April 2027; low-interest loans preferred, else monetising part of ~200 acres of HMRL land at Miyapur, Uppal and Falaknuma (credibly reported).",
      "Watch: Telangana reportedly weighing deemed-to-be licence, SEZ status and open-market power purchase for data centres; Cabinet to discuss (single source, unconfirmed).",
      "Continuing / filtered (log only, not new topics): TG RERA's ₹31.8 lakh penalty on Tripura Constructions for an unregistered 104-acre Medak plot layout (reported 25 Dec, continues the RERA enforcement thread); recirculated ORR Exit-15 / Neopolis and GCC commentary; Auro Sapphire Kondapur launch promotion.",
    ],
    corridorHighlights: [
      {
        corridorId: "south-airport",
        corridorName: "South / Airport",
        highlight:
          "Airport's 102-destination milestone reinforces the Shamshabad–GMR Aerocity ecosystem; proposed Nagole–Airport Metro corridor stays on the April 2027 start plan.",
      },
      {
        corridorId: "west-it",
        corridorName: "West IT Corridor",
        highlight:
          "No new West IT catalyst; Raidurg–Kokapet Neopolis Metro corridor remains part of the Phase-II funding plan.",
      },
      {
        corridorId: "core-ghmc",
        corridorName: "Core GHMC",
        highlight:
          "Possible HMRL land monetisation at Uppal flagged as a Phase-II funding option.",
      },
      {
        corridorId: "north-west",
        corridorName: "North-West",
        highlight:
          "Possible HMRL land monetisation at Miyapur flagged as a Phase-II funding option.",
      },
      {
        corridorId: "north-east",
        corridorName: "North-East",
        highlight:
          "No new 27 Dec clustered development was added for Genome Valley.",
      },
      {
        corridorId: "outer-south-west",
        corridorName: "Outer South-West",
        highlight:
          "Single-source watch item on a proposed deemed-to-be licence, SEZ status and open-market power purchase for data centres; Cabinet to discuss. This is a proposal under consideration, not a decision.",
      },
    ],
    actionTakeaways: [
      "Treat state self-funding/land-monetisation plans as 'credibly reported' until a GO or Cabinet decision is published.",
      "Airport connectivity milestones are demand signals, not supply events.",
      "Single-source policy proposals belong as watch items on existing topics, not new topics.",
    ],
    verificationNotes: [
      "Intelligence topics last verified at 27 Dec 2026, 9:25 AM IST. Following-list sync remains 24 Dec 2026, 4:25 PM IST.",
      "@propitIndia still follows 17 accounts; none newly followed since 26 Dec 2026. @rkproperties8 and @AdarAspire stay on the saved watchlist though not in the live following list.",
      "No breaking approvals or new policy decisions landed in the 26 Dec 2026 ~9:20 AM IST to 27 Dec 2026 ~9:20 AM IST window.",
      "Metro Phase-II self-funding/land-monetisation is credibly reported, not officially announced. The data-centre deemed-licence/SEZ/open-market power item is a single-source proposal under consideration, not a decision.",
      "TG RERA's ₹31.8 lakh penalty on Tripura Constructions, recirculated ORR Exit-15 / Neopolis and GCC commentary, and the Auro Sapphire Kondapur launch promotion were logged only and not added as new topics.",
      "Routine project ads, promotional posts and non-Hyderabad national news were filtered out.",
      "This desk remains read-only: research, discovery, verification, and clustering only.",
    ],
  },
  {
    date: "26 Dec 2026",
    dateIso: "2026-12-26",
    scanTimeIST: "26 Dec 2026, 12:40 PM IST",
    accountsFollowedCount: FOLLOWED_BY_PROPIT_COUNT,
    trackedAccountsCount: TRACKED_X_ACCOUNTS_COUNT,
    topicsCount: 15,
    breakingCount: 3,
    highImpactCount: 10,
    executiveSummary:
      "PropIT Intelligence completed the 26 Dec 2026 scan at 12:40 PM IST with 15 clustered Hyderabad developments, including 3 Breaking signals and 10 High-Impact items. @propitIndia still follows 17 accounts, with none newly followed since 25 Dec 2026. No breaking approvals or policy decisions landed between Dec 25 morning and midday Dec 26. Two new Medium-trend developments were added: CM A. Revanth Reddy's push for three Hyderabad high-speed rail corridors and Telangana rail projects (a state request, not a Central approval), and WeWork India's ₹464.20-crore managed-office deal with Amgen Technology at Phoenix Equinox. Continuing or recirculated items were noted in the log only and were not duplicated as new topics. Routine project ads and festive posts were filtered out.",
    keyMovements: [
      "@propitIndia still follows 17 accounts; none were newly followed since 25 Dec 2026.",
      "No breaking approvals or policy decisions landed between Dec 25 morning and midday Dec 26.",
      "Medium: CM A. Revanth Reddy urged the Centre to finalise three Hyderabad high-speed rail corridors and fast-track Telangana rail projects. This is a state request, not a Central approval.",
      "Medium: WeWork India signed a ₹464.20-crore managed-office deal with Amgen Technology for about 3.14 lakh sq ft at Phoenix Equinox.",
      "Continuing or recirculated items noted in the log only, not duplicated as new topics: Metro Phase-II 3-month target commentary, NH-65 six-laning recirculation, later reporting of the Dec 23 TG RERA Medak refund order, GCC year-end commentary, a US offshoring memo watch item, and an unverified single-source Kismatpur 100-ft road post.",
      "Routine project ads and festive posts were filtered out of the clustered topic set.",
    ],
    corridorHighlights: [
      {
        corridorId: "south-airport",
        corridorName: "South / Airport",
        highlight:
          "No new 26 Dec catalyst was clustered for Shamshabad–Adibatla; the Rafale Final Assembly Line thread remains contingent and unsigned.",
      },
      {
        corridorId: "west-it",
        corridorName: "West IT Corridor",
        highlight:
          "WeWork India's ₹464.20-crore managed-office deal with Amgen Technology at Phoenix Equinox is a commercial demand signal for already-leased Grade-A space, not new supply. GCC year-end commentary was recirculated coverage, not a new break.",
      },
      {
        corridorId: "core-ghmc",
        corridorName: "Core GHMC",
        highlight:
          "The CM's request to finalise three Hyderabad high-speed rail corridors and fast-track Telangana rail projects is a state request, not a Central approval. Metro Phase-II 3-month target commentary and NH-65 six-laning recirculation were noted in the log only.",
      },
      {
        corridorId: "north-west",
        corridorName: "North-West",
        highlight:
          "No new 26 Dec clustered development was added for Miyapur; the 386-acre HMDA auction plan remains the standing land-price watch item.",
      },
      {
        corridorId: "north-east",
        corridorName: "North-East",
        highlight:
          "No new 26 Dec clustered development was added for Genome Valley; the Matrix Pharmacorp R&D centre remains the standing life-sciences item.",
      },
      {
        corridorId: "outer-south-west",
        corridorName: "Outer South-West",
        highlight:
          "No new 26 Dec clustered development was added for Chandanvelly–Hayathabad; the data-centre pipeline remains the standing industrial land item.",
      },
    ],
    actionTakeaways: [
      "Separate state requests from Central approvals: the Hyderabad high-speed rail and Telangana rail push is a request, and no Central approval or timeline was announced.",
      "Separate tenant commitments to already-leased space from new supply: the WeWork–Amgen Phoenix Equinox deal commercialises space WeWork leased in November 2026.",
      "Separate later reporting of older RERA orders from new enforcement waves; the Dec 23 TG RERA Medak refund order was later reporting, not a new clustered topic.",
      "Do not treat Metro Phase-II 3-month target commentary, NH-65 six-laning recirculation, GCC year-end commentary, the US offshoring memo watch item, or the unverified single-source Kismatpur 100-ft road post as new breaks.",
      "@propitIndia still follows 17 accounts, with none newly followed since 25 Dec 2026.",
    ],
    verificationNotes: [
      "Intelligence topics last verified at 26 Dec 2026, 12:40 PM IST. Following-list sync remains 24 Dec 2026, 4:25 PM IST.",
      "@propitIndia still follows 17 accounts; none newly followed since 25 Dec 2026.",
      "No breaking approvals or policy decisions landed between Dec 25 morning and midday Dec 26.",
      "Metro Phase-II commentary, NH-65 recirculation, later reporting of the Dec 23 TG RERA Medak refund order, GCC year-end commentary, the US offshoring memo watch item, and the unverified single-source Kismatpur 100-ft road post were logged only and not added as new topics.",
      "Routine project ads and festive posts were filtered out.",
      "This desk remains read-only: research, discovery, verification, and clustering only.",
    ],
  },
  {
    date: "25 Dec 2026",
    dateIso: "2026-12-25",
    scanTimeIST: "25 Dec 2026, 9:15 AM IST",
    accountsFollowedCount: FOLLOWED_BY_PROPIT_COUNT,
    trackedAccountsCount: TRACKED_X_ACCOUNTS_COUNT,
    topicsCount: 13,
    breakingCount: 3,
    highImpactCount: 10,
    executiveSummary:
      "PropIT Intelligence completed the 25 Dec 2026 scan at 9:15 AM IST with 13 clustered Hyderabad developments, including 3 Breaking signals and 10 High-Impact items. @propitIndia still follows 17 accounts, with none newly followed since 24 Dec. East Hyderabad is the main new catalyst after the Cabinet approved six-laning of the NH-65 Hyderabad–Vijayawada corridor. Metro Phase-II is an update with a 3-month start target, not a Central approval. TG RERA issued enforcement orders in 23 builder violation cases. HYDRAA Lothukunta coverage and GCC office-leasing posts are continuing or recirculated coverage of earlier December items, not new breaks. Routine ads and recycled stories were filtered out.",
    keyMovements: [
      "Breaking: The Cabinet Committee on Economic Affairs approved the ₹10,287.08-crore six-laning of the 226.30-km Hyderabad–Vijayawada NH-65 section from Malkapur to Gollapudi under the BOT Toll model.",
      "Breaking update: CM A. Revanth Reddy urged immediate Central clearance for the ₹38,595-crore, 122.9-km Hyderabad Metro Phase-II and said Telangana will wait three months before starting works on its own if required. This is not a Central approval.",
      "TG RERA issued enforcement orders in 23 builder violation cases, levying penalties and ordering buyer refunds, including named actions in Puppalaguda and Velimela.",
      "@propitIndia still follows 17 accounts; none were newly followed since 24 Dec 2026.",
      "HYDRAA Lothukunta coverage is continuing coverage of the earlier December High Court item, not a new break.",
      "Office/GCC leasing commentary is recirculated coverage of the earlier Q3 2026 GCC leasing item, not a new break.",
      "Routine ads and recycled stories were filtered out of the clustered topic set.",
    ],
    corridorHighlights: [
      {
        corridorId: "south-airport",
        corridorName: "South / Airport",
        highlight:
          "No new 25 Dec catalyst was clustered for Shamshabad–Adibatla; the Rafale Final Assembly Line thread remains contingent and unsigned.",
      },
      {
        corridorId: "west-it",
        corridorName: "West IT Corridor",
        highlight:
          "TG RERA named enforcement in Puppalaguda and Velimela raises compliance risk on west and HMDA-peripheral schemes. GCC leasing posts were recirculated coverage, not a new break.",
      },
      {
        corridorId: "core-ghmc",
        corridorName: "Core GHMC",
        highlight:
          "East Hyderabad is the main new catalyst from the NH-65 six-laning approval. Metro Phase-II remains an update with a 3-month start target, and TG RERA's 23 enforcement orders add citywide compliance risk. HYDRAA Lothukunta remains continuing coverage.",
      },
      {
        corridorId: "north-west",
        corridorName: "North-West",
        highlight:
          "No new 25 Dec clustered development was added for Miyapur; the 386-acre HMDA auction plan remains the standing land-price watch item.",
      },
      {
        corridorId: "north-east",
        corridorName: "North-East",
        highlight:
          "No new 25 Dec clustered development was added for Genome Valley; the Matrix Pharmacorp R&D centre remains the standing life-sciences item.",
      },
      {
        corridorId: "outer-south-west",
        corridorName: "Outer South-West",
        highlight:
          "No new 25 Dec clustered development was added for Chandanvelly–Hayathabad; the data-centre pipeline remains the standing industrial land item.",
      },
    ],
    actionTakeaways: [
      "Treat the NH-65 six-laning approval as the day's primary East Hyderabad catalyst for warehousing, plotted layouts, and residential corridors along Malkapur–Choutuppal–Yadadri, while noting construction-phase traffic disruption risk.",
      "Treat Metro Phase-II as an urgency update with a 3-month start target, not as Central approval; transit-led pricing still depends on whether Central approval or state-backed tenders materialize.",
      "Raise compliance diligence on pre-launch and unregistered schemes after TG RERA's 23 enforcement orders, penalties, and buyer-refund directions.",
      "Do not treat HYDRAA Lothukunta or GCC leasing posts from this scan as new breaks; they continue or recirculate earlier December items.",
      "@propitIndia still follows 17 accounts, with none newly followed since 24 Dec.",
    ],
    verificationNotes: [
      "Intelligence topics last verified at 25 Dec 2026, 9:15 AM IST. Following-list sync remains 24 Dec 2026, 4:25 PM IST.",
      "@propitIndia still follows 17 accounts; none newly followed since 24 Dec 2026.",
      "HYDRAA Lothukunta and office/GCC leasing commentary were marked continuing or recirculated coverage of earlier December items and were not added as new topics.",
      "Routine ads and recycled stories were filtered out.",
      "This desk remains read-only: research, discovery, verification, and clustering only.",
    ],
  },
  {
    date: "24 Dec 2026",
    dateIso: "2026-12-24",
    scanTimeIST: "24 Dec 2026, 4:25 PM IST",
    accountsFollowedCount: FOLLOWED_BY_PROPIT_COUNT,
    trackedAccountsCount: TRACKED_X_ACCOUNTS_COUNT,
    topicsCount: 11,
    breakingCount: 2,
    highImpactCount: 8,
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
