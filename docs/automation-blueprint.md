# Trueframe — Automation Blueprint

Goal: a business one person can run. Below, "✅ built" = implemented in this repo,
"🔧 wire" = a clear hook/integration to add.

## Already automated (in-repo)
- **Fulfillment** ✅ — `processJob` generates, likeness-gates, regenerates, delivers,
  and consumes credits with no human touch. Cron (`/api/jobs/process`) drains the queue.
- **Billing** ✅ — Stripe Checkout + webhooks grant credits; `invoice.paid` tops up
  the monthly Refresh subscription automatically.
- **Onboarding** ✅ — magic-link login; upload → train → generate is fully self-serve.
- **Transactional email** ✅ — sign-in, preview-ready, receipt, results-ready
  (`src/lib/email.ts`).
- **Refunds** ✅ — self-serve, processed via Stripe refund + credit clawback.
- **Analytics events** ✅ — server-side funnel events (`src/lib/analytics.ts`).
- **Deploys** ✅ — CI (typecheck/test/build) + Vercel build runs migrations.

## Wire next (high leverage, low effort)
- **Lifecycle email** 🔧 — schedule the abandoned-preview nudge + winback sequences
  from `docs/marketing/email-lifecycle.md` via a daily cron + Resend.
- **AI support agent** 🔧 — the help-center FAQ + macros in
  `docs/marketing/support-automation.md` is ready to load into an LLM support bot
  (e.g. a `/api/support` route or a Crisp/Intercom + retrieval setup). Escalation
  rule: refunds, payment disputes, and "looks nothing like me" → human.
- **Content/SEO** 🔧 — programmatic page templates (profession × demographic ×
  use-case) from `docs/marketing/seo-strategy.md`; generate + publish on a schedule.
- **Social** 🔧 — auto-assemble before/after reels from (consented) sample sets;
  scripts in `docs/marketing/short-video-scripts.md`.
- **Monitoring** 🔧 — alert on: job failure rate, low likeness pass-rate (a
  model/threshold regression trip-wire), refund-rate spike, Stripe webhook errors.
- **CRM/leads** 🔧 — `PreviewLead` is your lead table; sync to your email tool;
  tag converted vs not.
- **Invoices** ✅ via Stripe receipts; add Stripe Tax for VAT/GST if needed 🔧.

## The only recurring human work
1. Review the weekly KPI dashboard (`docs/marketing/analytics-metrics.md`).
2. Answer the handful of escalated support tickets the bot routes to you.
3. Approve flagged/abusive refunds; periodically re-tune the likeness threshold and
   refresh style themes.
4. Publish marketing (or automate it per above).

Everything else is the cron, Stripe, the model, and email doing the work.
