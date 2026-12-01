/**
 * Central environment access. Never read process.env directly elsewhere.
 *
 * Trueframe runs in two modes:
 *  - "demo": no external accounts required. Mock AI, simulated checkout, local
 *            disk storage, magic links printed to console. Great for local dev
 *            and for showing the full flow before wiring real keys.
 *  - "live": real Replicate + Stripe + S3 + Resend.
 *
 * The mode auto-degrades: even in "live", any subsystem missing its keys falls
 * back to the mock so the app never hard-crashes during incremental setup.
 */

function str(key: string, fallback = ""): string {
  return process.env[key] ?? fallback;
}

function num(key: string, fallback: number): number {
  const v = process.env[key];
  if (v === undefined || v === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

const APP_MODE = (str("APP_MODE", "demo").toLowerCase() === "live" ? "live" : "demo") as
  | "live"
  | "demo";

export const env = {
  mode: APP_MODE,
  isLive: APP_MODE === "live",

  appUrl: str("NEXT_PUBLIC_APP_URL", "http://localhost:3000").replace(/\/$/, ""),
  appName: str("NEXT_PUBLIC_APP_NAME", "Trueframe"),

  databaseUrl: str("DATABASE_URL"),

  auth: {
    secret: str("NEXTAUTH_SECRET", "dev-secret-change-me"),
    url: str("NEXTAUTH_URL", "http://localhost:3000"),
    googleId: str("GOOGLE_CLIENT_ID"),
    googleSecret: str("GOOGLE_CLIENT_SECRET"),
  },

  email: {
    resendKey: str("RESEND_API_KEY"),
    from: str("EMAIL_FROM", "Trueframe <hello@trueframe.studio>"),
  },

  stripe: {
    secret: str("STRIPE_SECRET_KEY"),
    webhookSecret: str("STRIPE_WEBHOOK_SECRET"),
    prices: {
      starter: str("STRIPE_PRICE_STARTER"),
      studio: str("STRIPE_PRICE_STUDIO"),
      series: str("STRIPE_PRICE_SERIES"),
      refresh: str("STRIPE_PRICE_REFRESH"),
    },
  },

  replicate: {
    token: str("REPLICATE_API_TOKEN"),
    fluxModel: str("REPLICATE_FLUX_MODEL", "black-forest-labs/flux-dev"),
    trainer: str("REPLICATE_FLUX_TRAINER", "ostris/flux-dev-lora-trainer"),
    faceEmbedModel: str("REPLICATE_FACE_EMBED_MODEL", "andreasjansson/clip-features"),
    modelOwner: str("REPLICATE_MODEL_OWNER"),
  },

  s3: {
    endpoint: str("S3_ENDPOINT"),
    region: str("S3_REGION", "auto"),
    bucket: str("S3_BUCKET", "trueframe"),
    accessKeyId: str("S3_ACCESS_KEY_ID"),
    secretAccessKey: str("S3_SECRET_ACCESS_KEY"),
    publicBaseUrl: str("S3_PUBLIC_BASE_URL"),
  },

  likeness: {
    threshold: num("LIKENESS_THRESHOLD", 0.62),
    maxRetries: num("LIKENESS_MAX_RETRIES", 3),
  },

  cronSecret: str("CRON_SECRET", "dev-cron-secret"),
  adminEmails: str("ADMIN_EMAILS")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean),
};

// Per-subsystem readiness. Used to decide mock vs real at call sites.
export const features = {
  ai: env.isLive && Boolean(env.replicate.token),
  stripe: env.isLive && Boolean(env.stripe.secret),
  s3: env.isLive && Boolean(env.s3.accessKeyId && env.s3.secretAccessKey && env.s3.bucket),
  email: Boolean(env.email.resendKey),
  google: Boolean(env.auth.googleId && env.auth.googleSecret),
};

export function isAdmin(email?: string | null): boolean {
  if (!email) return false;
  return env.adminEmails.includes(email.toLowerCase());
}
