# Storage Strategy — The Bahar Foods

- **Provider Abstraction:** `MediaStorageProvider` (`src/features/media/storage.ts`) decouples callers from Supabase Storage so future migration to Cloudflare R2 or S3 requires implementing only one adapter.
- **Client-Side Optimization:** `optimizeImageForUpload` (`src/features/media/optimize.ts`) resizes images up to 1600px, converts to WebP, strips EXIF metadata, and targets ~100–250 KB per product image.
- **Bucket Policy:** `product-media` allows public read and admin-only write/update/delete, capped at 5 MB per object.
