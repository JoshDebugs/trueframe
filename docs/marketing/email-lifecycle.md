# Trueframe — Transactional & Lifecycle Email Sequences

Complete, copy-paste-ready email copy. Every email is written for a solo founder sending via a tool like Resend, Loops, MailerLite, or ConvertKit. Merge tags use `{{first_name}}`, `{{preview_url}}`, `{{gallery_url}}`, etc. — rename to match your ESP.

**Sender identity (use everywhere):** `From: Maya at Trueframe <hello@trueframe.ai>` — a real first name outperforms a faceless brand. (Pick one consistent human name and keep it.)

**Global rules baked into this copy:**
- Plain-text-feeling HTML. One clear CTA per email. Mobile-first short paragraphs.
- The refund promise ("see every photo, full refund within 14 days if it's not you — even after you download") appears in every commercial email as trust glue.
- Likeness + representation is the differentiator — say "looks like *you*" and "built for every face" repeatedly.
- No fake scarcity. Honesty is the brand. The one deadline we use (14-day refund / launch-credit expiry) is real.

---

## 0. Sequence map (what fires when)

| Trigger | Sequence | Emails | Timing |
|---|---|---|---|
| User uploads selfie, preview renders | **A. Preview-result** | 1 | Immediately on render |
| Preview viewed, no purchase | **B. Abandoned-preview nudge** | 3 | +1h, +24h, +72h |
| Purchase completed | **C. Post-purchase onboarding** | 1 | Immediately on payment |
| Headshots finished rendering | **D. Results-ready** | 1 | On render complete |
| 3 days after results delivered | **E. Review / UGC request** | 1 (+1 reminder optional) | +3 days |
| Refresh subscriber lapses/cancels | **F. Subscription winback** | 2 | +1 day, +10 days |
| Active Refresh subscriber, monthly | **G. New-looks campaign** | 1 (recurring) | Monthly, on drop day |

---

## A. Preview-result email — the conversion hook

Fires the instant the 2 free watermarked previews render. This is the single highest-leverage email in the product. Goal: get them back to the gallery and convert to Starter/Studio.

**Subject line A/B set (rotate, keep the winner):**
- `{{first_name}}, your 2 free headshots are ready 👀`
- `This is what you look like as a pro headshot`
- `We made 2 headshots of you — take a look`

**Preheader:** `Free preview inside. No payment, no catch. See if it actually looks like you.`

**Body:**

> Hi {{first_name}},
>
> Your two free Trueframe previews are done — and they actually look like you.
>
> [ **See my 2 free headshots →** ]({{preview_url}})
>
> Quick heads-up: these two are low-res and watermarked. That's on purpose — we'd rather you judge the *likeness* before you pay a cent.
>
> Here's what the full shoot unlocks:
>
> - **40–100+ high-res headshots**, no watermark, yours to download
> - Multiple styles and backgrounds (office, studio, outdoor, soft neutral)
> - Every photo runs through our likeness gate — anything that doesn't look like the real you gets rejected and regenerated before you ever see it
>
> And the part no one else will say out loud: **if the photos aren't you, you get a full refund within 14 days — even after you download them.** No "you opened the file, so the sale is final" trap.
>
> [ **Unlock my full shoot — from $19 →** ]({{checkout_url}})
>
> — Maya, Trueframe
>
> *P.S. We built Trueframe because most AI headshot tools quietly fail on darker skin tones, textured hair, and women's faces. Yours should look like you, not like a stranger. If it doesn't, tell me and I'll fix it personally.*

**Footer (all emails):** `Trueframe · AI headshots that actually look like you` · `Unsubscribe` · `Your photos are deleted on request, anytime.`

---

## B. Abandoned-preview nudge (3 emails)

Fires when someone viewed the preview but didn't buy. Stop the sequence the moment they purchase.

### B1 — +1 hour: handle the #1 objection (likeness doubt)

**Subject:** `Not 100% sure it looked like you?`
**Preheader:** `That's exactly why the full shoot exists — and why the refund is real.`

> Hi {{first_name}},
>
> You saw your two free previews. Maybe one nailed it, maybe one felt a little "off."
>
> That's normal for a free, low-res sample — it's two shots out of a possible hundred. The full shoot is where it clicks: we fine-tune a model on *your* face, then generate dozens of options and silently throw out the ones that don't look like you.
>
> You're not gambling. **See every single photo, and if it's not you, get a full refund within 14 days — even after downloading.**
>
> [ **Unlock my full shoot — from $19 →** ]({{checkout_url}})
>
> — Maya

### B2 — +24 hours: social proof + representation angle

**Subject:** `For the people other AI tools get wrong`
**Preheader:** `Darker skin, textured hair, women's faces — built to get these right, not whiten them.`

> Hi {{first_name}},
>
> A quick, uncomfortable fact: a 2024 JAMA study found AI image tools produced headshots that were 82% White and 93% male. If you've ever gotten back an AI photo that lightened your skin, changed your hair texture, or just didn't look like *you* — that's not your fault. The tools were never built for you.
>
> Trueframe was. Every shoot runs through an automatic likeness-and-fairness gate that catches and regenerates off-likeness or whitewashed results before they ever reach you.
>
> > "First AI headshots where my hair actually looked like my hair." — early Trueframe user
>
> Your previews are still saved here:
>
> [ **Go to my preview →** ]({{preview_url}})
>
> And the full shoot, if you're ready:
>
> [ **Unlock from $19 →** ]({{checkout_url}})
>
> Still you. Always refundable for 14 days.
>
> — Maya

### B3 — +72 hours: last nudge + soft deadline (preview expiry)

**Subject:** `Your free previews expire soon, {{first_name}}`
**Preheader:** `We delete preview data after 7 days. Grab the full shoot before it clears.`

> Hi {{first_name}},
>
> Heads-up — we automatically delete preview data after 7 days (privacy first, always). After that you'd need to re-upload to start over.
>
> If you want the full set — 40 to 100+ headshots that actually look like you, multiple styles, no watermark — now's the easy moment, while your model's still warm.
>
> [ **Unlock my full shoot →** ]({{checkout_url}})
>
> Most people pick **Studio ($39)** — 100+ headshots across multiple styles and backgrounds. Starter ($19) is great if you just need one clean look for LinkedIn.
>
> Either way: full refund within 14 days if it's not you. That promise doesn't expire.
>
> — Maya
>
> *P.S. Reply to this email if a specific look or background isn't offered yet — I read every reply.*

---

## C. Post-purchase onboarding

Fires immediately on payment. Job: confirm the order, set render-time expectations, reduce "where is it?" anxiety, and tell them how to get the best result.

**Subject:** `You're in 🎉 Here's what happens next`
**Preheader:** `Your {{plan_name}} shoot is processing. Best-photo tips inside.`

> Hi {{first_name}},
>
> Payment confirmed — welcome to Trueframe. Here's exactly what happens now.
>
> **1. We're building your personal model.** We fine-tune on the photos you uploaded so the results look like the real you, not a generic face.
>
> **2. Your shoot is rendering.** Most {{plan_name}} shoots are ready in **30–90 minutes**. We'll email you the moment it's done — you don't need to keep this page open.
>
> **3. Every photo passes the likeness gate.** Off-likeness or skin-tone-shifted results get auto-rejected and regenerated, so you only ever see photos that look like you.
>
> **What you bought:** {{plan_name}} — {{headshot_count}} headshots, {{style_count}} style(s).
>
> While you wait, two things that make results noticeably better next time:
> - Upload selfies with **even lighting and a few different angles**
> - Include **one or two recent photos** so the likeness reflects how you look today
>
> **Your honest guarantee:** when your photos land, look through every one. If it's not you, reply within 14 days and I'll refund you in full — even if you've already downloaded them.
>
> Hang tight — yours is on the way.
>
> — Maya, Trueframe
>
> *Questions before it's ready? Just reply. A human (me) answers.*

---

## D. Results-ready

Fires when the gallery is rendered. This email earns the upsell and primes the review/UGC ask later.

**Subject line A/B set:**
- `Your headshots are ready, {{first_name}} 📸`
- `Done — go see yourself`
- `{{headshot_count}} headshots, all you, ready to download`

**Preheader:** `Download in full res. If any photo isn't you, you're covered for 14 days.`

> Hi {{first_name}},
>
> Your shoot is done. {{headshot_count}} headshots, full resolution, no watermark.
>
> [ **View & download my headshots →** ]({{gallery_url}})
>
> A few things worth knowing:
> - **Download anything, anytime** — your gallery stays live for {{retention_days}} days.
> - Every photo here cleared the likeness gate. Pick your favourites for LinkedIn, your website, your team page.
> - Want a fresh batch next month without redoing your upload? **Refresh ($9/mo)** drops new looks on your existing model — cancel in one click, anytime, no weekly-renew nonsense.
>
> **And the promise still stands:** look through every photo. If any of them isn't *you*, reply within 14 days and I'll refund you in full — even though you've downloaded them. I mean it.
>
> [ **Open my gallery →** ]({{gallery_url}})
>
> — Maya
>
> *P.S. If you love them, I'd be honoured if you tagged @trueframe — but no pressure, I'll ask properly in a few days.*

---

## E. Review / UGC request

Fires +3 days after results delivered (enough time to use a photo). Goal: a public review + before/after UGC for organic distribution (the founder's whole growth channel).

**Subject:** `Quick favour, {{first_name}}? (2 minutes)`
**Preheader:** `Tell me if your headshots looked like you — and if you're up for a before/after.`

> Hi {{first_name}},
>
> It's been a few days since your Trueframe shoot. The one question I actually care about:
>
> **Did they look like you?**
>
> If yes, two things would genuinely help a solo founder going up against the big tools:
>
> **1. Leave a quick review** (one line is plenty):
> [ **Write a 30-second review →** ]({{review_url}})
>
> **2. Share a before/after** — your original selfie next to a Trueframe headshot. These convince people more than anything I could write. Tag **@trueframe** on X / Instagram / TikTok, or just reply to this email with the two images and I'll post it (with credit, or anonymously — your call). As a thank-you, **I'll add a free month of Refresh** to your account.
>
> And if they *didn't* look like you — please tell me instead of staying quiet. Reply to this email. I'll either fix the shoot or refund you under the 14-day promise. Honest feedback is worth more to me than a 5-star I didn't earn.
>
> — Maya, Trueframe

**Optional E2 reminder (+4 days, only if no review and no reply):**
**Subject:** `No worries if not — but did they look like you?`

> Hi {{first_name}}, no pressure at all — just following up once. A one-line review helps people like you find a tool that's actually built for their face: [ **Leave a quick review →** ]({{review_url}}). And the offer stands: send a before/after and I'll credit a free month of Refresh. — Maya

---

## F. Refresh subscription winback (2 emails)

Fires when a Refresh subscriber cancels or a payment lapses. Goal: reactivate or, failing that, learn why.

### F1 — +1 day: low-friction, value-led

**Subject:** `Your Refresh looks are paused — want them back?`
**Preheader:** `One click reactivates. Your model's still trained, so new looks are instant.`

> Hi {{first_name}},
>
> Your Trueframe Refresh just paused, so no new looks will drop this month.
>
> Good news: **your trained model is still here.** Reactivate and your next batch of fresh styles is ready in minutes — no re-uploading, no starting over.
>
> [ **Resume Refresh — $9/mo →** ]({{resubscribe_url}})
>
> And in case it was ever a worry: Refresh is **cancel-in-one-click, anytime.** No weekly auto-renew, no hoops. That's the whole point of Trueframe.
>
> — Maya
>
> *P.S. If you cancelled because a look or scene was missing, just reply and tell me what you wanted — it might already be in this month's drop.*

### F2 — +10 days: feedback + honest offer (don't beg)

**Subject:** `Last one from me — what would've kept you?`
**Preheader:** `Two-tap answer. And a small offer if you want one more month.`

> Hi {{first_name}},
>
> I won't keep emailing about this — promise. But you're exactly the person Trueframe is built for, so I'd love 10 seconds of honesty. Why did Refresh stop being worth it?
>
> - [Looks felt repetitive]({{feedback_repetitive_url}})
> - [Didn't use it enough]({{feedback_usage_url}})
> - [Likeness slipped]({{feedback_likeness_url}})
> - [Price]({{feedback_price_url}})
>
> If you'd give it one more month, here's **50% off your next month** — `{{coupon_code}}`:
>
> [ **Resume at $4.50 for a month →** ]({{resubscribe_discount_url}})
>
> Either way, thank you for trying something a solo founder built. It means a lot.
>
> — Maya

---

## G. Monthly new-looks campaign (recurring, active Refresh subscribers)

Sends on the monthly drop day. Goal: drive opens into the gallery, reinforce value, keep churn low. Rotate the theme each month so it never feels templated.

**Subject line A/B set (rotate per month):**
- `Your {{month}} looks just dropped 🔥`
- `New month, new you — {{drop_theme}} is live`
- `{{first_name}}, this month's headshots are ready`

**Preheader:** `This month: {{drop_theme}}. Already on your model — go see.`

> Hi {{first_name}},
>
> Your {{month}} Refresh batch is live. This month's theme: **{{drop_theme}}** (think {{drop_examples}}).
>
> [ **See this month's looks →** ]({{gallery_url}})
>
> All of it's already rendered on your trained model, so it still looks like you — and every shot cleared the likeness gate, as always.
>
> Three ways people are using this drop:
> - Refresh that LinkedIn banner + photo so they match
> - A new look for a podcast guest spot or speaker bio
> - Profile pics across X, Instagram, and Slack that finally feel consistent
>
> [ **Download my {{month}} set →** ]({{gallery_url}})
>
> Want a *consistent set* — same you across many scenes and outfits for a full personal-brand refresh? That's our **Series ($59)** pack: [ see Series → ]({{series_url}}).
>
> See you next month,
> Maya
>
> *P.S. Reply and tell me what theme you want next month. Subscriber requests jump the queue.*

---

## Quick-reference: merge tags used

`{{first_name}}` · `{{preview_url}}` · `{{checkout_url}}` · `{{gallery_url}}` · `{{review_url}}` · `{{resubscribe_url}}` · `{{resubscribe_discount_url}}` · `{{coupon_code}}` · `{{plan_name}}` · `{{headshot_count}}` · `{{style_count}}` · `{{retention_days}}` · `{{month}}` · `{{drop_theme}}` · `{{drop_examples}}` · `{{series_url}}` · `{{feedback_*_url}}`

## Send-tool notes for a solo founder
- **Transactional emails (A, C, D)** must go via a transactional/event stream (Resend, Postmark, Loops events) so they never get caught in marketing throttling and always deliver instantly on the trigger.
- **Lifecycle emails (B, E, F, G)** can run as automations/flows in the same tool (Loops, MailerLite, ConvertKit). Honor unsubscribe on B/E/F/G; A/C/D are transactional and exempt but keep a footer anyway.
- **Hard rule:** the moment someone purchases, kill the B (abandoned-preview) flow. The moment someone re-subscribes, kill the F (winback) flow. Mis-fires here read as spammy and break the honesty brand.
- Keep one consistent human sender name. Reply-to a real inbox you read — "a human answers" is a promise this copy makes repeatedly.