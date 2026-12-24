import type { IntelligenceTopic } from "@/lib/types";
import { LAST_VERIFIED_SCAN_FULL } from "@/lib/types";

export { LAST_VERIFIED_SCAN_FULL };

export const intelligenceTopics: IntelligenceTopic[] = [
  {
    id: "rafale-fal-adibatla",
    headline:
      "India–France ₹3.25 Lakh Crore Rafale Deal Nears Closure; Hyderabad Frontrunner for Final Assembly Line",
    category: "Investment",
    location: "South Hyderabad / Adibatla–Airport Aerospace Corridor",
    whatHappened:
      "Multiple national defence and financial reports indicate India and France are nearing closure on a ₹3.25 lakh crore deal for 114 Rafale fighter jets, with Hyderabad emerging as the proposed location for the Final Assembly Line. The deal is not yet formally signed.",
    whyItMatters:
      "Builds on Hyderabad's existing aerospace ecosystem (Tata–Lockheed, Safran, Boeing JV) and signals a multi-decade industrial employment and land-value catalyst for the southern ORR and Adibatla belt.",
    sourceLinks: [
      "https://www.firstpost.com/defence/india-france-rafale-deal-hyderabad-final-assembly-line-indian-unilateral-upgrade-capability-dassault-aviation-14068556.html",
      "https://www.moneycontrol.com/news/india/india-s-rs-3-25-lakh-crore-rafale-deal-with-france-nears-closure-hyderabad-assembly-line-proposed-report-14110257.html",
      "https://x.com/hydinfra/status/2135677275370844418",
      "https://x.com/HydREGuide/status/2135745910101660109",
    ],
    publishedDetected: "23 Dec 2026, 3:31 PM IST",
    sourceCount: 5,
    verification: "Credibly reported",
    trendLevel: "Breaking",
    realEstateImpact:
      "High — A Final Assembly Line for 114 fighter jets would cement South Hyderabad/Adibatla as India's premier defence-aerospace cluster, driving industrial land absorption, Tier-1 supplier parks, and residential demand around Shamshabad–Adibatla.",
    impactLevel: "High",
    impactExplanation:
      "A Final Assembly Line for 114 fighter jets would cement South Hyderabad/Adibatla as India's premier defence-aerospace cluster, driving industrial land absorption, Tier-1 supplier parks, and residential demand around Shamshabad–Adibatla.",
    corridorIds: ["south-airport"],
    relatedHandles: ["@hydinfra", "@HydREGuide", "@HydUrbanRealty"],
  },
  {
    id: "metro-phase-i-takeover",
    headline:
      "Telangana Completes L&T Takeover of Hyderabad Metro Phase-I; CM Presses Centre on Delayed Phase-II DPR",
    category: "Infrastructure",
    location: "Hyderabad Citywide / Old City & Phase-II Corridors",
    whatHappened:
      "On Dec 15, 2026, the Telangana government completed the takeover of L&T's 69-km Hyderabad Metro Phase-I, assuming ₹13,600 crore in debt and paying L&T a ₹2,000 crore one-time settlement. Meanwhile, CM Revanth Reddy pressed Union Minister Manohar Lal Khattar to fast-track Central approval for the Metro Phase-II DPR amid reported ~₹2,000 crore annual cost escalation.",
    whyItMatters:
      "Transit-oriented development and residential pricing along upcoming Metro Phase-II corridors depend heavily on Central funding clearance and execution certainty.",
    sourceLinks: [
      "https://timesofindia.indiatimes.com/city/hyderabad/after-operating-hyderabad-metros-69-km-phase-i-for-nearly-nine-years-lt-exits-as-telangana-govt-completes-takeover-assumes-rs-13600-crore-debt-and-pays-company-rs-2000-crore-as-a-one-time-settlement/articleshow/136777918.cms",
      "https://telanganatoday.com/revanth-reddy-urges-centre-to-approve-hyderabad-metro-phase-ii",
      "https://x.com/hydinfra/status/2133060554449469630",
      "https://x.com/HydREGuide/status/2135937819801780469",
    ],
    publishedDetected: "24 Dec 2026, 8:47 AM IST",
    sourceCount: 6,
    verification: "Officially confirmed",
    trendLevel: "Breaking",
    realEstateImpact:
      "High — State ownership removes concessionaire overhang on Phase-I operations, while ongoing Central delays on Phase-II DPR (~₹2,000 Cr/yr cost escalation) directly affect appreciation timelines along proposed Airport, Old City, and suburban metro corridors.",
    impactLevel: "High",
    impactExplanation:
      "State ownership removes concessionaire overhang on Phase-I operations, while ongoing Central delays on Phase-II DPR (~₹2,000 Cr/yr cost escalation) directly affect appreciation timelines along proposed Airport, Old City, and suburban metro corridors.",
    corridorIds: ["core-ghmc"],
    relatedHandles: ["@hydinfra", "@HydREGuide", "@FutureHyderabad"],
  },
  {
    id: "residential-registrations-november",
    headline:
      "Hyderabad Residential Registrations Fall 27% YoY in November; Resale Quotes Soften ~10% in West High-Rises",
    category: "Market Trend",
    location:
      "Hyderabad Citywide / West Hyderabad (Tellapur, Kokapet, Financial District)",
    whatHappened:
      "Hyderabad recorded 5,075 residential property registrations in November 2026, a 27% YoY drop, with CREDAI citing procedural hurdles linked to the CURE Act. On the ground, market trackers note investor resale quotes in West Hyderabad projects like My Home Sayuk have softened ~10% over four months.",
    whyItMatters:
      "Developers and investors face slower absorption and higher carrying costs in the short term, creating selective entry opportunities for end-users and long-term buyers.",
    sourceLinks: [
      "https://timesofindia.indiatimes.com/city/hyderabad/hyderabad-property-registrations-plunge-27-credai-blames-cure-act-hurdles/articleshow/136861719.cms",
      "https://x.com/HydREGuide/status/2135376579928924349",
      "https://x.com/hyderabadprop/status/2135341922982224295",
    ],
    publishedDetected: "22 Dec 2026, 7:37 PM IST",
    sourceCount: 4,
    verification: "Credibly reported",
    trendLevel: "High",
    realEstateImpact:
      "High — Signals near-term transaction velocity cooling and price-discovery reset in investor-heavy West Hyderabad high-rises, improving buyer negotiating leverage.",
    impactLevel: "High",
    impactExplanation:
      "Signals near-term transaction velocity cooling and price-discovery reset in investor-heavy West Hyderabad high-rises, improving buyer negotiating leverage.",
    corridorIds: ["core-ghmc", "west-it"],
    relatedHandles: ["@HydREGuide", "@hyderabadprop"],
  },
  {
    id: "global-summit-data-centres",
    headline:
      "Telangana Global Summit Draws ₹9.70 Lakh Crore in Pledges; Chandanvelly–Hayathabad Hits ~3 GW Data Centre Pipeline",
    category: "Investment",
    location: "Chandanvelly–Hayathabad (Outer South-West Hyderabad)",
    whatHappened:
      "Telangana Global Summit 2026 attracted ₹9.70 lakh crore in investment MoU pledges, with data centres accounting for ₹4.30 lakh crore. The Chandanvelly–Hayathabad corridor now aggregates ~3 GW of existing and planned capacity across AWS, Microsoft, CtrlS, AdaniConnex, TCS Hypervault, Airtel Nxtra, and Blackstone's Infisphere.",
    whyItMatters:
      "Hyperscale data centres require contiguous industrial land, dedicated substations, and fibre corridors, anchoring institutional capital in South-West Hyderabad. Note: Summit figures represent MoU pledges rather than disbursed capital.",
    sourceLinks: [
      "https://www.business-standard.com/economy/news/telangana-attracts-9-7-trillion-investment-pledges-at-global-summit-2026-126120901246_1.html",
      "https://www.business-standard.com/economy/news/data-centres-lead-3-trillion-investment-push-at-telangana-global-summit-126120801388_1.html",
      "https://x.com/HydREGuide/status/2135037395573837908",
    ],
    publishedDetected: "21 Dec 2026, 9:09 PM IST",
    sourceCount: 3,
    verification: "Officially confirmed",
    trendLevel: "High",
    realEstateImpact:
      "High — Concentrates large-scale industrial/utility land demand and power-infrastructure upgrades across the Chandanvelly–Hayathabad belt, lifting peripheral land values.",
    impactLevel: "High",
    impactExplanation:
      "Concentrates large-scale industrial/utility land demand and power-infrastructure upgrades across the Chandanvelly–Hayathabad belt, lifting peripheral land values.",
    corridorIds: ["outer-south-west"],
    relatedHandles: ["@HydREGuide"],
  },
  {
    id: "gcc-office-leasing-q3",
    headline:
      "Hyderabad Captures 47% of India's Q3 2026 GCC Office Leasing; Leads Nation with 32% YoY Grade-A Growth",
    category: "Market Trend",
    location:
      "West IT Corridor (HITEC City, Gachibowli, Financial District, Raidurg)",
    whatHappened:
      "Hyderabad accounted for 47% of India's Q3 2026 Global Capability Centre (GCC) leasing and 30% of national office absorption, while leading all major Indian cities with 32% YoY Grade-A office leasing growth (9.93 million sq. ft. gross leasing during Jan–Sep 2026).",
    whyItMatters:
      "Commercial demand divergence from residential registrations shows underlying corporate fundamentals remain strong, supporting commercial REITs and Grade-A developers.",
    sourceLinks: [
      "https://x.com/hydinfra/status/2134281762507493685",
      "https://x.com/FutureHyderabad/status/2135982244024242268",
    ],
    publishedDetected: "19 Dec 2026, 7:06 PM IST",
    sourceCount: 5,
    verification: "Officially confirmed",
    trendLevel: "High",
    realEstateImpact:
      "High — Strong white-collar GCC expansion underpins Grade-A commercial rentals and sustains medium-term housing demand across West Hyderabad despite temporary registration dips.",
    impactLevel: "High",
    impactExplanation:
      "Strong white-collar GCC expansion underpins Grade-A commercial rentals and sustains medium-term housing demand across West Hyderabad despite temporary registration dips.",
    corridorIds: ["west-it"],
    relatedHandles: ["@hydinfra", "@FutureHyderabad"],
  },
  {
    id: "sbi-ghmc-hcity-loan",
    headline:
      "SBI Sanctions ₹4,000 Crore Loan to GHMC for 20 H-CITY Projects Alongside Major Flyover & Road Widening Works",
    category: "Infrastructure",
    location:
      "Core GHMC (Jubilee Hills–KBR Park, Mailardevpally, Retibowli, Nanal Nagar, TKR–Manda Mallamma, Badangpet)",
    whatHappened:
      "SBI sanctioned a ₹4,000 crore loan to GHMC to accelerate 20 H-CITY projects worth ₹3,716.5 crore (including the 4.3-km Jubilee Hills–KBR Park flyover and flyovers at Mailardevpally, Retibowli, and Nanal Nagar). Separately, pillar work started on the ₹416 crore TKR–Manda Mallamma 6-lane flyover, and road-widening works across 10 corridors (₹422 crore, affecting 1,813 properties) and Badangpet 100-ft road land acquisition are progressing.",
    whyItMatters:
      "Dedicated institutional financing speeds up execution of urban flyovers and road widening, reducing commute friction for established residential pockets and southern suburbs.",
    sourceLinks: [
      "https://www.telanganatribune.com/%e2%82%b94000-crore-sbi-loan-to-ghmc-to-speed-up-h-city-projects-in-hyderabad/",
      "https://x.com/hydinfra/status/2133806570962350527",
      "https://x.com/hydinfra/status/2135241514745987410",
    ],
    publishedDetected: "22 Dec 2026, 10:40 AM IST",
    sourceCount: 3,
    verification: "Officially confirmed",
    trendLevel: "High",
    realEstateImpact:
      "High — Decongests key arterial bottlenecks linking core city neighborhoods to South and West Hyderabad, improving livability and micro-market connectivity.",
    impactLevel: "High",
    impactExplanation:
      "Decongests key arterial bottlenecks linking core city neighborhoods to South and West Hyderabad, improving livability and micro-market connectivity.",
    corridorIds: ["core-ghmc"],
    relatedHandles: ["@hydinfra", "@abhinavaduri9"],
  },
  {
    id: "rare-earth-magnet-hub",
    headline:
      "Hyderabad Emerges as India's Rare-Earth Magnet Hub with Midwest Energy Opening & IRP–Baralton ₹2,000–2,400 Cr Plan",
    category: "Investment",
    location: "Hyderabad Industrial Corridors",
    whatHappened:
      "Midwest Energy inaugurated India's first sintered rare-earth magnet plant in Hyderabad with a ₹2,500 crore capacity expansion roadmap through 2029. Separately, IRP Infratech partnered with US-based Baralton LLC for a ₹2,000–2,400 crore rare-earth magnet facility.",
    whyItMatters:
      "Diversifies Hyderabad's industrial base beyond IT and pharma into strategic advanced manufacturing, supporting peripheral industrial parks.",
    sourceLinks: [
      "https://x.com/hydinfra/status/2132426276753625250",
      "https://x.com/abhinavaduri9/status/2135961457829486761",
    ],
    publishedDetected: "24 Dec 2026, 10:20 AM IST",
    sourceCount: 4,
    verification: "Officially confirmed",
    trendLevel: "High",
    realEstateImpact:
      "Medium — Strengthens deep-tech and EV/defence supply-chain manufacturing, adding incremental demand for industrial land and warehousing.",
    impactLevel: "Medium",
    impactExplanation:
      "Strengthens deep-tech and EV/defence supply-chain manufacturing, adding incremental demand for industrial land and warehousing.",
    corridorIds: ["core-ghmc"],
    relatedHandles: ["@hydinfra", "@abhinavaduri9"],
  },
  {
    id: "hmda-miyapur-auction",
    headline:
      "HMDA Advances Phased E-Auction Plan for 386 Acres in Miyapur Targeting ₹40,000 Crore Amid Pushback",
    category: "Government",
    location: "Miyapur (North-West Hyderabad)",
    whatHappened:
      "Telangana and HMDA are advancing a phased layout and e-auction plan for 386 acres of government land in Miyapur, projected to raise up to ₹40,000 crore, though opposition parties have objected and demanded public parks and civic amenities instead.",
    whyItMatters:
      "High-value HMDA land auctions historically reset per-acre land valuations across surrounding micro-markets (Miyapur, Bachupally, Nizampet, Chandanagar), though political opposition adds timeline risk.",
    sourceLinks: [
      "https://hyderabadmail.com/telangana-miyapur-land-auction-40000-crore-hmda-386-acres/",
      "https://hyderabadmail.com/hmda-miyapur-land-layout-phased-e-auction-hyderabad/",
    ],
    publishedDetected: "20 Dec 2026, 2:00 PM IST",
    sourceCount: 3,
    verification: "Credibly reported",
    trendLevel: "High",
    realEstateImpact:
      "High — A 386-acre phased HMDA auction in prime North-West Hyderabad would set a major new land-price benchmark and unlock large-scale mixed-use supply.",
    impactLevel: "High",
    impactExplanation:
      "A 386-acre phased HMDA auction in prime North-West Hyderabad would set a major new land-price benchmark and unlock large-scale mixed-use supply.",
    corridorIds: ["north-west"],
    relatedHandles: [],
  },
  {
    id: "hydraa-lothukunta-nabl",
    headline:
      "Telangana High Court Declines Interim Relief to HYDRAA Chief in 40-Acre Lothukunta Dispute; HYDRAA Opens NABL Labs",
    category: "Government",
    location: "Lothukunta / Hyderabad Metro Area",
    whatHappened:
      "The Telangana High Court declined interim relief to HYDRAA Commissioner A.V. Ranganath in the 40-acre Lothukunta land dispute, directing reconsideration through proper legal channels. Separately, HYDRAA launched NABL-accredited construction quality testing laboratories.",
    whyItMatters:
      "HYDRAA's enforcement posture directly impacts title due-diligence risk near lakes and disputed parcels; court checks bring greater procedural predictability for developers and buyers.",
    sourceLinks: [
      "https://www.newindianexpress.com/cities/hyderabad/2026/Dec/23/telangana-hc-declines-relief-to-hydraa-chief-in-land-dispute",
      "https://www.thenewsminute.com/telangana/telangana-hc-declines-interim-relief-to-hydraa-chief-in-lothukunta-land-dispute",
      "https://x.com/regpaper1/status/2135954530852573625",
    ],
    publishedDetected: "23 Dec 2026, 6:00 PM IST",
    sourceCount: 5,
    verification: "Officially confirmed",
    trendLevel: "High",
    realEstateImpact:
      "Medium — Judicial scrutiny clarifies legal boundaries on HYDRAA land enforcement, while new NABL testing labs raise quality compliance standards for urban projects.",
    impactLevel: "Medium",
    impactExplanation:
      "Judicial scrutiny clarifies legal boundaries on HYDRAA land enforcement, while new NABL testing labs raise quality compliance standards for urban projects.",
    corridorIds: ["core-ghmc"],
    relatedHandles: ["@regpaper1", "@abhinavaduri9"],
  },
  {
    id: "trump-towers-kokapet",
    headline:
      "Trump Towers Hyderabad Sets Jan 30, 2027 Groundbreaking for Twin 65-Floor Luxury Towers in Kokapet",
    category: "Real Estate",
    location: "Kokapet / Golden Mile (West Hyderabad)",
    whatHappened:
      "Trump Towers Hyderabad, featuring twin 65-floor ultra-luxury residential towers in Kokapet, has scheduled its formal groundbreaking for January 30, 2027, with Eric Trump expected to attend.",
    whyItMatters:
      "Branded ultra-luxury launches anchor headline psf benchmarks in Kokapet–Neopolis even as broader mid-market registrations cool.",
    sourceLinks: ["https://x.com/abhinavaduri9/status/2132366680412278877"],
    publishedDetected: "14 Dec 2026, 12:15 PM IST",
    sourceCount: 4,
    verification: "Credibly reported",
    trendLevel: "Medium",
    realEstateImpact:
      "Medium — Reinforces Kokapet's positioning as Hyderabad's ultra-luxury branded-residence benchmark, testing upper-tier pricing resilience.",
    impactLevel: "Medium",
    impactExplanation:
      "Reinforces Kokapet's positioning as Hyderabad's ultra-luxury branded-residence benchmark, testing upper-tier pricing resilience.",
    corridorIds: ["west-it"],
    relatedHandles: ["@abhinavaduri9"],
  },
  {
    id: "airport-research-genome-valley",
    headline:
      "Global University Foundation Signs ₹2,700 Cr Airport Research Hub MoU; Matrix Pharmacorp Opens ₹340 Cr Genome Valley R&D Centre",
    category: "Investment",
    location: "Hyderabad Airport / Shamshabad & Genome Valley (North-East)",
    whatHappened:
      "Global University Foundation signed an MoU with the Telangana government to invest ₹2,700 crore across 50 acres near Hyderabad Airport for a research university and super-specialty hospital. In Genome Valley, Matrix Pharmacorp inaugurated a ₹340 crore, 2 lakh sq. ft. R&D centre employing nearly 1,000 people.",
    whyItMatters:
      "Anchors non-IT institutional employment hubs near Shamshabad and Genome Valley, broadening Hyderabad's residential and rental demand beyond the West IT corridor.",
    sourceLinks: [
      "https://www.business-standard.com/economy/news/guf-to-invest-2-700-crore-in-hyderabad-research-university-and-hospital-126121100959_1.html",
      "https://x.com/hydinfra/status/2131366514297356725",
      "https://x.com/hydinfra/status/2133217637249470775",
    ],
    publishedDetected: "16 Dec 2026, 8:38 PM IST",
    sourceCount: 5,
    verification: "Officially confirmed",
    trendLevel: "Medium",
    realEstateImpact:
      "High — Institutional healthcare/education (11,000+ projected jobs near Airport) and life-sciences R&D expansion in Genome Valley drive durable end-user housing demand in both South and North-East corridors.",
    impactLevel: "High",
    impactExplanation:
      "Institutional healthcare/education (11,000+ projected jobs near Airport) and life-sciences R&D expansion in Genome Valley drive durable end-user housing demand in both South and North-East corridors.",
    corridorIds: ["south-airport", "north-east"],
    relatedHandles: ["@hydinfra"],
  },
];

export function getTopicById(id: string) {
  return intelligenceTopics.find((topic) => topic.id === id);
}
