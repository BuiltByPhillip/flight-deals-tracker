# FlightWatch ✈️

A full-stack flight price tracking platform built with Next.js 15. Users set up price alerts for specific routes and receive notifications when tickets drop below their target budget.

## Features

- **Flight price tracking** — Create trackers for any route with custom max-price alerts
- **Live flight search** — Queries Kiwi Tequila API for real-time pricing across airlines
- **Smart layover fallback** — If no direct flights exist, automatically surfaces the cheapest alternative with stopovers
- **Dynamic destination images** — Fetches and caches city photos from Unsplash per tracker
- **Geolocation currency** — Auto-detects user's country via IP and sets the appropriate currency (USD/EUR/GBP/DKK)
- **Responsive UI** — Mobile-first design with animated expandable cards, skeleton loading, and smooth transitions
- **Secure auth** — Clerk authentication with Discord OAuth

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 |
| API | tRPC v11 (end-to-end type safety) |
| Database | PostgreSQL via Neon (serverless) |
| ORM | Drizzle ORM + Drizzle Kit migrations |
| Auth | Clerk + NextAuth v5 |
| Styling | Tailwind CSS 4 + Radix UI (shadcn/ui) |
| Animations | Framer Motion (motion/react) |
| Validation | Zod (client + server) |
| Testing | Vitest + Testing Library |
| Linting | Biome |
| Deployment | Vercel |

## Architecture

```
src/
├── app/                    # Next.js App Router (pages, layouts, components)
│   ├── components/ui/      # UI components: core, feature-specific, effects
│   └── hooks/              # Custom React hooks (currency, price, city image, etc.)
├── server/
│   ├── api/routers/        # tRPC routers: flightTrackers, kiwi, images, airports
│   ├── db/schema/          # Drizzle schema definitions (12 tables)
│   ├── dto/                # Data transfer objects
│   ├── mappers/            # Schema → DTO converters
│   └── services/           # Business logic (insert, delete, query)
├── trpc/                   # tRPC client configuration
├── lib/                    # Shared utilities and constants
└── env.js                  # Zod-validated environment variable schema
```

### Database schema

- `flight_trackers` — User-defined routes with origin, destination, dates, passenger config, and price ceiling
- `flight_tracker_results` — Historical price snapshots per tracker
- `users` — Clerk-synced user profiles
- `airports` / `municipalities` / `countries` — Geographic reference data
- `destination_images` — Cached Unsplash images keyed by city + country
- `currencies` / `ticket_classes` / `trip_types` — Lookup tables
- `memberships` / `short_links` — Membership tiers and shareable links

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database ([Neon](https://neon.tech) recommended)
- API keys: [Clerk](https://clerk.com), [Kiwi Tequila](https://tequila.kiwi.com), [Unsplash](https://unsplash.com/developers)

### Installation

```bash
git clone https://github.com/your-username/flight-deals-tracker.git
cd flight-deals-tracker
npm install
```

### Environment setup

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

### Database setup

```bash
npm run db:generate   # generate migration files
npm run db:push       # apply schema to database
```

For local development with a local PostgreSQL instance:

```bash
bash start-database.sh          # start local PostgreSQL via Docker
npx tsx scripts/seed-local.ts   # seed with airport/country reference data
```

### Development

```bash
npm run dev        # start dev server with Turbopack
npm run test       # run Vitest test suite
npm run typecheck  # TypeScript validation
npm run check      # Biome linting
```

## API Integrations

### Kiwi Tequila (flight data)
The `kiwi` tRPC router queries the Tequila API for flight results. It:
- Converts ISO dates to the DD/MM/YYYY format required by the API
- Supports round-trip and one-way searches with configurable stopovers
- Falls back to a 3-stopover search when no direct flights are available, returning the cheapest alternative alongside a fallback flag

### Unsplash (destination images)
The `images` tRPC router fetches and caches city photos:
1. Checks the `destination_images` table first
2. Searches Unsplash for `[city] city architecture travel`
3. Falls back to a country-level search if the city search returns nothing
4. Stores the result permanently for subsequent requests

## Testing

Tests are colocated with source files (`.test.ts` / `.test.tsx`). Run with:

```bash
npm test
```

CI runs tests across Node 18 and 20 on every push to `main` and `develop` via GitHub Actions.

## Environment Variables

See `.env.example` for the full list. All variables are validated at startup using Zod (`src/env.js`) — the app will throw a clear error if any required variable is missing or malformed.
