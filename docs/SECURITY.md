# Security Architecture — The Bahar Foods

- **RLS Everywhere:** Row Level Security is enabled on all 13 Phase 01 `public` tables and `storage.objects`.
- **Role Verification:** `private.is_admin()` checks `public.user_roles` joined with `public.roles` using `(select auth.uid())`. Never relies on `user_metadata` or `auth.role()`.
- **Self-Assignment Prevention:** Users cannot insert/update `user_roles`; only existing admins can manage roles.
- **Server-Side Auth Gate:** `/admin` checks `supabase.auth.getUser()` in both `src/middleware.ts` and `src/app/admin/page.tsx`.
- **Input Validation & Headers:** Zod schemas validate untrusted inputs; `next.config.ts` sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`.
