# Trueframe — Product Requirements Document

## 1. The bet (why this, over everything else)

This was selected as the highest risk-adjusted expected-value opportunity out of
45 distinct, researched options (109 raw ideas → clustered → scored on 15 criteria
→ competitor + demand validation on the top 8). Scoreboard summary:

| Rank | Opportunity | Score | Killed because |
|---|---|---|---|
| **1** | **AI headshots (likeness-guaranteed, niche)** | **7.4** | **chosen** |
| 2 | Managed self-hosted OSS ops | 7.3 | Touching customer prod DBs = catastrophic solo liability; thin margins |
| 3 | Contractor quote-to-close responder | 7.2 | Non-self-serve cold outbound; TCPA/10DLC; ServiceTitan bundles it |
| 4 | Shopify feed optimizer | 7.1 | Shopify now auto-syndicates feeds free — value prop zeroed |
| 5 | AI phone receptionist | 7.0 | ServiceTitan/Jobber native; Avoca $1B-funded; voice liability |
| 6 | Security guardrail for vibe-coded apps | 7.0 | Lovable/Replit ship native scanners free; weak recurring WTP |
| 7 | DB reactivation for SMBs | 7.0 | Redundant with #3; lowest validation confidence |
| 8 | India FIRC/LUT automation | 6.6 | "Feature not a company"; given away free; shrinking regulation |

**Why #1 wins:** the only option that is simultaneously pure software (no
compliance, no liability, no customer-infra access), 85%+ margin, fully
automatable, **self-serve** (a stranger's card converts in weeks with no sales),
and free of platform-absorption risk. The MRR ceiling is **revealed, not
surveyed** (PhotoAI ≈ $1.6M ARR solo).

## 2. Problem

Across every AI-photo niche, the #1 complaint is identical: **"it doesn't look
like me."** Incumbents also (a) fail demographic accuracy — a 2024 JAMA study
found 82% white / 93% male outputs; women with long/textured hair and darker
skin get the worst likeness — and (b) use anti-customer billing: HeadshotPro
voids refunds the instant you download any image; viral apps trap users in
hard-to-cancel weekly auto-renews. Buyers are burned and distrustful.

## 3. Target customer

Global, English-speaking, self-serve consumers — especially **women and people
of colour** burned by other tools, plus professionals needing a LinkedIn refresh
and content creators. Zero sales contact. The buyer never knows or cares where
the founder is based.

## 4. Solution & differentiation (the wedge)

**Niche + likeness-guaranteed + honest-billing**, vs generic-and-cheap.

1. **Likeness fidelity** — per-user model (LoRA) or multi-photo conditioning, plus
   an automatic **likeness gate**: every output is embedded and compared to the
   user's reference face; anything below threshold is silently regenerated before
   the customer ever sees it.
2. **Accurate representation** — prompts + negatives tuned to preserve skin tone,
   undertone, and hair texture; never lighten skin or alter features.
3. **Honest refund** — see and download every photo, full refund within 14 days if
   it's not you. Counter-positions the incumbents' refund traps and is also a
   conversion lever (and cheap insurance at cents-COGS).

## 5. Pricing

| Item | Price | Grants | Role |
|---|---|---|---|
| Free preview | $0 | 2 watermarked samples | Top-of-funnel, email capture |
| Starter | $19 one-time | 40 headshots, 1 style | Entry |
| **Studio** | **$39 one-time** | **120 headshots, 4 styles** | **Hero** |
| Series | $59 one-time | 160 headshots, 8 styles, consistent set | The job nobody nails |
| Refresh | $9/mo | 30 headshots/mo | Recurring MRR layer |

Anchored *below* Aragon ($35–75) because COGS is cents. Credits == delivered,
likeness-passed headshots.

## 6. MVP scope (this repo)

- [x] Landing page with the representation + refund positioning
- [x] Free instant preview (upload → watermarked samples → email capture)
- [x] Auth (magic-link + Google), credits, Stripe checkout + webhooks
- [x] Selfie upload → per-user model training (LoRA or instant)
- [x] Generation across style themes with the likeness gate (reject + regenerate)
- [x] Gallery with likeness scores + downloads
- [x] Honest refund flow (self-serve, even after download)
- [x] Transactional email, server-side analytics events
- [x] Deploy configs (Vercel cron worker, Docker), CI, tests

## 7. Success metrics (first 90 days)

- **North star:** paid headshot orders / week.
- **Funnel:** visit → preview → email → purchase → repeat/refresh; refund rate < 8%.
- **Target:** ~40 buyers/month (~$1,200 MRR-equiv) → then add niche SEO surfaces +
  Refresh subscription to 10x. See `docs/marketing/analytics-metrics.md`.

## 8. Key risks & mitigations

| Risk | Mitigation |
|---|---|
| SEO/social ramp is lumpy | Free-preview funnel + organic before/after virality; paid only after unit economics proven |
| Foundation-model commoditization | Compete on likeness-verification + niche depth + trust, not raw generation |
| Likeness is genuinely hard | The reject-and-regenerate gate is the core engineering bet; refund covers misses |
| Low urgency / one-time purchase | Attach $9/mo Refresh; target recurring-friendly niches |
| Refund abuse | Gate on "viewed results", cap repeat refunds per person; COGS in cents keeps it cheap |
| Niche too small | Pipeline is niche-agnostic; front-end positioning can pivot in a day |

## 9. Roadmap after MVP

1. Programmatic SEO pages (profession × demographic × use-case) — see SEO strategy.
2. Team/B2B plans (bulk seats) to take budgets Aragon/HeadshotPro own at the top.
3. "Series / consistent set" depth (outfits, scenes) — the underserved job.
4. Self-serve referral + affiliate program (`docs/marketing/outreach-affiliate-referral.md`).
