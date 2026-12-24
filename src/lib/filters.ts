import type {
  Category,
  CorridorId,
  ImpactLevel,
  IntelligenceTopic,
  TrendLevel,
  Verification,
} from "@/lib/types";

export interface TopicFilters {
  query: string;
  category: Category | "All";
  trendLevel: TrendLevel | "All";
  verification: Verification | "All";
  impact: ImpactLevel | "All";
  corridor: CorridorId | "All";
  followingOnly: boolean;
}

export const defaultFilters: TopicFilters = {
  query: "",
  category: "All",
  trendLevel: "All",
  verification: "All",
  impact: "All",
  corridor: "All",
  followingOnly: false,
};

const TREND_RANK: Record<TrendLevel, number> = {
  Breaking: 0,
  High: 1,
  Medium: 2,
};

export function sortTopics(topics: IntelligenceTopic[]): IntelligenceTopic[] {
  return [...topics].sort((a, b) => {
    const trend = TREND_RANK[a.trendLevel] - TREND_RANK[b.trendLevel];
    if (trend !== 0) return trend;
    return b.publishedDetected.localeCompare(a.publishedDetected);
  });
}

export function topicMatchesQuery(topic: IntelligenceTopic, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const haystack = [
    topic.headline,
    topic.category,
    topic.location,
    topic.whatHappened,
    topic.whyItMatters,
    topic.verification,
    topic.trendLevel,
    topic.realEstateImpact,
    ...topic.relatedHandles,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

export function filterTopics(
  topics: IntelligenceTopic[],
  filters: TopicFilters,
  followedIds: string[],
): IntelligenceTopic[] {
  return sortTopics(topics).filter((topic) => {
    if (!topicMatchesQuery(topic, filters.query)) return false;
    if (filters.category !== "All" && topic.category !== filters.category) {
      return false;
    }
    if (filters.trendLevel !== "All" && topic.trendLevel !== filters.trendLevel) {
      return false;
    }
    if (
      filters.verification !== "All" &&
      topic.verification !== filters.verification
    ) {
      return false;
    }
    if (filters.impact !== "All" && topic.impactLevel !== filters.impact) {
      return false;
    }
    if (
      filters.corridor !== "All" &&
      !topic.corridorIds.includes(filters.corridor)
    ) {
      return false;
    }
    if (filters.followingOnly && !followedIds.includes(topic.id)) {
      return false;
    }
    return true;
  });
}

export function spotlightTopics(topics: IntelligenceTopic[]) {
  return sortTopics(topics)
    .filter(
      (topic) =>
        topic.trendLevel === "Breaking" || topic.impactLevel === "High",
    )
    .slice(0, 3);
}
