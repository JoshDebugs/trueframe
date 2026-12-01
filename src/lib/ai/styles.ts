/**
 * Style themes. Each is a prompt template into which the per-user model's
 * trigger word is interpolated. Negative prompts and the "representation"
 * guidance push the generator toward accurate skin tone / hair texture, which
 * is the core differentiator vs incumbents.
 */

export interface Style {
  key: string;
  name: string;
  description: string;
  prompt: string; // {subject} is replaced with the model trigger word
  // Backgrounds rotated within a style for variety.
  backgrounds: string[];
}

// Shared guidance appended to every prompt — this is where "built for every
// face" is enforced at the generation layer.
export const REPRESENTATION_GUIDANCE =
  "preserve the subject's exact skin tone, undertone, hair texture and hairstyle, " +
  "facial features and ethnicity faithfully; natural, accurate complexion; " +
  "no skin lightening, no feature alteration, no over-smoothing";

export const QUALITY_GUIDANCE =
  "professional studio headshot, sharp focus on eyes, flattering soft key light, " +
  "shallow depth of field, 85mm lens look, natural skin texture, photorealistic, high detail";

export const NEGATIVE_PROMPT =
  "deformed, distorted face, asymmetric eyes, extra fingers, plastic skin, waxy, " +
  "over-smoothed, airbrushed, cartoon, illustration, watermark, text, logo, " +
  "different person, wrong skin tone, lightened skin, altered ethnicity, blurry, low-res";

export const STYLES: Record<string, Style> = {
  corporate: {
    key: "corporate",
    name: "Corporate",
    description: "Crisp, confident, LinkedIn-ready.",
    prompt:
      "{subject}, wearing a tailored business suit, confident friendly expression, " +
      QUALITY_GUIDANCE,
    backgrounds: [
      "clean neutral gray studio backdrop",
      "soft-blurred modern office",
      "muted blue gradient backdrop",
    ],
  },
  business_casual: {
    key: "business_casual",
    name: "Business Casual",
    description: "Approachable and modern.",
    prompt:
      "{subject}, wearing a smart casual blazer over a simple top, warm approachable smile, " +
      QUALITY_GUIDANCE,
    backgrounds: [
      "bright blurred cafe interior",
      "soft beige studio backdrop",
      "out-of-focus greenery",
    ],
  },
  creative: {
    key: "creative",
    name: "Creative",
    description: "Editorial, for personal brands.",
    prompt:
      "{subject}, stylish modern outfit, editorial portrait, dramatic but flattering lighting, " +
      QUALITY_GUIDANCE,
    backgrounds: [
      "textured concrete wall",
      "deep colored seamless backdrop",
      "moody dark studio with rim light",
    ],
  },
  outdoor: {
    key: "outdoor",
    name: "Outdoor",
    description: "Natural light, lifestyle feel.",
    prompt:
      "{subject}, relaxed natural pose, golden-hour natural light, lifestyle headshot, " +
      QUALITY_GUIDANCE,
    backgrounds: [
      "soft-blurred park at golden hour",
      "blurred city street bokeh",
      "warm natural outdoor light",
    ],
  },
  healthcare: {
    key: "healthcare",
    name: "Healthcare",
    description: "Trustworthy, for medical & care pros.",
    prompt:
      "{subject}, wearing professional medical attire or white coat, warm trustworthy expression, " +
      QUALITY_GUIDANCE,
    backgrounds: ["clean clinical backdrop", "soft-blurred modern clinic", "neutral white backdrop"],
  },
  realestate: {
    key: "realestate",
    name: "Real Estate",
    description: "Polished and personable.",
    prompt:
      "{subject}, polished professional attire, big approachable smile, agent branding headshot, " +
      QUALITY_GUIDANCE,
    backgrounds: ["bright neutral studio", "soft-blurred upscale home interior", "clean white backdrop"],
  },
  tech: {
    key: "tech",
    name: "Tech / Startup",
    description: "Relaxed, founder energy.",
    prompt:
      "{subject}, modern minimal outfit (tee or casual button-down), relaxed confident expression, " +
      QUALITY_GUIDANCE,
    backgrounds: ["minimal light studio", "soft-blurred modern workspace", "neutral gradient backdrop"],
  },
  formal: {
    key: "formal",
    name: "Formal / Black-tie",
    description: "Elegant, for special profiles.",
    prompt:
      "{subject}, elegant formal attire, poised expression, refined portrait lighting, " +
      QUALITY_GUIDANCE,
    backgrounds: ["dark elegant backdrop", "soft spotlight on neutral wall", "deep navy seamless backdrop"],
  },
};

export const STYLE_LIST: Style[] = Object.values(STYLES);

export function getStyle(key: string): Style {
  return STYLES[key] ?? STYLES.corporate;
}

/** Build a concrete prompt for a style, rotating backgrounds by index. */
export function buildPrompt(styleKey: string, triggerWord: string, index = 0): string {
  const style = getStyle(styleKey);
  const bg = style.backgrounds[index % style.backgrounds.length];
  return (
    style.prompt.replace("{subject}", triggerWord) +
    `, ${bg}, ${REPRESENTATION_GUIDANCE}`
  );
}

/** Pick N style keys appropriate for a pack that includes `count` styles. */
export function stylesForPack(count: number): string[] {
  return STYLE_LIST.slice(0, Math.max(1, count)).map((s) => s.key);
}
