import type { IntelligenceTopic } from "@/lib/types";

export function formatTopicBrief(topic: IntelligenceTopic): string {
  const sources = topic.sourceLinks
    .map((link, index) => `  ${index + 1}. ${link}`)
    .join("\n");

  return [
    "PROPIT INTELLIGENCE BRIEF",
    "Hyderabad, Telangana  |  Read-Only Intelligence Desk",
    "",
    `1. HEADLINE`,
    topic.headline,
    "",
    `2. CATEGORY`,
    topic.category,
    "",
    `3. LOCATION`,
    topic.location,
    "",
    `4. WHAT HAPPENED`,
    topic.whatHappened,
    "",
    `5. WHY IT MATTERS`,
    topic.whyItMatters,
    "",
    `6. SOURCE LINKS`,
    sources,
    "",
    `7. PUBLISHED / DETECTED (IST, UTC+5:30)`,
    topic.publishedDetected,
    "",
    `8. SOURCE COUNT (independent sources)`,
    String(topic.sourceCount),
    "",
    `9. VERIFICATION`,
    topic.verification,
    "",
    `10. TREND LEVEL`,
    topic.trendLevel,
    "",
    `11. REAL ESTATE IMPACT (level + brief explanation)`,
    topic.realEstateImpact,
  ].join("\n");
}

export function formatFollowers(
  count: number | null,
  note?: string | null,
): string {
  if (count === null) return note?.trim() || "Pending first scan";
  return count.toLocaleString("en-IN");
}

export function hostnameFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
