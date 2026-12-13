# Architecture — The Bahar Foods

## Modular Monolith Layers
- **Routing & Presentation (`src/app`, `src/components`)**: Next.js App Router with `next-intl` `[locale]` segment (`mr`, `en`) and isolated `/admin` portal.
- **Domain Features (`src/features`)**: `auth/` (server session & role checks), `media/` (storage provider abstraction + client WebP optimization).
- **Repositories (`src/repositories`)**: `catalog-repository.ts` queries Supabase with graceful fallback to clearly marked Phase 01 sample data when tables are empty.
- **Validation & Utilities (`src/lib`)**: Zod schemas, integer paise currency formatting, Supabase SSR clients, SEO metadata & JSON-LD builders.
- **Client State (`src/stores`)**: Zustand persisted shopping bag (`bahar-foods-cart-v1`) preserved across Marathi/English language switches.

## Deviations from Suggested Structure
- `src/middleware.ts` is used alongside `next-intl` and Supabase SSR session refresh to protect `/admin` and route `/` to `/mr`.
- `src/app/layout.tsx` exports shared `next/font/google` font loaders (`Tiro_Devanagari_Marathi`, `Mukta`, `Cormorant_Garamond`, `Manrope`) so both `[locale]/layout.tsx` and `admin/layout.tsx` set their own `<html lang=...>` cleanly.
