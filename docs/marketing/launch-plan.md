# Trueframe — 14-Day Launch Plan

**Goal:** First paying customers within days. Hit ~$1,200 MRR-equiv (~40 buyers/mo at ~$30 AOV) by end of plan, then 10x.
**Constraints:** Solo founder, ~zero ad budget, organic-first (SEO, ProductHunt, Reddit/FB, X build-in-public, TikTok/Reels). India-based — irrelevant to buyer, never mentioned.
**Operating cadence:** ~4–6 focused hours/day. Each day below has Owner Actions (do these) and Success Metrics (how you know it worked).

---

## Phase Map

| Days | Phase | Objective |
|------|-------|-----------|
| 0 (prep) | Go-live checklist | Product + infra actually shippable |
| 1–5 | Pre-launch / waitlist | Build email list, seed proof, warm communities |
| 6 | ProductHunt launch | Spike of traffic + first conversions |
| 7–9 | Launch fallout | Convert PH traffic, harvest content, fix friction |
| 10–14 | Post-launch flywheel | SEO + community + referral loop for steady buyers |

**North-star funnel for the 14 days:** Free preview started → email captured → paid pack purchased → (later) Refresh $9/mo subscriber.

---

## DAY 0 — GO-LIVE CHECKLIST (do before any marketing)

Do not skip a single item. A broken Stripe key or missing refund page kills trust on the exact honesty promise you're selling.

### Ordered checklist for going live

1. **Domain + email**
   - Buy `trueframe.ai` (or `.com` / `gettrueframe.com` if taken). Point DNS to host.
   - Set up `hello@trueframe.ai` (Google Workspace or Zoho) + SPF/DKIM/DMARC so launch emails don't spam-foldern. Verify with mail-tester.com (target 9–10/10).
2. **Payments — Stripe LIVE**
   - Activate Stripe account, complete business verification, add payout bank.
   - Create 4 products: Starter $19, Studio $39, Series $59, Refresh $9/mo (recurring).
   - Swap test keys → **live** publishable + secret keys in env. Set `STRIPE_WEBHOOK_SECRET` from the live webhook endpoint.
   - Do ONE real $19 purchase with a real card end-to-end, confirm: payment succeeds, webhook fires, user gets access, receipt email lands. Refund yourself to test the refund path.
   - Enable Stripe Tax (auto-handles VAT/GST for global buyers) and Stripe Radar (fraud).
3. **Refund mechanism (your core differentiator — must be real)**
   - Build a one-click "Request refund" button in the dashboard, valid 14 days **even after download**. Wire it to Stripe Refund API or a clear `hello@` flow that you commit to honoring within 24h.
4. **Legal pages** (link in footer + checkout)
   - Terms of Service, Privacy Policy (cover photo data: how training images are used, retention, deletion), **Refund Policy** (the explicit 14-day "if it's not you" promise — make it the most readable page on the site), and a short **Biometric/AI Data notice** (you process faces — state retention + deletion-on-request; covers GDPR/Illinois BIPA-style risk). Use Termly or iubenda to generate, then hand-edit the refund + data sections.
   - Add a visible "Delete my photos & data" control. This is both legal hygiene and a trust selling point.
5. **Analytics + tracking**
   - Install **Plausible** (privacy-friendly, no cookie banner) OR GA4. Add **PostHog** for funnel + session events.
   - Define and instrument 5 events: `preview_started`, `email_captured`, `checkout_started`, `purchase_completed`, `refund_requested`.
   - Build a one-screen dashboard (PostHog insight) showing visitors → preview → email → purchase.
   - Add a UTM convention doc: `?utm_source=producthunt|reddit|x|tiktok&utm_medium=...&utm_campaign=launch`.
6. **Core product sanity**
   - Free preview: upload flow works, returns 2 watermarked low-res samples, captures email.
   - Likeness gate active: confirm off-likeness/biased outputs are silently rejected + regenerated. Run it on 5 test faces spanning skin tones / hair textures / genders — this is your moat, verify it visibly works.
   - Paid pack delivery: download as zip, hi-res, no watermark.
7. **Trust surface on landing page**
   - Hero line: *"AI headshots that actually look like you — built for every face."*
   - Sub: the honest-refund line + "see every photo, full refund within 14 days if it's not you, even after you download."
   - Counter-positioning block (soft): "Unlike tools that void your refund the moment you download — or trap you in a weekly auto-renew — Trueframe is one-time, transparent, and cancel-anytime."
   - Before/after gallery showing diverse faces (women, multiple skin tones, hair textures). This is the single highest-converting asset — prioritize it.
   - FAQ: "Will it look like me?", "What if I don't like them?", "Is my data safe?", "Is this a subscription?" (answer: packs are one-time; Refresh is opt-in monthly).
8. **Waitlist capture page** live at `/` or `/waitlist` (email field + "first 100 get [X]% off"). Use ConvertKit/Loops/Resend for the list.
9. **Status/ops:** error monitoring (Sentry free), a `#launch` note doc, and a saved canned reply for refunds and "looks like me?" questions.

**Day 0 Success Metrics:** All 9 items checked. One real Stripe purchase + refund completed by you. Likeness gate verified on 5 diverse faces. mail-tester ≥ 9/10.

---

## PHASE 1 — PRE-LAUNCH / WAITLIST (Days 1–5)

### DAY 1 — Proof assets + build-in-public kickoff
**Owner actions:**
- Generate your own headshot set through the product. Pick 3 "wow" before/after pairs. **Crucially, generate sets for 3–4 friends/volunteers across different skin tones, hair textures, and a woman + a man** — your differentiator is "built for every face," so your gallery must prove it. Get written permission to use their photos.
- Post X build-in-public thread: "I'm launching Trueframe in 5 days — AI headshots that actually look like you, built for every face. Most AI headshot tools are 82% White / 93% male (JAMA 2024). I built a likeness gate that rejects biased/off outputs before you ever see them. Building in public 🧵." Attach 3 before/afters. Pin it.
- Stand up the waitlist page with the offer: **"First 100 signups: 30% off launch week + free preview."**

**Success metrics:** 10+ before/after pairs banked; X thread posted with ≥3 diverse examples; waitlist live; first 5–10 signups from your own network.

### DAY 2 — Content engine + Reddit/FB warm-up (give, don't sell)
**Owner actions:**
- Film 3 short TikTok/Reels/Shorts: (1) "I uploaded 10 selfies, here's what came back" before/after reveal, (2) "Why AI headshots make people of color look nothing like themselves — and how I fixed it," (3) a quick LinkedIn-photo glow-up. Schedule, don't dump all at once.
- **Join + start participating** (don't pitch yet) in: r/SideProject, r/Entrepreneur, r/SaaS, r/LinkedIn, r/photography (read rules — many ban promo), r/IndianStreetBets-style is irrelevant; instead r/femalefashionadvice-adjacent and r/jobs for the LinkedIn-photo angle. On Facebook: "Women in [Tech/Business]" groups, "LinkedIn Networking" groups, freelancer/creator groups. Comment helpfully on 5 threads today to build account history (Reddit kills new accounts that only self-promote).
- Write 2 SEO articles (publish on your /blog): **"Best AI headshot generators 2026 (honest comparison)"** and **"Why do AI headshots not look like me? (and how to fix it)"** — target long-tail terms: `ai headshots that look like you`, `ai headshots for dark skin`, `ai headshots for women`, `headshotpro refund`, `aragon ai alternative`.

**Success metrics:** 3 videos scheduled; 5+ genuine community comments posted; 2 SEO posts published and submitted to Google Search Console.

### DAY 3 — Waitlist growth + ProductHunt prep
**Owner actions:**
- Publish first TikTok/Reel. Post a second X update (a metric, a screenshot of the likeness gate working, or a customer-style quote from a volunteer).
- **ProductHunt prep:** create your PH account if new, fill out the product page as a draft — tagline, 4–6 gallery images (lead with the diverse before/after gallery), a 30–60s demo video/GIF, first-comment maker story drafted. Pick **launch day = Day 6**, ideally a Tuesday/Wednesday, scheduled for 12:01am PT.
- **Line up a PH Hunter** (someone with followers) OR self-hunt — self-hunting is fine in 2026; don't overpay for a hunter. DM 15–20 supportive founders/friends asking them to "support on launch day" (do NOT ask for upvotes explicitly — PH penalizes that; ask them to "check it out and leave honest feedback").

**Success metrics:** PH draft 100% complete with assets; 15+ people committed to show up Day 6; waitlist ≥ 50.

### DAY 4 — First soft Reddit/FB value posts + email warm-up
**Owner actions:**
- Post a **value-first** thread (where rules allow) in r/SideProject / r/Entrepreneur: "I analyzed why AI headshot tools fail on diverse faces (JAMA: 82% White, 93% male outputs) — and built a likeness gate. Here's how it works [before/afters]." End with a soft "launching on PH Tuesday, waitlist in profile." Mirror to 1–2 FB groups reframed for that audience (e.g., women-in-business: "Tired of AI headshots that look like a stranger? I built this for us.").
- Send **waitlist email #1**: "We launch Tuesday. Here's a sneak peek + your 30% code." Include 2 before/afters. Build anticipation.
- Draft all Day-6 launch-day copy now: PH first comment, X launch thread, 3 Reddit posts (tailored per sub), 5 FB posts, the launch email. Schedule what you can.

**Success metrics:** ≥1 Reddit post with positive engagement (upvotes/comments, not removed); waitlist email #1 sent (track open rate, target ≥40%); all Day-6 copy drafted.

### DAY 5 — Final dry run + reminder
**Owner actions:**
- Full QA pass: do a fresh end-to-end purchase from an incognito browser as a stranger would. Check mobile. Check the discount code applies. Check refund button. Check analytics events fire.
- Publish 2nd TikTok/Reel. Post X "launching tomorrow" with the PH "ship" teaser.
- Send **waitlist email #2**: "Tomorrow 12:01am PT we're live on Product Hunt — here's the link, your code [CODE], and a thank-you." Ask them to "drop an honest comment on PH" (not "upvote").
- Pre-write 10 replies to predictable PH/Reddit questions (privacy, refund, does-it-look-like-me, pricing vs Aragon/HeadshotPro).

**Success metrics:** Clean incognito purchase confirmed; waitlist ≥ 80–100; email #2 sent; you're in bed early — Day 6 starts at midnight PT.

---

## PHASE 2 — PRODUCTHUNT LAUNCH (Day 6)

### DAY 6 — Launch day
**Owner actions (hour-by-hour, PT):**
- **12:01am PT:** Product goes live on PH. Post your maker first-comment (the JAMA-stat story + honest-refund promise + 14-day guarantee). Pin it.
- **12:05am:** Fire launch email #3 to full waitlist with direct PH link + discount code. Post X launch thread + the demo GIF. Post to your committed supporters' DMs ("we're live, would love honest feedback").
- **Morning (US wake-up):** Post tailored launch threads to r/SideProject, r/SaaS, r/Entrepreneur, r/LinkedIn (LinkedIn-refresh angle), and 3–5 FB groups. Each one native to that community, leading with the "built for every face" + honest-refund hook, never copy-paste identical text.
- **All day:** Reply to EVERY PH comment, Reddit comment, X reply within minutes. Engagement velocity + maker responsiveness is what PH ranking rewards. Answer the "does it look like me?" question with a before/after, every time.
- Publish 3rd TikTok/Reel ("We just launched — here's the diverse before/after gallery").
- Monitor Stripe + PostHog live. Watch for checkout breakage under load.

**Success metrics:** Top 5 Product of the Day (stretch: #1); 300+ PH page visits; 200+ free previews started; 80+ emails captured; **5–15 paid purchases today**; zero unresolved checkout errors.

---

## PHASE 3 — LAUNCH FALLOUT / CONVERT (Days 7–9)

### DAY 7 — Convert the spike
**Owner actions:**
- Keep replying to PH/Reddit/X — engagement continues for 48h post-launch.
- Email the **free-preview-started-but-didn't-buy** segment: "Here are your 2 samples — see the full 100? Your launch code expires in 48h." (Cart-recovery is your highest-ROI lever right now.)
- Post a "we launched + thank you / here's what happened" X recap with early numbers (build-in-public credibility).
- Triage every refund request within 24h, no friction — turn refunders into testimonials ("they refunded me no questions asked" is itself viral content).

**Success metrics:** Preview→paid conversion ≥ 5%; abandoned-preview email open ≥ 35%, ≥5 recovered sales; refund turnaround < 24h.

### DAY 8 — Harvest proof + handle objections
**Owner actions:**
- Collect 3–5 customer before/afters (ask buyers for permission, offer a free Refresh month). Add to landing gallery + a `/reviews` page.
- Turn the best result into a new TikTok/Reel and an X post. Reuse user content relentlessly.
- Write SEO post #3: **"HeadshotPro vs Trueframe: the refund difference"** and #4: **"Aragon AI alternative for accurate, diverse headshots."** Target the comparison/alternative keywords competitors rank on.
- Update FAQ with the top 3 real questions you got during launch.

**Success metrics:** ≥3 real customer testimonials live; 2 comparison SEO posts published; 1 new UGC-style video posted.

### DAY 9 — Fix funnel leaks
**Owner actions:**
- Open PostHog. Find the biggest drop-off (likely preview→email or email→checkout). Ship one concrete fix: clearer CTA, reorder pricing to push **Studio $39 as the HERO** (anchor it visually as "Most popular"), or add a trust badge near checkout.
- A/B the hero headline if traffic allows (likeness-promise vs honest-refund as lead).
- Reach out to 2–3 micro-influencers (career coaches, LinkedIn-tips creators, women-in-tech voices) offering free Series $59 packs for an honest before/after post.

**Success metrics:** One funnel fix shipped + measured; checkout-start→purchase ≥ 50%; 2 influencer/creator gifts sent.

---

## PHASE 4 — POST-LAUNCH FLYWHEEL (Days 10–14)

### DAY 10 — SEO + content compounding
**Owner actions:**
- Publish SEO post #5 targeting the underserved-audience long-tail: **"Best AI headshots for dark skin tones / textured hair / women in 2026"** — exactly the searches incumbents lose. Internally link all 5 posts.
- Submit sitemap to Google Search Console; request indexing on all posts.
- Repurpose each blog post into an X thread + a carousel for LinkedIn (your buyers literally need LinkedIn photos — be where they are).

**Success metrics:** 5 SEO posts live + indexed; first impressions showing in Search Console; 1 post repurposed to 2 channels.

### DAY 11 — Launch the Refresh MRR layer
**Owner actions:**
- Email all paid buyers: introduce **Refresh $9/mo** ("fresh looks every month — new styles, seasons, outfits; cancel anytime in one click"). First month discounted.
- Add a post-purchase upsell screen: after a pack is delivered, offer Refresh.
- Make the cancel flow genuinely one-click (counter-positions the "hard-to-cancel" viral apps — say so explicitly).

**Success metrics:** First 3–5 Refresh subscribers; upsell screen live; cancel flow ≤ 2 clicks and tested.

### DAY 12 — Community round 2 + referral loop
**Owner actions:**
- Second wave of community posts in NEW subs/groups you didn't hit Day 6 (r/jobs, r/resumes, r/femalefashionadvice-adjacent, content-creator Discords/FB groups). Always value-first, native, with a fresh before/after.
- Launch a simple **referral offer**: "Give a friend 20% off, get a free Refresh month." Add a shareable link to the dashboard.
- Reply to any new ProductHunt/Reddit late-comers (long-tail traffic).

**Success metrics:** 3 new community posts (none removed); referral live with ≥3 shares; +20 previews from new channels.

### DAY 13 — Measure, double down, prune
**Owner actions:**
- Pull the numbers: which channel drove the most *paid* customers (PH vs Reddit vs X vs TikTok vs SEO)? Kill what's dead, 2x what's working.
- Calculate: total buyers, AOV, refund rate, preview→paid %, MRR from Refresh. Compare against the ~40 buyers/mo goal.
- Post a build-in-public X thread with real launch numbers — transparency compounds trust and drives a second traffic wave.

**Success metrics:** Channel attribution clear; cumulative buyers tracked vs 40/mo target; refund rate < 10%; numbers thread posted.

### DAY 14 — Lock the repeatable weekly motion
**Owner actions:**
- Write your **steady-state weekly playbook** (the thing you repeat to 10x): 2 SEO posts/wk, 3 short-form videos/wk, 5 value-first community comments + 1 native post/wk, 1 build-in-public X update/wk, weekly buyer-testimonial harvest, monthly Refresh nurture email.
- Set a recurring win-condition dashboard (PostHog) you check each morning: visitors, preview starts, emails, purchases, MRR, refund rate.
- Plan the next launch surface for week 3+: a second ProductHunt-style hit (e.g., launch on Hacker News "Show HN," a niche directory, or a TikTok that's gaining traction — pour fuel there).

**Success metrics:** Documented repeatable weekly motion; daily dashboard live; on track to ~40 buyers/mo (~$1,200 MRR-equiv) with a clear path to 10x.

---

## Targets & KPI table (track daily in PostHog)

| Metric | Day 6 (launch) | Day 9 | Day 14 |
|--------|----------------|-------|--------|
| Cumulative free previews | 200+ | 400+ | 800+ |
| Emails captured | 80+ | 200+ | 350+ |
| Paid customers (cumulative) | 5–15 | 25+ | **40+** |
| Preview → paid conversion | ≥4% | ≥5% | ≥5% |
| Checkout-start → purchase | ≥45% | ≥50% | ≥55% |
| Refund rate | — | <10% | <10% |
| Refresh $9/mo subscribers | 0 | 0 | 3–10 |
| MRR-equiv (AOV ~$30) | ~$150–450 | ~$750 | **~$1,200** |

## Standing rules for the solo founder
- **Never ask for upvotes** on PH/Reddit — ask for "honest feedback." Platforms ban vote manipulation.
- **Reply within minutes** during launch windows — responsiveness is the algorithm.
- **Lead every asset with a diverse before/after** — your differentiation is visual proof, not claims.
- **Honor refunds instantly** — a frictionless refund is your most viral, most defensible marketing asset. Counter-positioning HeadshotPro only works if it's true.
- **Build in public weekly** — your transparency *is* the brand for an honesty-positioned product.
- Founder location is irrelevant to the buyer; never raise it, never let it shape positioning.
