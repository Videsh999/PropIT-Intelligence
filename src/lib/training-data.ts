import { corridors } from "@/data/corridors";
import { dailySummaries } from "@/data/dailySummaries";
import { intelligenceTopics } from "@/data/intelligence";
import { watchlistAccounts } from "@/data/watchlist";
import { formatTopicBrief } from "@/lib/brief";
import { classifySources, type SourceRef } from "@/lib/sources";
import {
  SOURCE_ACCOUNT,
  TRAINING_SCHEMA_VERSION,
  type DailySummary,
  type IntelligenceTopic,
} from "@/lib/types";

export interface TrainingTopic extends IntelligenceTopic {
  sources: SourceRef[];
}

export interface TrainingDataPayload {
  schemaVersion: typeof TRAINING_SCHEMA_VERSION;
  generatedAt: string;
  sourceAccount: typeof SOURCE_ACCOUNT;
  dailySummaries: typeof dailySummaries;
  intelligenceTopics: TrainingTopic[];
  corridors: typeof corridors;
  watchlist: typeof watchlistAccounts;
}

export interface TrainingRecord {
  schemaVersion: typeof TRAINING_SCHEMA_VERSION;
  recordType: "intelligence_topic";
  generatedAt: string;
  sourceAccount: typeof SOURCE_ACCOUNT;
  id: string;
  headline: string;
  category: IntelligenceTopic["category"];
  location: string;
  whatHappened: string;
  whyItMatters: string;
  sourceLinks: string[];
  sources: SourceRef[];
  publishedDetected: string;
  sourceCount: number;
  verification: IntelligenceTopic["verification"];
  trendLevel: IntelligenceTopic["trendLevel"];
  realEstateImpact: string;
  impactLevel: IntelligenceTopic["impactLevel"];
  impactExplanation: string;
  corridorIds: IntelligenceTopic["corridorIds"];
  relatedHandles: string[];
  brief: string;
  text: string;
}

export interface TrainingDailySummaryRecord {
  schemaVersion: typeof TRAINING_SCHEMA_VERSION;
  recordType: "daily_summary";
  generatedAt: string;
  sourceAccount: typeof SOURCE_ACCOUNT;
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
  corridorHighlights: DailySummary["corridorHighlights"];
  actionTakeaways: string[];
  verificationNotes: string[];
  text: string;
}

function withSources(topic: IntelligenceTopic): TrainingTopic {
  return {
    ...topic,
    sources: classifySources(topic.sourceLinks),
  };
}

export function buildTrainingDataPayload(
  generatedAt = new Date().toISOString(),
): TrainingDataPayload {
  return {
    schemaVersion: TRAINING_SCHEMA_VERSION,
    generatedAt,
    sourceAccount: SOURCE_ACCOUNT,
    dailySummaries,
    intelligenceTopics: intelligenceTopics.map(withSources),
    corridors,
    watchlist: watchlistAccounts,
  };
}

export function buildTrainingRecord(
  topic: IntelligenceTopic,
  generatedAt: string,
): TrainingRecord {
  const brief = formatTopicBrief(topic);
  return {
    schemaVersion: TRAINING_SCHEMA_VERSION,
    recordType: "intelligence_topic",
    generatedAt,
    sourceAccount: SOURCE_ACCOUNT,
    id: topic.id,
    headline: topic.headline,
    category: topic.category,
    location: topic.location,
    whatHappened: topic.whatHappened,
    whyItMatters: topic.whyItMatters,
    sourceLinks: topic.sourceLinks,
    sources: classifySources(topic.sourceLinks),
    publishedDetected: topic.publishedDetected,
    sourceCount: topic.sourceCount,
    verification: topic.verification,
    trendLevel: topic.trendLevel,
    realEstateImpact: topic.realEstateImpact,
    impactLevel: topic.impactLevel,
    impactExplanation: topic.impactExplanation,
    corridorIds: topic.corridorIds,
    relatedHandles: topic.relatedHandles,
    brief,
    text: [
      topic.headline,
      topic.category,
      topic.location,
      topic.whatHappened,
      topic.whyItMatters,
      topic.realEstateImpact,
    ].join("\n"),
  };
}

export function buildTrainingDailySummaryRecord(
  summary: DailySummary,
  generatedAt: string,
): TrainingDailySummaryRecord {
  return {
    schemaVersion: TRAINING_SCHEMA_VERSION,
    recordType: "daily_summary",
    generatedAt,
    sourceAccount: SOURCE_ACCOUNT,
    date: summary.date,
    dateIso: summary.dateIso,
    scanTimeIST: summary.scanTimeIST,
    accountsFollowedCount: summary.accountsFollowedCount,
    trackedAccountsCount: summary.trackedAccountsCount,
    topicsCount: summary.topicsCount,
    breakingCount: summary.breakingCount,
    highImpactCount: summary.highImpactCount,
    executiveSummary: summary.executiveSummary,
    keyMovements: summary.keyMovements,
    corridorHighlights: summary.corridorHighlights,
    actionTakeaways: summary.actionTakeaways,
    verificationNotes: summary.verificationNotes,
    text: [
      summary.date,
      summary.scanTimeIST,
      summary.executiveSummary,
      ...summary.keyMovements,
      ...summary.actionTakeaways,
      ...summary.verificationNotes,
    ].join("\n"),
  };
}

export function buildTrainingJsonl(
  generatedAt = new Date().toISOString(),
): string {
  const dailyRecords = dailySummaries.map((summary) =>
    JSON.stringify(buildTrainingDailySummaryRecord(summary, generatedAt)),
  );
  const topicRecords = intelligenceTopics.map((topic) =>
    JSON.stringify(buildTrainingRecord(topic, generatedAt)),
  );
  return [...dailyRecords, ...topicRecords].join("\n").concat("\n");
}
