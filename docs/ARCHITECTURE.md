# Trueframe — Architecture

## Stack

- **Next.js 14 (App Router) + TypeScript** — one deployable unit (UI + API).
- **Postgres + Prisma** — users, orders, credits ledger, models, jobs, images.
- **NextAuth v4** (Prisma adapter) — magic-link email + Google, DB sessions.
- **Stripe** — one-time packs + the $9/mo Refresh subscription, webhooks grant credits.
- **Replicate (Flux)** — per-user LoRA training or instant identity conditioning.
- **S3-compatible storage** (R2/S3/Supabase) — uploads + generated images.
- **Resend** — transactional + lifecycle email.

All managed/serverless so a solo founder runs it with ~zero ops.

## Demo vs live (graceful degradation)

`src/lib/env.ts` exposes a `features` object computed from `APP_MODE` + which keys
are present. Every integration checks its flag and falls back to a mock:

| Subsystem | Live | Demo / missing keys |
|---|---|---|
| AI | Replicate (Flux) | `mockProvider` — instant training, SVG placeholder headshots, deterministic embeddings |
| Payments | Stripe Checkout | simulated purchase that grants credits instantly |
| Storage | S3/R2 | local disk `./.data`, served via `/api/files/*` |
| Email | Resend | printed to server console |

This is why the whole product is clickable with zero accounts, and why you can
turn on integrations one at a time.

## Core flow: generation + the likeness gate

```
upload selfies ──▶ /api/train ──▶ startTraining()
                                    ├─ create PersonModel + TrainingPhotos
                                    ├─ embedFace(reference) ─▶ store refEmbedding
                                    └─ (live) zip selfies ─▶ Replicate LoRA train

buy pack ─▶ /api/checkout ─▶ (Stripe or simulated) ─▶ grantCredits + ledger

generate ─▶ /api/generate ─▶ createShoot() (1 GenerationJob per style)
                                    │
        Vercel cron / worker ─▶ /api/jobs/process ─▶ processJob():
          for each requested slot (bounded by maxRetries):
            consume 1 credit
            generate image ─▶ store ─▶ embedFace ─▶ cosineSimilarity vs refEmbedding
            evaluateGate(): pass | retry | force-accept(best)
            deliver Image(likenessScore, passedGate)
          when no jobs remain ─▶ email "results ready"
```

The gate (`src/lib/ai/likeness.ts`) is pure and unit-tested. `processJob` is
bounded (`slots × (maxRetries+1)` generations) and consumes one credit per
delivered headshot, so cost can never run away.

## Data model (`prisma/schema.prisma`)

- **User** (credits) + NextAuth `Account/Session/VerificationToken`
- **Order** / **Subscription** — commerce; **CreditLedger** — append-only audit
- **PersonModel** (status, `refEmbedding`, providerRef) + **TrainingPhoto**
- **GenerationJob** (status, counts) + **Image** (likenessScore, passedGate, delivered)
- **RefundRequest** — the honest refund
- **PreviewLead** — free-preview funnel + email capture
- **Event** — server-side analytics

## Jobs / async

Generation is async and idempotent-ish. In **demo** it runs inline (instant mock)
so results appear immediately. In **live**, `/api/generate` queues jobs and the
**Vercel cron** (or `npm run worker`) drains them via `processQueued`. Training
status is polled by `ensureModelReady`.

## Security & trust notes

- Cron endpoint is protected by `CRON_SECRET` (Bearer); Vercel injects it.
- Stripe webhooks verify signatures (`constructEvent`).
- Uploads are type/size validated; namespaced per user.
- Photos used only to make headshots; deletable. (See `/privacy`.)
- Refund abuse capped at the policy layer; COGS in cents makes generosity cheap.

## Where to tune for production

`src/lib/ai/replicate.ts` — the model input shapes depend on the exact Replicate
model versions you pin (Flux trainer + a face-embedding model for the gate, and
optionally a PuLID/InstantID-style model for the no-train path). This is the main
integration to verify against your chosen models.
