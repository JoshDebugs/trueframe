# Trueframe — Analytics & Metrics Plan

Everything below is built for a solo, technical founder with ~zero ad budget. Stack assumption: **PostHog (free tier, self-serve, EU/US cloud)** for product analytics + funnels + dashboards, **Stripe** for revenue truth, and a **Google Sheet** as the weekly KPI ledger you actually look at every Monday. PostHog is the recommended default because its free tier (1M events/mo) covers you well past 1 lakh MRR, it does funnels/retention/dashboards natively, and it has session replay for debugging the preview→email drop. Plausible/Umami are fine for top-of-funnel pageviews only; do not try to run the funnel on them.

---

## 1. The funnel to instrument

Six stages. Each stage has one canonical event (Section 3), one conversion rate you watch, and one benchmark to beat.

```
                                              TARGET CONV    BENCHMARK SOURCE / LOGIC
[1] VISIT          landing page view          —             organic traffic, the top of everything
      │  hero CTA click → upload
      ▼
[2] PREVIEW        uploads selfies, gets       35–50% of     this is your "aha". Self-serve AI
                   2 watermarked samples       visits start  photo tools that gate on upload
                   (the free preview)          upload;       leak hard here — make it 1-tap.
                                               60%+ finish
      │  sees results, we ask for email to unlock/save
      ▼
[3] EMAIL          email captured              55–70% of     You already have their selfies +
                   (gate to view full-res /    previewers    a result on screen. If this is
                    download samples)                        <50%, your gate is mistimed.
      │  paywall: Starter $19 / Studio $39 / Series $59
      ▼
[4] PURCHASE       first paid order            8–15% of      Free-preview→paid for AI headshots
                   (Stripe checkout success)   emails;       lands 8–15%. <6% = pricing/likeness
                                               2–5% of       problem. >15% = you're underpriced or
                                               visits        traffic is unusually warm.
      │  delivered shoot; 14-day "it's you or refund" window
      ▼
[5] REPEAT         second purchase OR          25%+ of       Repeat/expansion is the moat. Refresh
                   Refresh $9/mo subscribe     buyers within $9/mo sub is the MRR layer — track
                   within 60 days              60 days       sub starts separately from one-off repeat.
      │
      ▼
[6] REFUND         refund requested/granted    <8% of        Your honest-refund promise is a
                   within 14-day window        orders        feature, not a leak — but >12% means
                                               (NSM guard)   likeness gate is failing. Watch it weekly.
```

**Two sub-funnels worth instrumenting separately** because they hide the real problem:

- **Upload completion sub-funnel** (inside stage 2): `upload_started → photos_uploaded (n≥8) → preview_generation_started → preview_ready → preview_viewed`. Selfie upload is the single highest-friction step in every AI headshot product. If you only measure visit→preview you'll blame the headline when the real leak is a slow/confusing uploader.
- **Checkout sub-funnel** (inside stage 4): `paywall_viewed → plan_selected → checkout_started → purchase_completed`. Separates "they don't want to pay" (low plan_selected) from "Stripe/UX broke" (high checkout_started, low purchase_completed).

---

## 2. North-star + guardrail metrics

### North-star metric (NSM)
**Weekly count of delivered, kept shoots** = paid shoots delivered − refunded shoots, in a rolling 7-day window.

Why this and not "revenue" or "signups": it is the only number that simultaneously rewards getting buyers AND punishes off-likeness output (refunds claw it back). It directly encodes the Trueframe thesis — *a sale only counts if the photos actually look like the customer.* Revenue alone would let you juice the number with refund-trap behavior, which is exactly what you're counter-positioning against.

`NSM_week = purchases_in_week − refunds_in_week`

### Guardrail metrics (do not let the NSM be gamed)
| Guardrail | Target | Why it guards |
|---|---|---|
| **Refund rate** | < 8% of orders (alarm at 12%) | Your refund promise is real money. A rising rate = likeness gate failing or expectations oversold. |
| **Likeness-gate regeneration rate** | 10–25% of generated images | Internal signal. 0% means the gate isn't firing (bug). >40% means the base fine-tune is weak and COGS is bleeding. |
| **Gross margin per shoot** | ≥ 80% | COGS includes *regenerations*, not just the first pass. Regen-heavy users quietly kill the 85% story. |
| **Preview→email rate** | ≥ 55% | If you push the email gate too aggressively to juice captures, this rises but purchase rate falls. Watch as a pair. |
| **Time-to-preview (p90)** | < 4 min | The "aha" must land before they bounce. Slow gen = dead funnel regardless of quality. |
| **Refresh churn (logo churn)** | < 8%/mo | The $9 sub is your MRR. Easy cancel is a brand promise; churn tells you if the monthly looks stay fresh enough to keep. |

### Counter-metric for the email gate
Track **email→purchase rate by capture context**. If a cohort captured via aggressive "email to even see results" gating converts to paid far worse than a softer "email to save your set" gate, the gate is harvesting junk emails. Keep gate copy honest; measure the downstream, not the capture count.

---

## 3. Event taxonomy (fire exactly these)

Naming convention: `object_action`, snake_case, past tense for completions. Send to PostHog via JS snippet on the marketing site + server-side `capture` from your backend for money/delivery events (never trust the client for `purchase_completed` — fire it from the Stripe webhook).

### Core funnel events
| Event | When | Key properties |
|---|---|---|
| `landing_viewed` | any landing/LP pageview | `utm_source`, `utm_campaign`, `referrer`, `lp_variant`, `device` |
| `hero_cta_clicked` | clicks main "Try free preview" | `cta_location` (hero/sticky/footer), `lp_variant` |
| `upload_started` | enters uploader | `entry_point` |
| `photos_uploaded` | finished selecting photos | `photo_count`, `total_mb`, `upload_seconds` |
| `preview_generation_started` | gen job queued | `model_version`, `gate_version` |
| `preview_ready` | 2 samples rendered | `gen_seconds`, `regen_count` (from likeness gate), `model_version` |
| `preview_viewed` | user actually sees samples | `gen_seconds_perceived` |
| `email_captured` | submits email | `gate_context` (view_results / save_set / download), `consent_marketing` (bool) |
| `paywall_viewed` | sees pricing | `plans_shown`, `default_plan` |
| `plan_selected` | clicks a plan | `plan` (starter/studio/series/refresh), `price_usd`, `currency_shown` |
| `checkout_started` | hits Stripe | `plan`, `price_usd` |
| `purchase_completed` | **Stripe webhook** | `plan`, `gross_usd`, `is_first_purchase` (bool), `coupon`, `country` |
| `shoot_delivered` | final set ready to download | `image_count`, `styles_count`, `regen_count_total`, `cogs_usd` |
| `images_downloaded` | user downloads | `download_count` |
| `refund_requested` | user asks for refund | `days_since_purchase`, `reason` (not_me / quality / changed_mind / other) |
| `refund_granted` | **Stripe webhook** | `refund_usd`, `had_downloaded` (bool — proves the honest-refund promise held) |
| `repeat_purchase_completed` | 2nd+ one-off order | `days_since_first`, `plan` |
| `subscription_started` | Refresh $9/mo begins | `mrr_usd` |
| `subscription_canceled` | Refresh cancel | `lifetime_months`, `mrr_lost_usd`, `cancel_reason` |

### Quality/likeness events (your differentiation — instrument it or you can't prove it)
| Event | When | Properties |
|---|---|---|
| `likeness_gate_triggered` | gate rejects an image | `reason` (off_likeness / demographic_bias_flag / artifact), `regen_attempt` |
| `delivery_quality_self_rated` | post-delivery 1-tap rating | `rating` (1–5), `looks_like_me` (bool) |

### Identity & properties to set
- `set` person properties on `email_captured`: `email`, `first_seen_utm_source`, `signup_country`.
- `group` by `plan` and `model_version` so you can compare likeness/refund rates across fine-tune iterations — this is how you'll know if a model change helped.
- Always attach `utm_source` to `purchase_completed` (persist UTMs in a first-party cookie at `landing_viewed`) so you can do channel CAC/LTV without an ad platform.

---

## 4. Weekly KPI dashboard layout

One PostHog dashboard ("Trueframe Weekly"), reviewed every Monday AM, mirrored into the Google Sheet ledger so you have a permanent week-over-week record. Four rows.

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ROW 0 — NORTH STAR (one big number)                                      │
│  KEPT SHOOTS THIS WEEK: ▮▮▮  (purchases − refunds, 7-day)   ▲ vs last wk  │
│  Secondary line: Net new MRR  |  Total MRR  |  Run-rate toward ₹1L        │
├──────────────────────┬──────────────────────┬─────────────────────────────┤
│ ROW 1 — THE FUNNEL (conversion %, this week vs 4-wk avg)                   │
│  Visit → Preview → Email → Purchase → Repeat                              │
│  [bar funnel widget]   each step shows count + % + Δ                      │
├──────────────────────┬──────────────────────┬─────────────────────────────┤
│ ROW 2 — GUARDRAILS (green/amber/red against targets)                      │
│  Refund rate │ Gross margin/shoot │ Likeness-regen % │ Time-to-preview p90│
│  Refresh churn │ Email→Purchase by gate_context                           │
├──────────────────────┬──────────────────────┬─────────────────────────────┤
│ ROW 3 — GROWTH & MONEY                                                     │
│  Purchases by plan (Starter/Studio/Series/Refresh) — mix shifting?        │
│  Purchases & emails by utm_source (Reddit/PH/SEO/X/TikTok) — what works   │
│  AOV │ CAC by channel (₹ spent or hours×$value / buyers) │ LTV:CAC        │
├──────────────────────┴──────────────────────┴─────────────────────────────┤
│ ROW 4 — RETENTION                                                          │
│  Cohort retention: % of buyers who repeat or subscribe within 30/60 days  │
│  Refresh subscriber count + net MRR movement (new − churned)              │
└───────────────────────────────────────────────────────────────────────────┘
```

**The 6-row Google Sheet you fill every Monday** (the founder's real dashboard — takes 5 min):

| Week | Visits | Previews | Emails | Buyers | Refunds | Kept shoots (NSM) | Net MRR | Refund % | GM/shoot | Top channel | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| W1 | … | … | … | … | … | … | … | … | … | … | … |

Compute and watch these ratios off that sheet: visit→preview, preview→email, email→buyer, refund %, and MRR run-rate. If any conversion drops >20% WoW, open PostHog session replay for that step before doing anything else.

---

## 5. Unit economics model

### COGS per shoot (be honest — include the fine-tune AND the regenerations the likeness gate forces)
| Component | Logic | Cost |
|---|---|---|
| Per-user fine-tune (LoRA on Flux via Replicate) | one-time per buyer, ~$0.05–0.15 | $0.10 |
| Image generation | Studio = ~100 images; Flux/Replicate ~$0.002–0.004/img | $0.30 |
| Likeness-gate regenerations | gate rejects ~15%, so generate ~115 to deliver 100 | +$0.05 |
| Storage / bandwidth / email | S3 + Resend/Postmark | $0.03 |
| Stripe fee | ~2.9% + $0.30 on $39 ≈ $1.43 → counted in margin below | (fee) |
| **Compute COGS / Studio shoot** | | **~$0.48** |

So compute COGS is **~$0.10 (Starter) to ~$0.48–0.55 (Studio/Series)**. Matches your $0.10–0.50 thesis. Studio is the realistic worst case; use $0.50.

### Gross margin (Studio $39, the hero plan)
```
Revenue                         $39.00
− Compute COGS                  −$0.50
− Stripe fee (2.9% + $0.30)     −$1.43
────────────────────────────────────
Gross profit                    $37.07
Gross margin                     95.0%
```
Even after Stripe, you clear **~90–95% margin** on one-off plans. The thing that erodes it is *refunds* (full $39 back + you ate the COGS) and *regeneration blowup* (a weak model forcing 2–3x gen). That's why both are guardrails, not vanity stats.

### Effective margin after refunds (the number that matters)
At an 8% refund rate on Studio: every 100 orders = $3,900 gross, minus 8 refunds (−$312 revenue, and you still ate ~$4 COGS on those), minus ~$143 Stripe on the 92 kept ≈ **net margin ~88%**. Still healthy. At a 20% refund rate, net margin falls to ~74% and the unit story gets shaky — hence the 12% alarm.

### CAC & payback (organic-first)
You have ~$0 ad budget, so CAC is **time, not cash**. Model it anyway so you know what a paid channel would have to beat. Assign your time a notional $15/hr (India solo-founder opportunity cost — keep it conservative).

- A Reddit/FB post or a TikTok before-after takes ~1 hr to make. If one post drives, say, 200 visits → 5 buyers over its life: CAC ≈ $15 / 5 = **$3 per buyer**.
- SEO article: ~3 hrs ($45) but compounds; amortized over months it trends toward **<$1/buyer**.
- **Payback is immediate** — AOV ~$30, CAC $1–3, so you recover acquisition cost on the *first* purchase. Payback period < 1 day. This is the whole reason organic-first works for Trueframe; protect it by never buying traffic that converts below ~$10 CAC.

### LTV
```
First purchase AOV                         $30
+ Repeat one-off (25% buy again @ $30)     +$7.50
+ Refresh sub (assume 15% attach,
   $9/mo × avg 5 mo retained = $45)         +$6.75
────────────────────────────────────────────────
Blended LTV (gross)                       ~$44
× ~90% margin                             ~$40 contribution
LTV:CAC at $3 CAC                          ~13:1
```
You want LTV:CAC > 3:1; organic puts you far above it. The lever to push is **Refresh attach + repeat rate**, not CAC.

---

## 6. Worked example — the path to ₹1 lakh (~$1,200) MRR-equivalent

"MRR-equivalent" because most revenue is one-off shoots, not subscriptions. Target = **~$1,200 of monthly revenue**, which at a ~$30 blended AOV ≈ **40 paying customers/month**.

### Step 1 — back-solve the funnel for 40 buyers/month
Using the target conversion rates from Section 1 (visit→preview 40%, preview→email 60%, email→purchase 12%):

| Stage | Conv rate | Monthly count needed |
|---|---|---|
| Buyers (goal) | — | **40** |
| Emails | 12% → buyer | 334 |
| Previews | 60% → email | 557 |
| **Visits** | 40% → preview | **~1,400 / month** |

So **~1,400 visits/month (~47/day)** of decent organic traffic gets you to ₹1L. That is a very achievable number from a handful of working channels — it does not require virality.

### Step 2 — where the 1,400 visits come from (organic mix)
| Channel | Visits/mo | Notes |
|---|---|---|
| SEO (e.g. "ai headshots that look like you", "ai headshots for dark skin", "linkedin headshot generator") | 400 | compounds; start now, pays later |
| Reddit (r/Entrepreneur, r/femalefashionadvice-adjacent, r/jobs, r/LinkedInTips) + niche FB groups | 350 | honest before-afters, no spam |
| ProductHunt launch + tail | 250 | one big spike then steady tail |
| X build-in-public + TikTok/Reels before-after | 400 | before-after of *diverse* faces = your wedge |

### Step 3 — the money math at 40 buyers
Assume realistic plan mix: 30% Starter $19, 45% Studio $39, 15% Series $59, 10% buy Refresh $9/mo.
```
12 Starter × $19   = $228
18 Studio × $39    = $702
6 Series × $59     = $354
4 Refresh × $9     = $36 (recurring MRR layer)
─────────────────────────
One-off revenue/mo = $1,284
+ Recurring MRR     = $36 and compounding
Blended AOV         ≈ $32
Gross profit @ ~90% ≈ $1,150/mo
```
**$1,284/month ≈ ₹1.07 lakh.** Goal hit at 40 buyers with a conservative mix — and the Studio plan doing the heavy lifting confirms it should stay the visually-defaulted hero on the paywall.

### Step 4 — the 10x (to ~$12k/mo)
You do **not** 10x the conversion rates (they're near ceiling). You 10x **traffic** (1,400 → 14,000 visits/mo via SEO compounding + repeatable TikTok before-afters) and grow the **Refresh subscriber base** (recurring MRR that stacks month over month instead of resetting). At 14k visits and the same funnel: ~400 buyers/mo ≈ $12,800 one-off + a Refresh base that, at 60 subscribers × $9 × low churn, adds a compounding floor. Watch the NSM and refund guardrail the whole way — the 10x only holds if likeness fidelity holds.

---

## 7. First-week setup checklist (so this isn't theory)
1. Install PostHog JS snippet on the landing page; fire `landing_viewed`, `hero_cta_clicked`, `upload_started`, `photos_uploaded`, `preview_ready`, `preview_viewed`, `email_captured`.
2. Fire `purchase_completed`, `refund_granted`, `subscription_started/canceled` **server-side from Stripe webhooks** (revenue truth, not client).
3. Persist UTMs in a first-party cookie on first `landing_viewed`; attach to `purchase_completed`.
4. Build the "Trueframe Weekly" dashboard with the funnel widget (visit→preview→email→purchase→repeat) + the guardrail tiles.
5. Create the 12-column Google Sheet ledger; fill row 1 this Friday.
6. Add the 1-tap `delivery_quality_self_rated` + `looks_like_me` prompt to the delivery screen — this is the proof of your entire differentiation and the early-warning for refund spikes.

Relevant note: there is no codebase in `/Users/josh/Desktop/max/trueframe` yet — this plan assumes you instrument these events as you build the product.
