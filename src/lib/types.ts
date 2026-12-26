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
  displayName: string;
  platform: Platform;
  followers: number | null;
  followersNote: string | null;
  tier: SignalTier;
  xStatus: string;
  instagramUrl: string | null;
  instagramNote: string | null;
  linkedinUrl: string | null;
  linkedinNote: string | null;
  note: string;
  focusCorridor: CorridorId | "citywide";
  followedByPropIT: boolean;
  archived?: boolean;
  custom?: boolean;
}

export interface CorridorHighlight {
  corridorId: CorridorId;
  corridorName: string;
  highlight: string;
}

export interface DailySummary {
  date: string;
  dateIso: string;
  scanTimeIST: string;
  accountsFollowedCount: number;
  trackedAccountsCount: number;
  topicsCount: number;
  breakingCount: number;
  highImpactCount: number;
  executiveSummary: string;
  keyMovements: string[];
  corridorHighlights: CorridorHighlight[];
  actionTakeaways: string[];
  verificationNotes: string[];
}

export const LAST_VERIFIED_SCAN = "26 Dec 2026, 12:40 PM IST";
export const LAST_VERIFIED_SCAN_FULL =
  "26 Dec 2026, 12:40 PM IST (UTC+5:30)";
export const FOLLOWING_SYNCED_AT = "24 Dec 2026, 4:25 PM IST";
export const FOLLOWING_SYNCED_AT_FULL =
  "24 Dec 2026, 4:25 PM IST (UTC+5:30)";
export const SOURCE_ACCOUNT = "@propitIndia";
export const TRAINING_SCHEMA_VERSION = "1.0.0";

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

export const SIGNAL_TIERS: SignalTier[] = [
  "High-Signal",
  "Mixed",
  "Routine Ads",
  "Low Activity",
  "Inactive / Missing",
];

export const PLATFORMS: Platform[] = [
  "X",
  "Instagram",
  "LinkedIn",
  "Official Website",
];
