import type { IntelligenceTopic } from "@/lib/types";
import { LAST_VERIFIED_SCAN_FULL } from "@/lib/types";

export { LAST_VERIFIED_SCAN_FULL };

export const intelligenceTopics: IntelligenceTopic[] = [
  {
    id: "tg-fire-service-amendment-bill-2026",
    headline:
      "Telangana Assembly Passes Fire Service (Amendment) Bill 2026: Risk-Based Fire Safety Regime, No Fire NOC for Residential Buildings Below 21 m",
    category: "Government",
    location:
      "Statewide; most relevant to Hyderabad (GHMC/HMDA) residential and high-rise construction",
    whatHappened:
      "On Monday 28 Dec 2026 the Telangana Legislative Assembly passed the Telangana Fire Service (Amendment) Bill, 2026, comprehensively amending the Fire Service Act, 1999. Buildings are classified into three categories by occupancy, height and floor area: Category A (high-risk) need a Fire Department NOC; Category B (medium-risk) need a fire safety certificate based on qualified third-party auditor reports; Category C (low-risk) use periodic self-certification. Residential buildings below 21 m will not need a fire NOC (the high-rise threshold moves from 18 m to 21 m). Fire safety managers become mandatory in high-risk buildings; fire/life-safety and electrical audits are required for Category A renewals; auditors can be suspended for false reporting. Transport Minister Ponnam Prabhakar introduced it on behalf of CM Revanth Reddy. Opposition (BRS's T. Harish Rao) questioned cutting the jail term from 3 years to 3 months and the fine from ₹5 lakh to ₹1 lakh; BJP MLA Palvai Harish Babu questioned raising the threshold to 21 m and moving G+6 buildings to non-high-rise.",
    whyItMatters:
      "Removes a fire-NOC step for mid-rise (roughly G+6) residential projects, which could shorten approval timelines and lower compliance cost for the large mid-segment supply around Hyderabad; shifts medium-risk buildings to third-party audits. Safety concerns and lighter penalties are a reputational/regulatory watch point; rules and notification are still to follow.",
    sourceLinks: [
      "https://www.thehindu.com/news/national/telangana/telangana-assembly-passes-fire-service-amendment-bill-amid-opposition-concerns/article71865029.ece",
      "https://newsmeter.in/regional/telangana/new-fire-safety-law-in-telangana-who-needs-a-fire-noc-and-who-is-exempt-782225",
      "https://hyderabadmail.com/telangana-fire-services-amendment-bill-risk-based-safety-norms/",
      "https://www.thehansindia.com/news/cities/hyderabad/telangana-assembly-passes-fire-safety-amendment-bill-1157004",
      "https://x.com/regpaper1/status/2137509482238234930",
    ],
    publishedDetected:
      "Passed 28 Dec 2026 (Assembly); NewsMeter published 28 Dec 2026, 7:39 PM IST; @regpaper1 posted 28 Dec 2026, 4:52 PM IST; detected 29 Dec 2026, 9:40 AM IST",
    sourceCount: 5,
    verification: "Officially confirmed",
    trendLevel: "Breaking",
    realEstateImpact:
      "High — Directly changes approval requirements for residential construction across Hyderabad.",
    impactLevel: "High",
    impactExplanation:
      "Directly changes approval requirements for residential construction across Hyderabad.",
    corridorIds: [
      "south-airport",
      "west-it",
      "core-ghmc",
      "north-west",
      "north-east",
      "outer-south-west",
    ],
    relatedHandles: ["@regpaper1"],
  },
  {
    id: "nh65-hyderabad-vijayawada",
    headline:
      "Union Cabinet Approves ₹10,287.08-Crore Six-Laning of 226.30-km Hyderabad–Vijayawada NH-65 Corridor",
    category: "Infrastructure",
    location:
      "East Hyderabad–Vijayawada NH-65 Corridor (Malkapur to Gollapudi; Hayathnagar–Choutuppal–Yadadri–Nalgonda–Suryapet belt)",
    whatHappened:
      "On December 24, 2026, the Cabinet Committee on Economic Affairs, chaired by PM Narendra Modi, approved the ₹10,287.08-crore six-lane expansion of the 226.30-km Hyderabad–Vijayawada section of NH-65 (Malkapur to Gollapudi) under the BOT Toll model. The upgrade targets a 2.5-year completion timeline and aims to cut travel time from about 4.5 hours to about 3 hours.",
    whyItMatters:
      "Strengthens East Hyderabad's inter-state highway backbone, benefiting warehousing/logistics parks, plotted layouts, and residential corridors along Malkapur–Choutuppal–Yadadri. @HydREGuide also noted near-term construction-phase traffic disruption risks.",
    sourceLinks: [
      "https://m.economictimes.com/industry/transportation/roadways/cabinet-clears-rs-10287-crore-six-laning-of-hyderabad-vijayawada-highway/articleshow/137010556.cms",
      "https://ianslive.in/cabinet-greenlights-6-laning-of-nh-65s-hyderabad-vijayawada-section-for-rs-10287-crore--20261224154203",
      "https://hyderabadmail.com/hyderabad-vijayawada-nh65-six-laning-ccea-approval/",
      "https://newsmeter.in/hyderabad/hyderabad-vijayawada-in-3-hours-centre-approves-rs-10-287-crore-six-lane-nh-65-project-781967",
      "https://x.com/IndianTechGuide/status/2136068176706175119",
      "https://x.com/hydinfra/status/2136059941039562832",
      "https://x.com/HydUrbanRealty/status/2136047881287286824",
      "https://x.com/HydREGuide/status/2136070157189697725",
      "https://x.com/SaiKris74425063/status/2136301075754037759",
    ],
    publishedDetected:
      "Published 24 Dec 2026, 3:13 PM IST; Detected 25 Dec 2026, 9:15 AM IST",
    sourceCount: 9,
    verification: "Officially confirmed",
    trendLevel: "Breaking",
    realEstateImpact:
      "High — Major inter-state highway catalyst for East Hyderabad land appreciation, industrial/warehousing absorption, and residential plotted developments.",
    impactLevel: "High",
    impactExplanation:
      "Major inter-state highway catalyst for East Hyderabad land appreciation, industrial/warehousing absorption, and residential plotted developments.",
    corridorIds: ["core-ghmc"],
    relatedHandles: [
      "@IndianTechGuide",
      "@hydinfra",
      "@HydUrbanRealty",
      "@HydREGuide",
      "@SaiKris74425063",
    ],
  },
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
      "CM Revanth Reddy Urges Immediate Central Nod for ₹38,595-Crore Hyderabad Metro Phase-II and Announces Works to Begin in 3 Months",
    category: "Infrastructure",
    location:
      "Hyderabad Metropolitan Region (7 proposed Phase-II corridors spanning 122.9 km)",
    whatHappened:
      "Telangana CM A. Revanth Reddy met Union Housing & Urban Affairs Minister Manohar Lal Khattar in New Delhi seeking immediate clearance for the 122.9-km, ₹38,595-crore Hyderabad Metro Phase-II proposed as a 50:50 Centre–State JV. He noted more than two years of delay since DPR submission has escalated costs by about ₹2,000 crore per year, and said Telangana will wait three months for Central approval before starting Phase-II works on its own if required. This updates the earlier Phase-I takeover / Phase-II delay story; it is not a Central approval. Update (26 Dec 2026): Deccan Chronicle, citing official sources, reports the state will wait until March 2027 for Central approval and plans to begin Phase-II work in April 2027 even without Central funding. Low-interest loans are the preferred route (Phase I was funded by PFC at ~7%); otherwise the state may monetise part of the nearly 200 acres held by HMRL in Miyapur, Uppal and Falaknuma. Implementation model and funding pattern are not yet finalised. Corridors: Nagole–Shamshabad Airport (36.8 km), Raidurg–Kokapet Neopolis (11.6 km), MGBS–Chandrayangutta (7.5 km), Miyapur–Patancheru (13.4 km), LB Nagar–Hayathnagar (7.1 km), JBS–Medchal (24.5 km), JBS–Shamirpet (22 km). The self-funding/land-monetisation plan is credibly reported, not officially announced. Update (28 Dec 2026): Telangana BJP MPs met PM Modi in Parliament and urged priority for Hyderabad Metro Phase-II and RRR; MPs said the PM responded positively (credibly reported, no official approval).",
    whyItMatters:
      "Metro Phase-II is a primary transit driver for peripheral appreciation. The 3-month timeline signals urgency, but analysts flagged skepticism about full-scale execution without Central equity or approvals. Possible HMRL land monetisation at Miyapur, Uppal and Falaknuma could bring large land parcels to market near existing metro stations.",
    sourceLinks: [
      "https://timesofindia.indiatimes.com/city/hyderabad/after-operating-hyderabad-metros-69-km-phase-i-for-nearly-nine-years-lt-exits-as-telangana-govt-completes-takeover-assumes-rs-13600-crore-debt-and-pays-company-rs-2000-crore-as-a-one-time-settlement/articleshow/136777918.cms",
      "https://telanganatoday.com/revanth-reddy-urges-centre-to-approve-hyderabad-metro-phase-ii",
      "https://x.com/hydinfra/status/2133060554449469630",
      "https://x.com/HydREGuide/status/2135937819801780469",
      "https://www.thehindu.com/news/national/telangana/cm-confident-of-centres-support-to-start-metro-phase-ii-in-three-months/article71853831.ece",
      "https://realty.economictimes.indiatimes.com/news/infrastructure/telangana-cm-seeks-early-nod-from-centre-for-hyderabad-metro-phase-ii-says-delay-costing-2000-crore-a-year/137002705",
      "https://www.deccanchronicle.com/southern-states/telangana/cm-revanth-hyderabad-metro-phase-ii-works-to-begin-in-3-months-2017145",
      "https://metrorailnews.in/hyderabad-metro-phase-2-revanth-reddy-annual-cost-escalation/",
      "https://x.com/HydREGuide/status/2136084783876944367",
      "https://x.com/HydUrbanRealty/status/2136120522832547976",
      "https://x.com/hyderabadprop/status/2136305168019067124",
      "https://x.com/SaiKris74425063/status/2136303482743464283",
      "https://www.deccanchronicle.com/southern-states/telangana/telangana-eyes-own-funding-for-metro-phase-ii-2017674",
      "https://www.deccanchronicle.com/southern-states/telangana/modi-tells-bjp-mps-to-stay-among-people-and-promises-that-the-centre-will-continue-to-back-states-growth-2018236",
      "https://x.com/SaiKris74425063/status/2137742608936182114",
    ],
    publishedDetected:
      "24–25 Dec 2026; Detected 25 Dec 2026, 9:15 AM IST; Updated 26 Dec 2026, 10:11 PM IST (Deccan Chronicle); Detected 27 Dec 2026, 9:25 AM IST; Update 28 Dec 2026 (BJP MPs meet PM Modi; Deccan Chronicle and @SaiKris74425063 29 Dec 2026, 8:18 AM IST); Detected 29 Dec 2026, 9:40 AM IST",
    sourceCount: 11,
    verification: "Officially confirmed",
    trendLevel: "Breaking",
    realEstateImpact:
      "High — Transit-led pricing depends on whether Central approval or state-backed tenders materialize within the 3-month window.",
    impactLevel: "High",
    impactExplanation:
      "Transit-led pricing depends on whether Central approval or state-backed tenders materialize within the 3-month window.",
    corridorIds: ["core-ghmc"],
    relatedHandles: [
      "@hydinfra",
      "@HydREGuide",
      "@HydUrbanRealty",
      "@hyderabadprop",
      "@SaiKris74425063",
    ],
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
      "Telangana Global Summit 2026 attracted ₹9.70 lakh crore in investment MoU pledges, with data centres accounting for ₹4.30 lakh crore. The Chandanvelly–Hayathabad corridor now aggregates ~3 GW of existing and planned capacity across AWS, Microsoft, CtrlS, AdaniConnex, TCS Hypervault, Airtel Nxtra, and Blackstone's Infisphere. Watch item (26 Dec 2026, single source): Andhra Jyothy, citing reliable sources, reports the Telangana government is considering a 'deemed-to-be licence', SEZ status and open-market power purchase permission for upcoming data centres, to be discussed at an upcoming Cabinet meeting. The state energy department estimates data-centre demand could reach 13,802 MW by 2032 if all MoUs materialise; 2026 summit MoUs covered 11,075 MW of data-centre capacity. This is a proposal under consideration, not a decision.",
    whyItMatters:
      "Hyperscale data centres require contiguous industrial land, dedicated substations, and fibre corridors, anchoring institutional capital in South-West Hyderabad. Note: Summit figures represent MoU pledges rather than disbursed capital.",
    sourceLinks: [
      "https://www.business-standard.com/economy/news/telangana-attracts-9-7-trillion-investment-pledges-at-global-summit-2026-126120901246_1.html",
      "https://www.business-standard.com/economy/news/data-centres-lead-3-trillion-investment-push-at-telangana-global-summit-126120801388_1.html",
      "https://x.com/HydREGuide/status/2135037395573837908",
      "https://www.andhrajyothy.com/2026/telangana/hyderabad/telangana-plans-deemed-licence-sez-status-data-centres-open-market-power-purchase-1589388.html",
    ],
    publishedDetected:
      "21 Dec 2026, 9:09 PM IST; Policy watch reported 26 Dec 2026, 5:42 AM IST (Andhra Jyothy); Detected 27 Dec 2026, 9:25 AM IST",
    sourceCount: 4,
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
    id: "tg-rera-23-enforcement",
    headline:
      "Telangana RERA Issues Enforcement Orders in 23 Builder Violation Cases, Levying Penalties and Ordering Buyer Refunds",
    category: "Government",
    location:
      "Hyderabad & HMDA Peripheral Corridors (including Puppalaguda and Velimela)",
    whatHappened:
      "TG RERA passed orders across 23 matters against developers for RERA Act breaches, including pre-registration bookings, collecting over 10% without registered sale agreements, selling unregistered flats/plots, and advertising unauthorised amenities. Named penalties include ₹2.10 crore on Greenspace Housing & Engineers (Marvel, Puppalaguda), ₹1.11 crore on RSR Greenway Infra (Garden View, Velimela), ₹50 lakh on Aaditri Housing, ₹25.85 lakh each on JVS Infra Developers, Myron Homes, and Sri Hara Developers (Sri Gokulam), ₹21.28 lakh on Lahari Infra Projects, ₹20.58 lakh on BGR Developers, about ₹12 lakh on Raja Infra, plus a ₹39.41 lakh refund order with 11.05% interest against Urbanrise Builders LLP.",
    whyItMatters:
      "Stricter enforcement against pre-launch and unregistered sales raises compliance risk for mid-tier or unregistered ventures and reinforces buyer preference for RERA-compliant developers.",
    sourceLinks: [
      "https://www.newindianexpress.com/states/telangana/2026/Dec/24/telangana-rera-penalises-builders-in-23-cases-orders-refunds-and-project-completion-deadlines",
      "https://x.com/XpressHyderabad/status/2135986332245844369",
    ],
    publishedDetected:
      "Published 24 Dec 2026, 4:03 AM IST; Detected 25 Dec 2026, 9:15 AM IST",
    sourceCount: 2,
    verification: "Officially confirmed",
    trendLevel: "High",
    realEstateImpact:
      "High — Direct compliance impact on developers operating pre-launch or unregistered schemes.",
    impactLevel: "High",
    impactExplanation:
      "Direct compliance impact on developers operating pre-launch or unregistered schemes.",
    corridorIds: ["core-ghmc", "west-it"],
    relatedHandles: ["@XpressHyderabad"],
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
    id: "anarock-2026-annual-hyderabad-sales",
    headline:
      "Anarock 2026: Hyderabad Leads Top-7 Cities With 12% Sales Growth to 50,155 Homes as Launches Surge 58% to a Record 68,420 Units",
    category: "Market Trend",
    location: "Hyderabad (citywide)",
    whatHappened:
      "Anarock Research data published 28 Dec 2026: housing sales across India's top 7 cities rose just 1% in 2026 to ~3.99 lakh units while launches hit an all-time high of 4,69,640 units (+12%). Hyderabad recorded the highest sales growth: +12% to 50,155 units (from 44,885) and the sharpest supply jump: launches +58% to 68,420 units. Average residential prices across the 7 cities rose 7% to ~₹9,890/sq ft. Share of homes above ₹1.5 crore in new supply rose to 46% from 42%.",
    whyItMatters:
      "Confirms Hyderabad as the strongest-growing major housing market of 2026, but supply grew far faster than sales, pointing to rising unsold inventory, sharper project selection and buyer negotiating power, especially in premium West-corridor launches. Note: this full-year view differs from PropEquity's Q4-only data (Hyderabad -3% YoY in Oct–Dec); different agencies, periods and methodologies, not a contradiction to resolve silently.",
    sourceLinks: [
      "https://www.businessworld.in/article/housing-sales-rise-1-in-2026-new-launches-hit-record-high-anarock-640248",
      "https://m.economictimes.com/markets/digital-real-estate/housing-sales-rise-1-to-3-99-lakh-units-in-2026-value-up-2-to-rs-6-13-lakh-cr-anarock/articleshow/137106118.cms",
      "https://wrenews.com/anarock-housing-sales-in-indias-top-seven-cities-rise-1-to-399035-units-in-2026-as-new-launches-hit-record-469640/",
      "https://x.com/regpaper1/status/2137473522037567789",
      "https://x.com/HydUrbanRealty/status/2137531196850757877",
    ],
    publishedDetected:
      "Published 28 Dec 2026 (BW Businessworld, ET); @regpaper1 posted 28 Dec 2026, 2:29 PM IST; @HydUrbanRealty posted 28 Dec 2026, 6:18 PM IST; detected 29 Dec 2026, 9:40 AM IST",
    sourceCount: 5,
    verification: "Credibly reported",
    trendLevel: "High",
    realEstateImpact:
      "High — Sets the 2026 benchmark for Hyderabad demand vs supply; oversupply risk is the key takeaway for investors.",
    impactLevel: "High",
    impactExplanation:
      "Sets the 2026 benchmark for Hyderabad demand vs supply; oversupply risk is the key takeaway for investors.",
    corridorIds: ["core-ghmc", "west-it"],
    relatedHandles: ["@regpaper1", "@HydUrbanRealty"],
  },
  {
    id: "rrr-north-ccea-approval",
    headline:
      "RRR North (161.51 km) Awaits Union Cabinet Nod; Telangana Says Works Start Within 2–3 Months of Clearance, NHAI Bids Due 14 Jan 2027",
    category: "Infrastructure",
    location:
      "Regional Ring Road North: Sangareddy – Narsapur – Tupran – Gajwel – Jagadevpur – Bhongir – Choutuppal (Hyderabad outer region)",
    whatHappened:
      "R&B Minister Komatireddy Venkat Reddy told the Telangana Legislative Council (28 Dec 2026) that the 161.51-km six-lane northern section of the RRR is pending before the PPP Appraisal Committee and then the Union Cabinet (CCEA). NHAI has invited Hybrid Annuity Model bids with 14 Jan 2027 as the last date, though the tender may be postponed if clearance is delayed. Construction is expected to start within 2–3 months of approval and finish in about 2.5 years. The alignment (approved by MoRTH on 27 Dec 2024) is incorporated in the HMDA Master Plan; Hyderabad Growth Corridor Ltd coordinates land acquisition. Separately, Telangana BJP MPs (with Union Ministers G. Kishan Reddy and Bandi Sanjay) met PM Modi in Parliament and urged priority for RRR and Hyderabad Metro Phase-II; MPs said the PM responded positively (as reported, not an official approval).",
    whyItMatters:
      "RRR North is the key trigger for land and plotted-development values along the Sangareddy–Gajwel–Bhongir–Choutuppal arc and for logistics/industrial parks north of ORR. Cabinet approval and bid award are the milestones to watch; until then timelines remain uncertain.",
    sourceLinks: [
      "https://hyderabadmail.com/rrr-north-construction-ccea-approval-komatireddy/",
      "https://www.telugu360.com/regional-ring-road-northern-stretch-awaits-centres-nod-works-to-begin-within-three-months-of-approval/",
      "https://www.bizzbuzz.news/State/Telangana/northern-rrr-work-to-begin-in-three-months-1422666",
      "https://www.deccanchronicle.com/southern-states/telangana/modi-tells-bjp-mps-to-stay-among-people-and-promises-that-the-centre-will-continue-to-back-states-growth-2018236",
      "https://x.com/TOIHyderabad/status/2137493027799310394",
      "https://x.com/HydUrbanRealty/status/2137561861650616639",
      "https://x.com/SaiKris74425063/status/2137742608936182114",
    ],
    publishedDetected:
      "Hyderabad Mail published 28 Dec 2026, 2:33 PM IST; @TOIHyderabad posted 28 Dec 2026, 3:47 pm IST; @SaiKris74425063 posted 29 Dec 2026, 8:18 AM IST; detected 29 Dec 2026, 9:40 AM IST",
    sourceCount: 7,
    verification: "Officially confirmed",
    trendLevel: "High",
    realEstateImpact:
      "High — A pending central approval that would unlock the northern growth arc; not yet sanctioned.",
    impactLevel: "High",
    impactExplanation:
      "A pending central approval that would unlock the northern growth arc; not yet sanctioned.",
    corridorIds: ["core-ghmc", "north-west", "north-east"],
    relatedHandles: ["@HydUrbanRealty", "@SaiKris74425063"],
  },
  {
    id: "ecsbc-green-rating-2028",
    headline:
      "Draft ECSBC Rules 2026: Green/Energy Rating to Be Mandatory for New Buildings of 20,000 sq m+ From 1 Jan 2028",
    category: "Government",
    location:
      "National draft rule; applies to large Hyderabad residential, commercial and office projects (Financial District, Kokapet, Neopolis, HITEC City etc.)",
    whatHappened:
      "The Union Ministry of Power published draft Energy Conservation and Sustainable Building Code Rules, 2026 (G.S.R. 1051(E), dated 7 Dec 2026) proposing that new office, commercial, residential or mixed-use buildings/complexes of 20,000 sq m+ built-up area get a minimum BEE 3-star / GRIHA 3-star / IGBC Gold / LEED Gold / GEM-3 rating from 1 Jan 2028; provisional rating with the building plan and final rating with the occupancy certificate. It is a draft open for public comment, not final. Recirculated by watchlist accounts on 28 Dec.",
    whyItMatters:
      "Most large Hyderabad gated communities and office campuses exceed 20,000 sq m, so if notified it adds design and certification cost and timelines for projects planned for 2028+, and favours Grade-A developers already building green.",
    sourceLinks: [
      "https://www.moneycontrol.com/news/business/new-green-building-rules-from-2028-large-projects-to-face-mandatory-ratings-14112569.html",
      "https://timesofindia.indiatimes.com/india/govt-revises-green-building-norms-proposes-mandatory-ratings-from-jan-2028/articleshow/136799010.cms",
      "https://www.cnbctv18.com/real-estate/green-certification-may-become-mandatory-for-large-buildings-from-2028-rules-validity-explained-20056548.htm",
      "https://x.com/IndianTechGuide/status/2137539860504145946",
      "https://x.com/regpaper1/status/2137451605490606469",
    ],
    publishedDetected:
      "Draft dated 7 Dec 2026; @regpaper1 posted 28 Dec 2026, 1:02 PM IST; @IndianTechGuide posted 28 Dec 2026, 6:53 PM IST; detected 29 Dec 2026, 9:40 AM IST",
    sourceCount: 5,
    verification: "Credibly reported",
    trendLevel: "Medium",
    realEstateImpact:
      "Medium — Future compliance cost for large projects; draft only.",
    impactLevel: "Medium",
    impactExplanation:
      "Future compliance cost for large projects; draft only.",
    corridorIds: ["core-ghmc", "west-it"],
    relatedHandles: ["@IndianTechGuide", "@regpaper1"],
  },
  {
    id: "propequity-q4-2026-housing-sales",
    headline:
      "PropEquity: Hyderabad Q4 2026 Housing Sales Dip 3% YoY to 13,498 Units as Top-9-City Sales Fall 8% and New Supply Drops 16%",
    category: "Market Trend",
    location: "Hyderabad (citywide)",
    whatHappened:
      "PropEquity data reported on 26 Dec 2026 shows housing sales across India's top 9 cities fell 8% YoY to 1,02,818 units in Oct–Dec 2026, while new supply fell 16% to 95,008 units. Hyderabad sales dipped 3% to 13,498 units from 13,901. Bengaluru rose 2% to 16,270, Chennai rose 1% to 5,045, Mumbai fell 6% to 10,498, Pune fell 5% to 19,397, and Delhi-NCR fell 22%.",
    whyItMatters:
      "Hyderabad's 3% dip is milder than the 8% national decline, which suggests demand is cooling but holding. Read alongside the November registrations fall (27% YoY) and softer West-corridor resale quotes, it points to buyer-favourable pricing and more cautious developer launches. Lower national new supply could help existing inventory get absorbed.",
    sourceLinks: [
      "https://www.business-standard.com/industry/news/housing-sales-fall-8-to-103-000-units-across-9-cities-in-oct-dec-report-126122600464_1.html",
      "https://www.hindustantimes.com/real-estate/housing-sales-in-top-nine-cities-fall-8-to-1-03-lakh-units-in-q4-2026-delhi-ncr-leads-decline-propequity-101798284564503.html",
      "https://dailypioneer.com/business/housing-sales-fall-8-across-9-cities-in-q4-as-fresh-supply-declines",
      "https://wrenews.com/propequity-reports-housing-sales-across-indias-top-nine-cities-fell-8-to-102818-units-in-october-december-as-new-launches-dropped-16/",
      "https://x.com/hyderabadprop/status/2137385598830903376",
    ],
    publishedDetected:
      "Reported 26 Dec 2026 (Business Standard, Hindustan Times, The Daily Pioneer); @hyderabadprop post 28 Dec 2026, 8:40 AM IST; Detected 28 Dec 2026, 9:35 AM IST",
    sourceCount: 4,
    verification: "Credibly reported",
    trendLevel: "Medium",
    realEstateImpact:
      "Medium — A moderate citywide demand cooling signal, milder than the national trend. It supports buyer negotiating power, not a price collapse.",
    impactLevel: "Medium",
    impactExplanation:
      "A moderate citywide demand cooling signal, milder than the national trend. It supports buyer negotiating power, not a price collapse.",
    corridorIds: ["core-ghmc", "west-it"],
    relatedHandles: ["@hyderabadprop"],
  },
  {
    id: "hyderabad-airport-102-destinations",
    headline:
      "GMR Hyderabad International Airport Crosses 100-Destination Milestone in 2026, Now Connecting 102 Destinations Across 19 Countries",
    category: "Infrastructure",
    location:
      "Rajiv Gandhi International Airport, Shamshabad (South / Airport corridor)",
    whatHappened:
      "Per a GMR Hyderabad International Airport release, the airport crossed the 100-destination mark in calendar 2026 and now connects 102 destinations (74 domestic, 28 international) across 19 countries with 35 airline partners. 2026 additions include direct services to Tashkent (first direct South India–Central Asia link), Solapur and Jewar, resumed flights to Phuket, Malé and Bangkok (Don Mueang), and new international airline partners Centrum Air and flyadeal.",
    whyItMatters:
      "Wider air connectivity strengthens Hyderabad's pull for GCCs, global business travel and hospitality, and reinforces the Shamshabad / GMR Aerocity airport-city ecosystem (warehousing, logistics, hotels, offices) that is already a South Hyderabad growth driver.",
    sourceLinks: [
      "https://www.thehindubusinessline.com/economy/logistics/gmr-hyd-intl-airport-crosses-100-destination-milestone/article71858689.ece",
      "https://telanganatoday.com/hyderabad-airport-crosses-100-destinations",
      "https://www.cnbctv18.com/business/aviation/gmr-aero-led-hyderabad-airport-crosses-100-destination-milestone-20061018.htm",
      "https://x.com/hydinfra/status/2136826671982661697",
      "https://x.com/FutureHyderabad/status/2137028749904294379",
    ],
    publishedDetected:
      "Published 26 Dec 2026, 2:59 PM IST (BusinessLine); Detected 27 Dec 2026, 9:25 AM IST",
    sourceCount: 5,
    verification: "Officially confirmed",
    trendLevel: "Medium",
    realEstateImpact:
      "Medium — supportive demand signal for the Shamshabad / airport corridor and GMR Aerocity; a milestone, not a new capex project.",
    impactLevel: "Medium",
    impactExplanation:
      "Supportive demand signal for the Shamshabad / airport corridor and GMR Aerocity; a milestone, not a new capex project.",
    corridorIds: ["south-airport"],
    relatedHandles: ["@hydinfra", "@FutureHyderabad"],
  },
  {
    id: "hyderabad-hsr-telangana-rail",
    headline:
      "CM Revanth Reddy Urges Centre to Finalise Three Hyderabad High-Speed Rail Corridors & Fast-Track Telangana Rail Projects",
    category: "Infrastructure",
    location:
      "Hyderabad & Wider Telangana Rail Network (Hyderabad–Pune–Mumbai, Hyderabad–Bengaluru, Hyderabad–Chennai HSR; Vikarabad–Krishna, Dornakal–Gadwal, Bandar Port Freight Corridor / RRR Dry Port, 362-km Regional Ring Rail)",
    whatHappened:
      "On December 25, 2026, Telangana CM A. Revanth Reddy met Union Railway Minister Ashwini Vaishnaw in New Delhi seeking Centre–State talks to finalise alignments, stations, and depots for the three Union Budget 2026–27 high-speed rail corridors (alignments already submitted to NHSRCL), offering land-for-land exchange or financial support. He also sought early approval for the 130-km Vikarabad–Krishna line (estimated ₹2,750 crore), 296-km Dornakal–Gadwal line, faster survey/DPR work on the 300-km Hyderabad–Amaravati–Bandar Port freight corridor (with proposed dry port near the RRR), and action on the 362-km Regional Ring Rail. No Central approval or timeline was announced.",
    whyItMatters:
      "Finalised HSR station locations and a port freight link with a dry port near the RRR would shape long-term land and logistics value along the RRR belt, though for now this is a state request rather than a sanctioned catalyst.",
    sourceLinks: [
      "https://www.thehindu.com/news/national/telangana/revanth-reddy-urges-centre-to-fast-track-high-speed-rail-corridors/article71855995.ece",
      "https://hyderabadmail.com/revanth-reddy-telangana-railway-projects-vikarabad-krishna-bandar-port/",
      "https://www.thehansindia.com/news/cities/hyderabad/cm-revanth-urges-vaishnaw-expedite-high-speed-railway-projects-in-tg-1155771",
      "https://www.aninews.in/news/national/general-news/telangana-cm-reddy-urges-ashwini-vaishnaw-to-expedite-high-speed-rail-corridors-key-railway-projects-in-state20261225184733/",
      "https://www.hindustantimes.com/india-news/revanth-reddy-meets-ashwini-vaishnaw-urges-centre-to-fast-track-high-speed-rail-corridors-in-telangana-101798201387441.html",
      "https://www.newindianexpress.com/states/telangana/2026/Dec/25/telangana-cm-urges-ashwini-vaishnaw-to-speed-up-approvals-for-multiple-rail-corridors",
      "https://www.cnbctv18.com/india/telangana-cm-revanth-reddy-seeks-fast-tracking-of-high-speed-rail-corridors-key-railway-projects-20060751.htm",
      "https://www.siasat.com/revanth-urges-vaishnaw-to-fast-track-key-telangana-rail-projects-3607823/",
      "https://x.com/SaiKris74425063/status/2136667672721162706",
      "https://x.com/SwarajyaMag/status/2136703033111404893",
    ],
    publishedDetected:
      "Published 25–26 Dec 2026 (IST); Detected 26 Dec 2026, 12:40 PM IST",
    sourceCount: 8,
    verification: "Officially confirmed",
    trendLevel: "Medium",
    realEstateImpact:
      "Medium — Long-term connectivity watch for future HSR station zones, the RRR / Regional Ring Rail belt, and logistics land once alignments are approved.",
    impactLevel: "Medium",
    impactExplanation:
      "Long-term connectivity watch for future HSR station zones, the RRR / Regional Ring Rail belt, and logistics land once alignments are approved.",
    corridorIds: ["core-ghmc"],
    relatedHandles: ["@SaiKris74425063", "@SwarajyaMag"],
  },
  {
    id: "wework-amgen-phoenix-equinox",
    headline:
      "Amgen Becomes Hyderabad's Largest Life Sciences GCC by Office Footprint (~8.14 Lakh Sq Ft) After ₹464.20-Crore WeWork Deal at Phoenix Equinox",
    category: "Investment",
    location:
      "Phoenix Equinox, Hyderabad (2 floors in Tower 1 and 3 floors in Tower 2)",
    whatHappened:
      "In an exchange filing dated December 25, 2026, WeWork India reported a 31-month managed-office agreement with Amgen Technology Private Limited covering about 3,13,633 sq ft worth ₹464.20 crore (excluding taxes), with phased handovers on Feb 15, 2027 (1,23,231 sq ft), Mar 22, 2027 (53,424 sq ft), and Jul 1, 2027 (1,36,978 sq ft). WeWork had leased the space in November 2026 and is now operating and commercialising it for Amgen. Update 28 Dec 2026: Following the 3.14 lakh sq ft WeWork managed-office deal, Amgen's total leased Hyderabad footprint is reported at about 8.14 lakh sq ft, including about 5 lakh sq ft already leased at RMZ Spire. Watchlist accounts report this overtakes Novartis (about 8 lakh sq ft), making Amgen the city's largest life sciences GCC by office space. @HydREGuide calculates the ₹464 crore, 31-month deal works out to about ₹474/sq ft/month. That figure is the account's own analysis and has not been independently verified.",
    whyItMatters:
      "A major life-sciences GCC committing to over 3 lakh sq ft reinforces Hyderabad's managed-office and Grade-A commercial demand, though it absorbs already-leased space rather than adding new supply. A life sciences GCC overtaking Novartis on footprint strengthens Hyderabad's position as India's life sciences GCC hub and supports premium West-corridor Grade-A and managed-office rents.",
    sourceLinks: [
      "https://www.cnbctv18.com/market/wework-india-share-price-bags-rs-464-crore-managed-office-deal-with-hyderabad-amgen-tech-co-working-20060865.htm",
      "https://x.com/HydUrbanRealty/status/2136678480310083728",
      "https://x.com/ETNOWlive/status/2136441522216374775",
      "https://x.com/abhinavaduri9/status/2136689395457761752",
      "https://x.com/HydREGuide/status/2137181236200349710",
      "https://x.com/FutureHyderabad/status/2137381637004640293",
      "https://x.com/mtree_hyd/status/2137201753628278864",
      "https://m.economictimes.com/industry/services/property-/-cstruction/amgen-expands-global-capability-centre-in-hyderabad-with-500000-sq-ft-lease/articleshow/117945589.cms",
    ],
    publishedDetected:
      "Filing dated 25 Dec 2026; CNBC TV18 26 Dec 2026, 8:47 AM IST; footprint update via @HydREGuide 27 Dec 2026, 7:08 PM IST and @FutureHyderabad 28 Dec 2026, 8:24 AM IST; Detected 28 Dec 2026, 9:35 AM IST",
    sourceCount: 4,
    verification: "Credibly reported",
    trendLevel: "High",
    realEstateImpact:
      "Medium — A life sciences GCC overtaking Novartis on footprint strengthens Hyderabad's position as India's life sciences GCC hub and supports premium West-corridor Grade-A and managed-office rents.",
    impactLevel: "Medium",
    impactExplanation:
      "A life sciences GCC overtaking Novartis on footprint strengthens Hyderabad's position as India's life sciences GCC hub and supports premium West-corridor Grade-A and managed-office rents.",
    corridorIds: ["west-it"],
    relatedHandles: [
      "@HydUrbanRealty",
      "@ETNOWlive",
      "@abhinavaduri9",
      "@HydREGuide",
      "@FutureHyderabad",
      "@mtree_hyd",
    ],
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
