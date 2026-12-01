# Trueframe — Customer-Support Automation Blueprint

A solo-founder support stack: a public help-center FAQ, the top-10 canned macros, the honest-refund SOP with abuse caps, and the wiring for an AI support agent that deflects ~80% of tickets and escalates the rest cleanly.

Stack assumption (cheapest path that works for a solo founder): **Crisp** (free tier: live chat + help center + knowledge base + simple bot) or **Plain/Chatwoot** if you prefer open-source. Email fallback: `support@trueframe.ai`. The macros, FAQ, and escalation logic below are tool-agnostic — paste them into whatever you use.

---

## Part 1 — Help-Center FAQ (public, SEO-indexed)

Publish these at `trueframe.ai/help`. Each answer doubles as long-tail SEO content (e.g. "do AI headshots look like me", "AI headshot refund"). Keep the voice plain, honest, and reassuring — these customers were burned before.

### Getting started & how it works

**1. How does Trueframe work?**
You upload 8–15 selfies. We build a private AI model of *your* face (a per-user fine-tune — not a generic filter), then generate professional headshots in the styles you picked. Most shoots are ready in **20–60 minutes**. You get an email the moment they're done. Every photo is yours to download.

**2. How many photos do I upload, and what makes a good upload?**
Upload **8–15 photos** of just you. Best results come from: a mix of angles and expressions, recent photos, good lighting, no sunglasses or hats, no heavy filters, and no other people in the frame. Avoid group shots and full-body distance shots — close-to-medium face shots train the model best. If you upload fewer than 8 or they're all near-identical, likeness suffers.

**3. How long until my headshots are ready?**
Typically **20–60 minutes**. At peak times it can take up to 2 hours. We email you a link as soon as they're done — you don't need to keep the tab open.

**4. What's the difference between the plans?**
- **Free Preview** — 2 watermarked low-res samples so you can see the likeness before paying. Email required.
- **Starter ($19)** — 40 headshots, 1 style theme.
- **Studio ($39)** — 100+ headshots across multiple styles and backgrounds. *(Most popular.)*
- **Series ($59)** — a consistent set: the same you across many scenes, outfits, and settings — great for a full personal-brand refresh.
- **Refresh ($9/mo)** — fresh looks delivered monthly. Cancel anytime in one click.

**5. Can I really cancel the $9/mo Refresh plan anytime?**
Yes — one click in your account under **Billing → Cancel**. No email, no "are you sure" maze, no retention call. You keep access until the end of the period you already paid for. We deliberately built this the opposite way to the weekly auto-renew apps.

### Likeness, quality & fairness

**6. Will the headshots actually look like me?**
That's the whole point of Trueframe. We train a model on your face specifically, and every generated image passes through an automatic **likeness gate** — if an image drifts too far from you, we silently throw it out and regenerate before you ever see it. Try the free preview first: if the 2 samples don't look like you, don't pay.

**7. I have darker skin / textured hair / I'm a woman — will it represent me accurately?**
Yes — this is exactly who we built Trueframe for. Many AI tools skew White and male (a 2024 JAMA study found AI image outputs were 82% White and 93% male). Our likeness gate specifically checks for skin-tone, hair-texture, and gender accuracy and rejects+regenerates outputs that wash you out or alter your features. If any result still misrepresents you, tell us — that's a bug to us, and you're covered by the refund.

**8. The headshots don't look like me. What now?**
First, this is covered — see the refund policy (Q14). Before refunding, we'd love a quick shot at fixing it: reply with which images miss and (if you're open to it) re-upload a couple more varied, well-lit photos. Often a re-train nails it. If you'd rather just have your money back, that's a no-questions-asked refund within 14 days.

**9. Can I pick specific backgrounds, outfits, or styles?**
Yes. Starter includes 1 style theme; Studio and Series include multiple (office, studio gray, outdoor, neutral, etc.). Series is designed for consistent identity across many scenes and outfits. You choose at checkout and can mix themes.

**10. Can I use these on LinkedIn, resumes, or my website?**
Absolutely — that's what they're for. You own full commercial rights to your downloaded headshots. No attribution to Trueframe required.

### Privacy & data

**11. What happens to my uploaded photos and my AI model?**
Your photos and your personal AI model are private to you. We use them only to generate *your* headshots. You can delete your uploads and your trained model anytime from **Account → Privacy → Delete my data**, and we permanently delete training images within 30 days of shoot completion by default. We never sell your data or use your face to train shared/public models.

**12. Do you use my face to train models for other users?**
No. Your fine-tune is yours alone. Other customers never benefit from or see your images or model.

### Billing & access

**13. How do I download my photos / I lost the link.**
Log in at trueframe.ai and go to **My Shoots** — every shoot you've ever generated lives there with full-resolution downloads. The email link can expire; your account never does.

**14. What's your refund policy?**
Simple and honest: **see every photo first, and if it's not you, get a full refund within 14 days of your shoot completing — even after you've downloaded.** No "downloading voids your refund" trap. Just reply to your order email or message support. (Fair-use caps apply to repeat refunders — see Q15.)

**15. Is there any limit on refunds?**
Only to prevent abuse. The honest refund is per-person, not per-order — if someone repeatedly buys, downloads a full set, and refunds across multiple accounts/cards, we may decline further refunds or close the account. Genuine customers never hit this.

**16. I was charged but didn't get my photos / something failed.**
Almost always a generation hiccup. Message us with your order email — we'll re-run the shoot for free immediately, or refund you in full. You won't be charged twice.

**17. Do you offer team or bulk pricing?**
Right now Trueframe is self-serve and built for individuals. If you want headshots for a whole team, email support@trueframe.ai and we'll sort something out manually.

**18. What payment methods do you accept?**
All major cards via Stripe. Prices are in USD; your bank handles conversion. The charge appears as "TRUEFRAME" on your statement.

---

## Part 2 — Top 10 Canned Macros

Paste-ready. Variables in `{curly braces}`. Keep tone warm, short, and never defensive — these people expect to be tricked, so over-deliver on honesty.

**Macro 1 — "Doesn't look like me" (the #1 ticket)**
> Hi {first_name}, thanks for telling me — getting the likeness right is the entire reason Trueframe exists, so this matters to me.
> Two options, your call:
> 1. Let me re-run it. If you upload 2–3 more photos with varied angles and good lighting, a re-train usually nails the likeness — no extra charge.
> 2. Full refund, no questions asked. You're well inside the 14-day window and you keep any photos you've already downloaded.
> Just reply with "re-run" or "refund" and I'll do it today.

**Macro 2 — Refund request (in-window, approve)**
> Hi {first_name}, done — I've refunded your {plan} order in full (${amount}) back to your original card. It usually shows up in 5–10 business days depending on your bank. You can keep any photos you downloaded. Thanks for giving Trueframe a try, and sorry it wasn't the right fit. If you ever want to retry with fresh uploads, I'm here.

**Macro 3 — "How long does it take / where are my photos?"**
> Hi {first_name}, your shoot is processing now — most are ready in 20–60 minutes (up to ~2 hours at busy times). You don't need to keep the tab open; I'll email a link to {email} the second it's done. You can also check anytime at trueframe.ai → My Shoots. I'll keep an eye on yours.

**Macro 4 — Upload guidance (before purchase or after a weak result)**
> Hi {first_name}, here's how to get the best likeness:
> • 8–15 photos of just you (no group shots)
> • Mix of angles and expressions
> • Recent, well-lit, no sunglasses/hats, no heavy filters
> • Close-to-medium face shots beat full-body distance shots
> Upload those and the model has plenty to work with. Want me to review your set before you generate?

**Macro 5 — Fairness / representation concern**
> Hi {first_name}, thank you for raising this — accurate representation across skin tones, hair textures, and genders is something we built Trueframe specifically to get right, because most tools don't. If any result misrepresents you, I treat that as a bug, not a "style." Send me the images that miss and I'll re-run with adjustments at no cost — and you're always covered by the full refund. I genuinely want to see what came out.

**Macro 6 — Cancel Refresh subscription**
> Hi {first_name}, you can cancel in one click at trueframe.ai → Billing → Cancel — it takes effect immediately and you keep access through {period_end}. I've also gone ahead and cancelled it for you now so it's handled: no further charges. If something about the monthly looks fell short, I'd love to hear it.

**Macro 7 — Charged but generation failed / no photos**
> Hi {first_name}, sorry about that — that's a generation hiccup on our end, not a double charge. I've re-run your shoot for free and you'll get the link within the hour. If you'd rather just have your money back instead, say the word and I'll refund the full ${amount} right now.

**Macro 8 — Privacy / data deletion request**
> Hi {first_name}, your photos and your AI model are private to you and never used to train anything shared. I've deleted your uploaded photos and trained model now — done. (You can also self-serve this anytime under Account → Privacy → Delete my data.) Your generated headshots stay in your account unless you'd like those removed too — just say so.

**Macro 9 — Plan/feature question (which plan should I buy?)**
> Hi {first_name}, quick guide:
> • Just need a solid LinkedIn photo? **Starter ($19)** — 40 shots, 1 style.
> • Want variety to choose from? **Studio ($39)** — 100+ shots, multiple styles/backgrounds (most people pick this).
> • Building a personal brand / need the same you across many scenes and outfits? **Series ($59)**.
> And the free preview gives you 2 samples first so you can check the likeness before paying. Happy to recommend based on what you need it for.

**Macro 10 — Repeat-refunder / abuse soft-decline**
> Hi {first_name}, I want to be straight with you. Our refund promise is genuine, but it's meant for customers who weren't happy with their result — not for repeated buy-download-refund cycles, which I'm seeing on this account. Because of that I'm not able to approve another refund here. If you had a real quality problem with this specific shoot, tell me what went wrong and I'll look into a re-run. Thanks for understanding.

---

## Part 3 — Honest-Refund SOP

### Principle
The refund is a positioning weapon, not a liability. "See every photo, full refund within 14 days even after download" must be honored fast and ungrudgingly for real customers — that's the counter-position to HeadshotPro's download-voids-refund trap. The only job of the SOP is to keep that promise cheap and abuse-proof.

### Eligibility (auto-approve if ALL true)
1. Within **14 days** of shoot-completion timestamp.
2. Customer's **lifetime refund count ≤ 1** (this is their first or second refund ever).
3. Not flagged for abuse (see caps below).
4. Any plan, downloaded or not — downloading never voids it.

If all true → refund in full, same day, no questions. Use **Macro 2**. Target response time: **under 4 business hours**.

### Process (Stripe + Crisp)
1. Customer requests refund (email, chat, or in-app "Request refund" button on the shoot page).
2. Open Stripe → find charge by customer email/order ID → **Refund full amount** to original payment method.
3. Tag the conversation `refunded` and log it in your refund tracker (a Google Sheet or Stripe metadata field `refund_count`). Increment that customer's lifetime refund count.
4. Send **Macro 2**. Do **not** revoke their downloaded files — that's the point.
5. If they cited a likeness/fairness issue, offer the re-run first (**Macro 1**) — but never make the refund conditional on accepting it.

### Build a self-serve refund button
Add a "Request full refund" button on each completed shoot page that, within the 14-day window and for accounts under the cap, triggers an automatic Stripe refund + confirmation email with zero human touch. This removes your single largest ticket category entirely. Above the cap or outside the window, the button opens a support conversation instead.

### Abuse caps (the only friction)
Track per **person**, not per order — key on email + card fingerprint + (optionally) device. Stripe's `payment_method` fingerprint catches the same card across accounts.

| Signal | Threshold | Action |
|---|---|---|
| Lifetime refunds | ≥ 2 | Manual review before 3rd refund; require a specific quality reason |
| Buy → download full set → refund pattern | ≥ 2 cycles | Soft-decline further refunds (**Macro 10**) |
| Same card fingerprint across multiple accounts refunding | Any | Flag, deny, consider blocking card |
| Refund requested after 14 days | Any | Decline politely; offer a free re-run as goodwill |
| Chargeback filed without contacting support | Any | Submit Stripe evidence (delivery + download logs); blocklist email/card |

Genuine customers essentially never trip these. The caps exist solely so the honest refund can stay honest without becoming free-content farming. **Never advertise the caps** in marketing — only surface them when someone actually hits one (Q15 in the FAQ is the public-facing soft version).

### Cost sanity check
COGS is ~$0.10–0.50/shoot. Even at a generous 5–8% refund rate on a $30 AOV, refund cost is rounding error against the trust and word-of-mouth the promise buys. Don't optimize against it.

---

## Part 4 — Wiring the AI Support Agent

Goal: deflect 70–85% of tickets autonomously, escalate the rest to the founder's inbox with full context. Zero sales contact, 24/7 coverage across timezones (important — buyer is global, founder is solo).

### Tooling
- **Crisp** (free → $25/mo) has a built-in bot + knowledge base, or use an LLM agent (Claude via API) wired to the help center as its knowledge base. For a solo founder, start with Crisp's knowledge-base bot; graduate to an LLM agent (e.g. **Fin/Intercom**, **Chatbase**, or a custom Claude agent) once volume justifies it.
- Connect the agent's knowledge base to **Part 1 (the FAQ)** verbatim — that's your single source of truth. Re-sync whenever the FAQ changes.

### Knowledge base for the agent
Feed it exactly:
1. All 18 FAQ answers (Part 1).
2. The refund eligibility rules (auto-approve conditions only — *not* the abuse-cap thresholds; those stay private so they can't be gamed).
3. Plan/pricing table.
4. Upload best-practices.
5. A short "voice" instruction: *honest, warm, plain-English, never defensive, never overpromise on likeness, always mention the free preview and the real refund.*

### System-prompt rules for the agent
> You are Trueframe's support assistant. Be honest, warm, and concise. You CAN: answer FAQ questions, give upload guidance, explain plans, check shoot status (via the order lookup tool), and tell customers their refund is covered. You CANNOT: process refunds, change billing, access another user's data, or make promises about likeness beyond "try the free preview." Never invent policy. If unsure, escalate. Always disclose you're an AI assistant when asked.

### Escalation rules (hand to founder when…)
| Trigger | Why | Route |
|---|---|---|
| Customer asks for / agrees to a **refund** | Money movement = human | Tag `refund-request`, create ticket, notify founder |
| **Cancel + upset** or any churn-risk emotion | Save the relationship | Notify founder (real-time push) |
| **Fairness/representation complaint** | Brand-critical, needs care | Notify founder immediately, don't auto-resolve |
| **Privacy/data-deletion** request | Legal/trust | Auto-acknowledge, queue for founder to execute deletion |
| **Chargeback / legal / press / partnership** keyword | High stakes | Founder only |
| Agent **confidence low** or 2 failed resolution attempts | Avoid bad answers | Hand off with full transcript |
| **Bulk/team** request | Manual deal | Founder |

### Auto-resolvable (agent closes without founder)
Shoot-status checks (Macro 3), upload guidance (Macro 4), plan questions (Macro 9), "how do I download" (Q13), "how does it work" (Q1), self-serve cancel instructions (Macro 6), privacy explanation (Q11–12). These are the bulk of volume.

### Escalation handoff format (what lands in founder's inbox/Slack)
```
[ESCALATION: refund-request] {customer_email}
Plan: {plan} | Amount: ${amount} | Shoot completed: {date} (Day {N}/14)
Lifetime refunds: {count}   ← check abuse cap
Customer said: "{message}"
Suggested macro: Macro 2 (approve) or Macro 10 (if count ≥ 2)
```

### Operating loop for the solo founder
1. Agent handles tier-1 24/7.
2. Escalations hit one channel (Slack or email) with the handoff format above.
3. Founder triages 2–3x/day: most are one-click refunds (Macro 2) or re-runs (Macro 1).
4. Weekly: review the agent's auto-resolved transcripts for 15 min, fix any wrong answers, update the FAQ → re-sync the knowledge base. The FAQ improving over time is what drives deflection up and ticket volume down as you scale past 40 buyers/mo.

### Day-1 minimum viable version (if you launch before any bot)
A canned-response set (Part 2) + an auto-reply on `support@trueframe.ai`:
> "Thanks for reaching out — I'm a solo founder and I personally read every message, usually replying within a few hours. If it's about a refund: yes, it's covered, full refund within 14 days even after download, and I'll take care of it as soon as I see this. Meanwhile the help center may have your answer: trueframe.ai/help"

That single auto-reply plus the 10 macros is enough to run support manually until volume forces automation.
