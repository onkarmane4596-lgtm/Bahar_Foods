# The Bahar Foods (`the-bahar-foods`)

**Marathi:** द बहार फूड्स  
**Tagline:** चव अशी, जी जिभेवर रेंगाळेल!  
**Location:** Chandni Chowk, Vita–Mayani Road, Mayani, Khatav Taluka, Satara District, Maharashtra, India.

A modular, bilingual (Marathi default, English secondary) direct-to-consumer food e-commerce platform built with Next.js App Router, TypeScript, Tailwind CSS, `next-intl`, and Supabase.

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript (strict mode)
- **Styling & Motion:** Tailwind CSS v4, Lucide React, Motion
- **Localization:** `next-intl` (`/mr` default, `/en` secondary)
- **Backend:** Supabase (PostgreSQL, Auth, Storage, RLS)
- **State & Validation:** Zustand (persistent cart), React Hook Form, Zod
- **Testing:** Vitest, Testing Library, Playwright

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and publishable key.
2. Install dependencies: `npm install`
3. Apply `supabase/migrations/20261201000001_phase01_foundation.sql` and `supabase/seed.sql` to your Supabase project (see [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md)).
4. Run the development server: `npm run dev`
5. Open `http://localhost:3000` (redirects to `/mr`).

## Scripts

- `npm run dev` — Start local Next.js dev server
- `npm run build` — Production build
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run lint` — Run ESLint
- `npm run test` — Run Vitest unit tests
- `npm run test:e2e` — Run Playwright end-to-end tests

## Documentation

See [docs/](docs/) for architecture, database schema, security model, SEO strategy, and roadmap.
