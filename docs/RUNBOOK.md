# Trueframe — Go-Live Runbook

A concrete, ordered checklist from empty repo to taking real money.

## 0. Local first (verify the flow)
- [ ] `npm install`
- [ ] `cp .env.example .env`
- [ ] Point `DATABASE_URL` at any Postgres; `npx prisma migrate dev --name init`
- [ ] `npm run dev`, click preview → buy (simulated) → train → generate → gallery → refund
- [ ] `npm test && npm run typecheck && npm run build` all green

## 1. Accounts (≈45 min total)
- [ ] **Domain** — register (e.g. trueframe.studio / .ai). Verify availability first.
- [ ] **Postgres** — Neon or Supabase free tier → copy `DATABASE_URL`
- [ ] **Replicate** — API token; note your username for `REPLICATE_MODEL_OWNER`
- [ ] **Storage** — Cloudflare R2 bucket (cheapest egress) → `S3_*` + public base URL
- [ ] **Stripe** — account in live mode
- [ ] **Resend** — API key + verify your sending domain → `EMAIL_FROM`
- [ ] **Google OAuth** (optional) — OAuth client → `GOOGLE_CLIENT_ID/SECRET`

## 2. Stripe products (15 min)
- [ ] Create one-time prices: Starter $19, Studio $39, Series $59
- [ ] Create recurring price: Refresh $9/month
- [ ] Put price IDs in `STRIPE_PRICE_STARTER/STUDIO/SERIES/REFRESH`
- [ ] Webhook → `https://DOMAIN/api/webhooks/stripe`, events:
      `checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`
- [ ] Copy signing secret → `STRIPE_WEBHOOK_SECRET`

## 3. Configure & verify AI models
- [ ] Pick the Flux trainer + a face-embedding model on Replicate; set the env refs
- [ ] Run one real train+generate against a test account; confirm:
      training completes, images store, likeness scores look sane, gate rejects bad ones
- [ ] Tune `LIKENESS_THRESHOLD` (start 0.62) using real outputs

## 4. Deploy (Vercel)
- [ ] Push to GitHub; import in Vercel
- [ ] Set all env vars; `APP_MODE=live`; `NEXT_PUBLIC_APP_URL`/`NEXTAUTH_URL`=domain
- [ ] Strong `NEXTAUTH_SECRET` (`openssl rand -base64 32`) + `CRON_SECRET`
- [ ] Deploy — `vercel.json` runs `prisma migrate deploy` and enables the cron worker
- [ ] Smoke test on the live domain end-to-end with a real $1 test (refund yourself)

## 5. Pre-launch trust pages
- [ ] Review `/terms`, `/privacy`, `/refund-policy` (lawyer review recommended)
- [ ] Set `ADMIN_EMAILS`

## 6. Launch (see docs/marketing/launch-plan.md)
- [ ] Free-preview funnel live + analytics events firing
- [ ] First SEO pages published (burned-buyer + representation queries)
- [ ] ProductHunt kit ready; seed posts drafted; 3–5 TikTok/Reels before-afters
- [ ] Watch: preview→email→purchase conversion, refund rate, COGS/shoot

## Rollback / incident
- Generation failing? Jobs mark `FAILED` with the error; the worker retries QUEUED.
  Flip a bad model: re-run training. Disable a broken integration by removing its
  keys — it falls back to mock rather than crashing.
- Refund spike? Inspect `RefundRequest.reason` + the failing jobs' `likenessScore`;
  likely a threshold or model-version regression. Lower volume, fix, resume.

## Daily ops (mostly automated — see docs/automation-blueprint.md)
- Cron drains jobs; emails are automatic; Stripe handles billing/receipts.
- Human-in-loop: review weekly KPIs, answer the few escalated support tickets,
  approve any flagged refunds.
