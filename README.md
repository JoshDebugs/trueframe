# Trueframe

**AI headshots that actually look like you — built for every face.**

A self-serve AI headshot product that wins on the three things every incumbent
fails at: **likeness fidelity**, **accurate representation** (every skin tone,
hair texture, and gender), and an **honest refund** (see every photo, full
refund if it's not you — even after you download).

This repo is a complete, production-shaped MVP: landing page, free-preview
funnel, auth, Stripe checkout + credits, per-user model training, a likeness
gate that auto-rejects/regenerates off-likeness photos, gallery, refunds, and a
full go-to-market playbook in [`docs/`](docs/).

> **It runs with zero external accounts.** In **demo mode** (the default) AI
> generation, checkout, and storage are all mocked/local so you can click the
> entire flow immediately. Add real keys to go **live**.

---

## Why this business

- **Proven, revealed demand.** PhotoAI (~$1.6M ARR, solo), Aragon ($1M+ ARR),
  HeadshotPro (196k+ customers) all make real money here.
- **A real wedge.** A 2024 JAMA study found leading tools output 82% white / 93%
  male; the #1 one-star complaint everywhere is "it doesn't look like me."
  Trueframe counter-positions on representation + a refund competitors refuse.
- **Solo-founder economics.** Pure software, ~$0.10–0.50 COGS/shoot on Flux,
  85%+ margins, fully automatable, self-serve (no sales calls), sellable globally.

Full reasoning + the scored alternatives are in [`docs/PRD.md`](docs/PRD.md).

---

## Quickstart (demo mode — ~2 minutes)

You need **Node 18+** and a **Postgres** database. The fastest path:

```bash
# 1. install
npm install

# 2. env
cp .env.example .env        # defaults are demo-mode + localhost Postgres

# 3. database (any Postgres works; e.g. local, Docker, Neon, Supabase)
#    point DATABASE_URL at it, then:
npx prisma migrate dev --name init
npm run db:seed             # optional: a demo user with 120 credits

# 4. run
npm run dev                 # http://localhost:3000
```

No Postgres handy? With Docker installed, `docker compose up --build` starts
Postgres + the app together in demo mode.

**Click the whole flow:**
1. Home → upload a selfie → **Generate free preview** → check the server console
   for the "email" with your preview link.
2. **Sign in** (email magic-link — the link is printed to the console in demo
   mode) → **Pricing** → buy a pack (simulated, grants credits instantly).
3. **Dashboard** → upload selfies → **Train** (instant in demo) → pick styles →
   **Generate** → **Gallery** → download, or **Request refund** from the dashboard.

---

## Going live (the only steps between you and real revenue)

Set `APP_MODE=live` and fill these in `.env`. Each subsystem degrades to mock if
its keys are missing, so you can enable them one at a time.

| Subsystem | Get keys from | Env vars |
|---|---|---|
| **Database** | [Neon](https://neon.tech) / [Supabase](https://supabase.com) (free tiers) | `DATABASE_URL` |
| **AI (Flux)** | [Replicate](https://replicate.com) | `REPLICATE_API_TOKEN`, `REPLICATE_MODEL_OWNER` |
| **Payments** | [Stripe](https://stripe.com) | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_*` |
| **Storage** | [Cloudflare R2](https://developers.cloudflare.com/r2/) / AWS S3 | `S3_*` |
| **Email** | [Resend](https://resend.com) | `RESEND_API_KEY`, `EMAIL_FROM` |
| **Login** | [Google Cloud](https://console.cloud.google.com) OAuth (optional) | `GOOGLE_CLIENT_ID/SECRET` |

### Stripe setup (15 min)
1. Create 3 one-time **Products/Prices** ($19, $39, $59) and 1 recurring
   ($9/mo). Put their price IDs in `STRIPE_PRICE_STARTER/STUDIO/SERIES/REFRESH`.
2. Add a webhook to `https://yourdomain.com/api/webhooks/stripe` for events
   `checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`.
   Put the signing secret in `STRIPE_WEBHOOK_SECRET`.

### Deploy to Vercel (recommended)
1. Push to GitHub, import the repo in Vercel.
2. Add all env vars (set `APP_MODE=live`, `NEXT_PUBLIC_APP_URL`/`NEXTAUTH_URL` to
   your domain, and a strong `NEXTAUTH_SECRET` + `CRON_SECRET`).
3. The included [`vercel.json`](vercel.json) runs migrations on build and wires a
   **cron** hitting `/api/jobs/process` every minute to drain generation jobs.
   (Vercel automatically sends the `CRON_SECRET` as a Bearer token.)

Prefer containers? `Dockerfile` + `docker-compose.yml` are included.

### The AI training note (the one part to tune)
The likeness engine is the core bet. Two strategies are implemented in
`src/lib/ai/replicate.ts`:
- **LoRA fine-tune** (best fidelity) — `startTraining` bundles selfies into a zip
  and trains on `REPLICATE_FLUX_TRAINER`.
- **Instant conditioning** (no training, faster/cheaper) — set the model ref to
  `instant` and condition on reference selfies at inference.

Model input shapes vary by the exact Replicate model version you pin — verify the
`input` objects against your chosen model. This is where to spend your tuning time.

---

## Path to your first paying customers

The detailed playbooks are in [`docs/marketing/`](docs/marketing/). The short version:

1. **Ship** the landing page + free preview (this repo) on a domain.
2. **Free preview funnel** captures emails and converts (`/api/preview`).
3. **SEO** the burned-buyer + representation queries incumbents ignore
   (`docs/marketing/seo-strategy.md`) — e.g. *"ai headshots that look like me"*,
   *"headshotpro refund"*, *"ai headshots for black women / curly hair"*.
4. **Seed** the communities your niche lives in + **ProductHunt** + **TikTok/Reels
   before-afters** (`reddit-community-plan.md`, `producthunt-kit.md`, `short-video-scripts.md`).
5. **Lead the refund promise loudly** — it's both ethical and a conversion lever.

**Math to ₹1 lakh (~$1,200) MRR:** at a ~$30 blended order value, that's ~40
buyers/month. See `docs/marketing/analytics-metrics.md` for the full model.

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm test` | Unit tests (likeness gate, pricing, zip) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run worker` | Local job worker (drains the generation queue) |
| `npm run db:seed` | Seed a demo user |
| `npx prisma migrate dev` | Create/apply DB migrations |

## Project layout

```
src/app            routes (pages + /api)
src/components     UI (PreviewWidget, StudioPanel, Uploader, ...)
src/lib            env, db, auth, stripe, credits, jobs, storage, analytics
src/lib/ai         provider abstraction (mock + replicate), styles, likeness gate
prisma/schema.prisma   data model
docs/              PRD, ARCHITECTURE, RUNBOOK, automation + marketing playbooks
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for how it all fits together.
