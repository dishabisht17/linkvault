# LinkVault 🔗

> Shorten long URLs into clean links and track every click — your own personal Bitly.

**Live demo →** **Live demo →** https://linkvault-mu-liart.vercel.app

**Demo login:**
- Email: `demo@linkvault.com`
- Password: `demo123`

**Demo video →** https://www.loom.com/share/b979686a04a249809b4a4ce197ca531f

## Features

- Shorten any URL to a clean short link instantly
- Track click counts for every link
- Personal dashboard showing all your links and analytics
- Secure signup/login with hashed passwords
- Copy to clipboard in one click
- Delete links you no longer need
- Mobile responsive

## Tech Stack

Next.js 14 · TypeScript · Tailwind CSS · Prisma · PostgreSQL (Supabase) · Vercel

## Quick Start

```bash
git clone https://github.com/yourusername/linkvault
cd linkvault
cp .env.example .env.local
# Fill in your credentials in .env.local
npm install
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | Supabase Postgres connection string (pooled) |
| `DIRECT_URL` | Supabase Postgres direct connection string |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/publishable key |
| `JWT_SECRET` | Any long random string for signing session tokens |
| `NEXT_PUBLIC_APP_URL` | Your deployed URL (e.g. https://linkvault.vercel.app) |

## Deploy to Vercel

1. Push this repo to GitHub
2. Import on vercel.com
3. Add all env variables from `.env.example` under Settings → Environment Variables
4. Set `NEXT_PUBLIC_APP_URL` to your Vercel URL
5. Deploy — Prisma will auto-run on build

## Architecture

- **Auth:** Custom JWT auth with httpOnly cookies and bcrypt password hashing
- **Database:** PostgreSQL via Supabase, accessed through Prisma ORM
- **Short links:** 6-character nanoid slugs, collision-safe
- **Click tracking:** Every redirect creates a ClickEvent record and increments the counter

## Built for

[Digital Heroes](https://digitalheroesco.com) Full Stack Developer Trial

---

Built by **Disha Bisht** · bishtdisha9779@gmail.com · [GitHub](https://github.com/dishabisht17)
