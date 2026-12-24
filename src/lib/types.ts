export type Category =
  | "Real Estate"
  | "Government"
  | "Infrastructure"
  | "Investment"
  | "Market Trend";

export type TrendLevel = "Breaking" | "High" | "Medium";

export type Verification =
  | "Officially confirmed"
  | "Credibly reported"
  | "Unverified";

export type ImpactLevel = "High" | "Medium" | "Low";

export type CorridorId =
  | "south-airport"
  | "west-it"
  | "core-ghmc"
  | "north-west"
  | "north-east"
  | "outer-south-west";

export type Platform = "X" | "Instagram" | "LinkedIn" | "Official Website";

export type SignalTier =
  | "High-Signal"
  | "Mixed"
  | "Routine Ads"
  | "Low Activity"
  | "Inactive / Missing";

export interface IntelligenceTopic {
  id: string;
  headline: string;
  category: Category;
  location: string;
  whatHappened: string;
  whyItMatters: string;
  sourceLinks: string[];
  publishedDetected: string;
  sourceCount: number;
  verification: Verification;
  trendLevel: TrendLevel;
  realEstateImpact: string;
  impactLevel: ImpactLevel;
  impactExplanation: string;
  corridorIds: CorridorId[];
  relatedHandles: string[];
}

export interface Corridor {
  id: CorridorId;
  name: string;
  shortName: string;
  description: string;
}

export interface WatchlistAccount {
  id: string;
  handle: string;
  platform: Platform;
  followers: number | null;
  tier: SignalTier;
  xStatus: string;
  instagramUrl: string | null;
  instagramNote: string | null;
  linkedinUrl: string | null;
  linkedinNote: string | null;
  note: string;
  focusCorridor: CorridorId | "citywide";
  custom?: boolean;
}

export const LAST_VERIFIED_SCAN = "24 Dec 2026, 1:15 PM IST";
export const LAST_VERIFIED_SCAN_FULL =
  "24 Dec 2026, 1:15 PM IST (UTC+5:30)";

export const CATEGORIES: Category[] = [
  "Real Estate",
  "Government",
  "Infrastructure",
  "Investment",
  "Market Trend",
];

export const TREND_LEVELS: TrendLevel[] = ["Breaking", "High", "Medium"];

export const VERIFICATIONS: Verification[] = [
  "Officially confirmed",
  "Credibly reported",
  "Unverified",
];

export const IMPACT_LEVELS: ImpactLevel[] = ["High", "Medium", "Low"];
