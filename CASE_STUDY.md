# LinkVault — Case Study

## Problem
Every time I share a link — in WhatsApp, Instagram bio, or a presentation — 
long URLs look messy and unprofessional. Free tools like Bitly exist but are 
cluttered with ads and require upgrading for basic analytics. I wanted a clean, 
personal URL shortener where I own my links and can see exactly how many times 
each one gets clicked.

## Approach
I built LinkVault as a full-stack Next.js application with:
- **Auth** — custom JWT-based signup/login with bcrypt password hashing and 
  httpOnly cookies for session management
- **Database** — PostgreSQL via Supabase, accessed through Prisma ORM with 
  a clean schema: Users, Links, and ClickEvents
- **Short links** — 6-character nanoid slugs stored in the database, with 
  server-side redirect and click tracking on every visit
- **Dashboard** — shows all links with individual click counts and aggregate 
  analytics (total links, total clicks, average clicks per link)

The hardest part was adapting to Next.js 16's async `params` and `cookies()` 
API — both required `await` which was a breaking change from earlier versions. 
Debugging this taught me to read framework changelogs carefully before assuming 
my code is wrong.

## Result
A fully deployed, working URL shortener at https://linkvault-mu-liart.vercel.app

- Users can sign up, create short links, and track clicks in real time
- Short links redirect instantly via server-side rendering
- Click counts update on every visit
- Mobile responsive, with loading and empty states handled

## What I Learned
- How to build a full authentication system from scratch (JWT, bcrypt, httpOnly cookies)
- How Prisma ORM works with PostgreSQL for type-safe database queries
- How Next.js App Router handles server components, API routes, and middleware
- How to debug production vs development differences in a deployed Next.js app
- The importance of environment variables and never committing secrets to GitHub

## Built for
Digital Heroes Full Stack Developer Trial — 2025
