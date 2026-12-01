/**
 * Product catalog. Single source of truth for packs, prices, and the credits
 * each grants. Credits == number of delivered, likeness-passed headshots.
 *
 * Pricing strategy (from market research): anchor BELOW Aragon ($35–75) because
 * COGS is cents on Flux. Studio is the hero. Series sells the "consistent set"
 * job no incumbent nails. Refresh ($9/mo) is the recurring MRR layer.
 */

export type PackKey = "starter" | "studio" | "series";
export type PlanKey = "refresh";

export interface Pack {
  key: PackKey;
  name: string;
  priceCents: number;
  credits: number; // delivered headshots
  styles: number; // distinct style themes included
  tagline: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
}

export const PACKS: Record<PackKey, Pack> = {
  starter: {
    key: "starter",
    name: "Starter",
    priceCents: 1900,
    credits: 40,
    styles: 1,
    tagline: "One great look, fast.",
    features: [
      "40 finished headshots",
      "1 style theme (you choose)",
      "Likeness gate on every photo",
      "High-resolution downloads",
      "Full refund if it's not you",
    ],
  },
  studio: {
    key: "studio",
    name: "Studio",
    priceCents: 3900,
    credits: 120,
    styles: 4,
    highlight: true,
    badge: "Most popular",
    tagline: "Every look you need for work.",
    features: [
      "120+ finished headshots",
      "4 style themes + multiple backgrounds",
      "Likeness gate on every photo",
      "Built for every skin tone & hair texture",
      "High-resolution downloads",
      "Full refund if it's not you — even after download",
    ],
  },
  series: {
    key: "series",
    name: "Series",
    priceCents: 5900,
    credits: 160,
    styles: 8,
    badge: "Consistent set",
    tagline: "The same you, across every scene.",
    features: [
      "160+ finished headshots",
      "8 style themes + outfits & scenes",
      "Consistent identity across the whole set",
      "Perfect for personal brands, lookbooks, teams",
      "Likeness gate + accurate representation",
      "Full refund if it's not you — even after download",
    ],
  },
};

export const REFRESH_PLAN = {
  key: "refresh" as PlanKey,
  name: "Refresh",
  priceCents: 900,
  interval: "month" as const,
  credits: 30, // fresh headshots granted each month
  tagline: "Fresh looks every month.",
  features: [
    "30 new headshots every month",
    "Seasonal & trending style themes",
    "Keep your LinkedIn & socials current",
    "Cancel anytime in one click",
  ],
};

export const PACK_LIST: Pack[] = [PACKS.starter, PACKS.studio, PACKS.series];

export function getPack(key: string): Pack | undefined {
  return (PACKS as Record<string, Pack>)[key];
}

export function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}

// Free preview: low-res, watermarked samples to drive email capture + conversion.
export const PREVIEW = {
  samples: 2,
  styleKey: "corporate",
};
