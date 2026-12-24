# Khadem Ahmed Portfolio

Executive portfolio built with Next.js, Tailwind CSS, Supabase and Resend.

## Local development

Create `.env.local` from `.env.local.example`, then fill in the Supabase project URL and publishable key. Never put the Supabase secret/service-role key in the app environment.

```powershell
Copy-Item .env.local.example .env.local
npm.cmd run dev
```

## Supabase setup

1. Create a Supabase project.
2. Run migrations `0001_init.sql` through `0004_use_admin_claim.sql` in order in the SQL Editor.
3. Create the manual admin user in Supabase Authentication; public sign-up is not needed.
4. Set the user's `app_metadata` claim `portfolio_admin` to `true`. Admin write policies require this claim.
5. Add the Project URL and Publishable key to `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Enable Realtime replication for the portfolio tables if you plan to use realtime updates.

## Contact email

Add a Resend API key and the destination email to `.env.local`.
