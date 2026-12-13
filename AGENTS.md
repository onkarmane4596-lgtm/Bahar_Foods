# AGENTS.md — Engineering Rules for The Bahar Foods

## 1. Project Identity
- Project: `the-bahar-foods` (Marathi: द बहार फूड्स / English: The Bahar Foods)
- Default Locale: `mr` (Marathi). Secondary Locale: `en` (English).
- Root `/` always redirects to `/mr`.

## 2. Architecture & Modularity
- Use a **modular monolith** with React Server Components by default.
- Use `'use client'` only for interactive browser state (cart drawer, variant selector, language switcher, auth forms, client image optimizer).
- Keep data access in `src/repositories/`, domain logic in `src/features/`, validation in `src/lib/validation/`, and UI in `src/components/`.
- Do NOT introduce Express, Prisma, Firebase, WordPress, PHP, or a separate backend server.

## 3. Monetary & Data Integrity Rules
- Store all monetary amounts as **integer minor units (paise)** (`price_paise`, `compare_at_paise`).
- Never use floating-point arithmetic for prices, discounts, or totals. Use `src/lib/utilities/money.ts`.
- Never trust client-supplied prices, stock counts, or payment statuses.

## 4. Security & Supabase Rules
- Never expose `SUPABASE_SECRET_KEY`, `service_role`, or database passwords to client bundles, logs, or Git.
- Enable Row Level Security (RLS) on every table in `public`.
- Never use `user_metadata` or `auth.role()` in RLS policies; use `private.is_admin()` and `TO authenticated` / `TO anon` with `(select auth.uid())`.
- Validate all untrusted inputs with Zod.
- Do not index `/admin`, `/api`, or `/[locale]/account`.

## 5. Content & Claims Discipline
- Clearly flag development items with `is_sample = true` and a visible sample badge.
- Never fabricate certifications, nutritional facts, customer reviews, or unverified preservative-free / delivery timeline claims.

## 6. Quality Gates
Before concluding any change, run:
- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run build`
