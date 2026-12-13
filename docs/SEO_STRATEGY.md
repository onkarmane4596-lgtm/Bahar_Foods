# SEO Strategy — The Bahar Foods

- **Localized Routing:** `/mr` (default Marathi) and `/en` (English), with `/` redirecting to `/mr`.
- **Canonical & Hreflang:** Every storefront route emits `alternates.canonical` and `mr-IN`, `en-IN`, `x-default` `hreflang` links via `buildLocalizedMetadata`.
- **Structured Data:** `LocalBusiness` JSON-LD on homepage; `Product` JSON-LD on `/[locale]/product/[slug]`.
- **Regional Focus:** Primary — Mayani, Khatav, Man Taluka, Satara; Secondary — Vita, Vaduj, Dahiwadi, Mhaswad, Sangli, Kolhapur, Pune.
- **Indexing Hygiene:** `robots.ts` blocks `/admin`, `/api`, `/mr/account`, and `/en/account`.
