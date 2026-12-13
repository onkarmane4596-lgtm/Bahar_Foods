# Deployment & Infrastructure — The Bahar Foods

- **Target Platform:** Vercel (Next.js App Router, zero persistent local filesystem dependencies).
- **Database & Storage:** Supabase (`ap-south-1` Mumbai region for low latency in Maharashtra).
- **Free-Tier Limitations:** Supabase Free pauses after 7 days of inactivity, includes 500 MB database, 1 GB file storage, and 5 GB egress. Upgrade to Pro before public commercial launch.
- **Environment Variables:** Configure `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel project settings.
