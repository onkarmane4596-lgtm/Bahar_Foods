# Changelog

## 0.2.0 — Phase 02 Luxury Storefront UI/UX (2026-12-01)
- Upgraded Cart Drawer to native `<dialog>` with `showModal()`, `closedby="any"`, light-dismiss fallback, and `overscroll-behavior: contain`.
- Added reduced-motion-safe GSAP + ScrollTrigger editorial reveals (`src/components/home/gsap-reveal.tsx`).
- Elevated Hero, Brand Values, Category Showcase, Brand Story, and Regional Identity sections with luxury editorial framing.
- Added tactile add-to-bag confirmation feedback, PDP quantity selector, and `BreadcrumbList` JSON-LD.

## 0.1.0 — Phase 01 Foundation (2026-12-01)
- Initialized Next.js 16 App Router, TypeScript strict mode, Tailwind CSS v4, ESLint, Prettier, Vitest, and Playwright.
- Created Phase 01 Supabase migration (`20261201000001_phase01_foundation.sql`) and sample seed data (`supabase/seed.sql`).
- Implemented Marathi (`mr`) default and English (`en`) localization with `next-intl` and persistent Zustand cart.
- Built 14-section homepage foundation, `/shop`, `/product/[slug]`, `/account`, `/admin`, `/admin/login`, and `/api/health`.
- Added SEO metadata, `robots.ts`, `sitemap.ts`, and `LocalBusiness`/`Product` JSON-LD.
