# GPSFDK ERP

Enterprise Resource Planning web app for GPSFDK.com — Next.js 14 (App Router) + Tailwind CSS.

> ⚠️ **Current state: front-end demo.** All data is mock data in `lib/mockData.js`,
> and authentication is simulated in the browser (`contexts/AuthContext.jsx`).
> Nothing persists, and the demo credentials are visible client-side.
> **Do not enter real employee, payroll, or financial data** until a real
> backend + secure auth are added (see "Adding a real backend" below).

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

Demo logins are listed on the login screen.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In [Vercel](https://vercel.com/new), **Import** the repository.
3. Framework preset is auto-detected as **Next.js** — no build settings needed.
4. (Optional) Set environment variable `NEXT_PUBLIC_SITE_URL` to your domain
   (e.g. `https://erp.gpsfdk.com`). See `.env.example`.
5. Deploy. Add your custom domain under **Settings → Domains**.

Security headers, `noindex` for crawlers, and a 404 / error page are already configured.

## Adding a real backend (next phase)

The app is intentionally structured so the front end can stay while the data layer
is replaced. See the deployment guide your team is following for hosting options
(Supabase, Neon, Vercel Postgres, Railway, Render). The work involves:

- A database (PostgreSQL recommended) with Prisma or the Supabase client.
- Replacing reads/writes in `lib/mockData.js` with API/database calls.
- Real authentication: hashed passwords + secure server-side sessions
  (e.g. NextAuth/Auth.js or Supabase Auth), replacing the localStorage logic
  in `contexts/AuthContext.jsx`.
