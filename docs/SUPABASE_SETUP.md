# Supabase Setup Guide

1. Create or open the Supabase project (`the-bahar-foods`, region `ap-south-1`).
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
3. Apply `supabase/migrations/20261201000001_phase01_foundation.sql` via Supabase SQL Editor or `supabase db push`.
4. Run `supabase/seed.sql` in the SQL Editor to populate roles, sample categories, sample products, and public brand settings.
5. Create an admin user in Supabase Auth, then assign `super_admin` in `public.user_roles` via SQL Editor.
6. Never commit `.env.local` or database passwords to Git.
