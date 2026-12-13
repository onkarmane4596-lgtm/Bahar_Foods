# Database Schema — The Bahar Foods

## Phase 01 Implemented Tables (`supabase/migrations/20261201000001_phase01_foundation.sql`)
1. `roles` (`customer`, `store_admin`, `super_admin`)
2. `profiles` (linked to `auth.users`, `preferred_locale` defaults to `mr`)
3. `user_roles` (RBAC mapping; admin-managed only)
4. `media_assets` (provider-agnostic media metadata, dimensions, byte size, bilingual alt text)
5. `categories` & `category_translations` (`mr`, `en`)
6. `products`, `product_translations`, `product_variants` (integer `price_paise`, `compare_at_paise`), `product_images`
7. `homepage_banners` & `website_settings`
8. `audit_logs`

## Planned Future Phase Tables (Phases 03–06)
- `permissions`, `role_permissions` (granular RBAC)
- `customer_addresses` (delivery addresses & PIN codes)
- `inventory`, `inventory_movements` (batch stock ledger)
- `shopping_carts`, `cart_items` (authenticated server-side cart sync)
- `orders`, `order_items` (historical price/product snapshots)
- `payments` (Razorpay order/payment/refund tracking)
- `shipments`, `shipping_zones` (manual postal tracking & zone rates)
- `coupons` (server-validated discounts)
- `cms_pages` (editable informational pages)
