# PropIT Intelligence

Executive real estate intelligence platform for the Hyderabad, Telangana market.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide icons
- Recharts

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run build
```

No environment variables are required.

## Deploy on Vercel

Import this repository into Vercel. The default Next.js build settings are sufficient:

- Framework: Next.js
- Build command: `npm run build`
- Output: Next.js default

## Views

1. **Hot Topics** — KPI bar, breaking spotlight, filters, topic cards with clickable platform-tagged source chips, and an 11-field intelligence drawer with Copy Brief.
2. **Corridors** — Six Hyderabad growth corridors with Recharts market-pulse charts. Selecting a corridor filters the feed.
3. **Daily Log** — Day-to-day intelligence summaries. Future daily runs append a new object in `src/data/dailySummaries.ts`.
4. **Watchlist** — Live `@propitIndia` follows plus additional sources, with search, tier/platform/followed filters, card/table views, and local add/mute/remove.
5. **Export** — One-click JSON / JSONL downloads and a copyable `/api/training-data` endpoint for agentic AI training.

## Training data API

- `GET /api/training-data` — versioned JSON (`schemaVersion: "1.0.0"`)
- `GET /api/training-data?format=jsonl` — newline-delimited training records

Last verified intelligence scan: 26 Dec 2026, 12:40 PM IST (UTC+5:30).
`@propitIndia` following list synced: 24 Dec 2026, 4:25 PM IST (UTC+5:30).
