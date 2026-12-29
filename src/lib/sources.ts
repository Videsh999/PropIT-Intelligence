import { hostnameFromUrl } from "@/lib/brief";
import { isSafeHttpUrl } from "@/lib/urls";

export type SourcePlatform = "X" | "LinkedIn" | "Instagram" | "News" | "Official";

export interface SourceRef {
  platform: SourcePlatform;
  label: string;
  url: string;
}

const NEWS_LABELS: Record<string, string> = {
  "timesofindia.indiatimes.com": "Times of India",
  "realty.economictimes.indiatimes.com": "ET Realty",
  "economictimes.indiatimes.com": "The Economic Times",
  "economictimes.com": "The Economic Times",
  "indiatimes.com": "Times of India",
  "business-standard.com": "Business Standard",
  "firstpost.com": "Firstpost",
  "moneycontrol.com": "Moneycontrol",
  "hyderabadmail.com": "Hyderabad Mail",
  "telanganatoday.com": "Telangana Today",
  "telanganatribune.com": "Telangana Tribune",
  "newindianexpress.com": "The New Indian Express",
  "thenewsminute.com": "The News Minute",
  "thehindu.com": "The Hindu",
  "deccanchronicle.com": "Deccan Chronicle",
  "ianslive.in": "IANS",
  "newsmeter.in": "NewsMeter",
  "metrorailnews.in": "Metro Rail News",
  "thehansindia.com": "The Hans India",
  "aninews.in": "ANI",
  "hindustantimes.com": "Hindustan Times",
  "cnbctv18.com": "CNBC TV18",
  "siasat.com": "Siasat",
  "thehindubusinessline.com": "BusinessLine",
  "andhrajyothy.com": "Andhra Jyothy",
  "dailypioneer.com": "The Daily Pioneer",
  "wrenews.com": "WREN News",
  "businessworld.in": "BW Businessworld",
  "telugu360.com": "Telugu360",
  "bizzbuzz.news": "Bizz Buzz",
};

const OFFICIAL_HOST_MARKERS = [
  ".gov.in",
  ".nic.in",
  "telangana.gov.in",
  "ghmc.gov.in",
  "hmda.gov.in",
];

function newsLabel(hostname: string): string {
  if (NEWS_LABELS[hostname]) return NEWS_LABELS[hostname];
  const matched = Object.entries(NEWS_LABELS)
    .sort((a, b) => b[0].length - a[0].length)
    .find(([host]) => hostname.endsWith(`.${host}`));
  if (matched) return matched[1];
  return hostname
    .split(".")
    .filter((part) => part && part !== "www" && part !== "com" && part !== "in")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function isOfficialHost(hostname: string): boolean {
  return OFFICIAL_HOST_MARKERS.some(
    (marker) => hostname === marker.replace(/^\./, "") || hostname.endsWith(marker),
  );
}

export function classifySource(url: string): SourceRef | null {
  if (!isSafeHttpUrl(url)) return null;

  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const pathParts = parsed.pathname.split("/").filter(Boolean);

    if (hostname === "x.com" || hostname === "twitter.com") {
      const handle = pathParts[0] ? `@${pathParts[0]}` : "@unknown";
      return {
        platform: "X",
        label: `X · ${handle}`,
        url,
      };
    }

    if (hostname === "linkedin.com" || hostname.endsWith(".linkedin.com")) {
      return {
        platform: "LinkedIn",
        label: "LinkedIn",
        url,
      };
    }

    if (hostname === "instagram.com" || hostname.endsWith(".instagram.com")) {
      return {
        platform: "Instagram",
        label: "Instagram",
        url,
      };
    }

    if (isOfficialHost(hostname)) {
      return {
        platform: "Official",
        label: newsLabel(hostname) || hostnameFromUrl(url),
        url,
      };
    }

    return {
      platform: "News",
      label: newsLabel(hostname) || hostnameFromUrl(url),
      url,
    };
  } catch {
    return null;
  }
}

export function classifySources(urls: string[]): SourceRef[] {
  const items = urls
    .map(classifySource)
    .filter((source): source is SourceRef => source !== null);
  const totals = new Map<string, number>();
  for (const item of items) {
    totals.set(item.label, (totals.get(item.label) ?? 0) + 1);
  }
  const seen = new Map<string, number>();
  return items.map((item) => {
    if ((totals.get(item.label) ?? 0) < 2) return item;
    const next = (seen.get(item.label) ?? 0) + 1;
    seen.set(item.label, next);
    return { ...item, label: `${item.label} · ${next}` };
  });
}
