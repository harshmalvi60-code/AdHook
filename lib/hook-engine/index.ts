import { NICHE_LIBRARY } from "./niches";
import { CATEGORY_LIBRARY } from "./templates";
import type {
  CategoryResult,
  GenerationResult,
  GeneratorInput,
  Hook,
  HookCategoryKey,
} from "./types";

// ─── Utilities ────────────────────────────────────────────────────

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickN<T>(arr: readonly T[], n: number): T[] {
  if (arr.length <= n) return shuffle(arr);
  return shuffle(arr).slice(0, n);
}

function randomSmallNumber(): number {
  // 3 - 9
  return 3 + Math.floor(Math.random() * 7);
}

function randomLargeNumber(): string {
  // realistic-looking social-proof numbers
  const candidates = [
    "1,200",
    "3,500",
    "5,000",
    "8,000",
    "10K",
    "12K",
    "18K",
    "22K",
    "30K",
    "45K",
    "60K",
  ];
  return pick(candidates);
}

function randomDays(): string {
  return pick(["7 days", "10 days", "14 days", "21 days", "30 days"]);
}

// Lowercase the first letter of a string — handy when slotting
// user-typed inputs into the middle of a sentence.
function softLower(s: string): string {
  if (!s) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

// Sentence-case helper — capitalize after periods, question marks,
// exclamation marks, colons, pipes (meta-ad templates), and ] (script
// timestamps like "[0–3s]").
function fixSentenceCase(s: string): string {
  return s.replace(/(^|[.!?:]\s+|\|\s+|\]\s+)([a-z])/g, (_m, p1, p2) => p1 + p2.toUpperCase());
}

function cleanWhitespace(s: string): string {
  return s.replace(/\s+/g, " ").replace(/\s+([.,!?])/g, "$1").trim();
}

// ─── Slot Filling ─────────────────────────────────────────────────

function buildSlotBag(input: GeneratorInput) {
  const niche = NICHE_LIBRARY[input.niche];

  return {
    brand: input.brand.trim(),
    product: input.product.trim(),
    niche: niche.label,
    nicheLower: niche.label.toLowerCase(),
    audience: softLower(input.audience.trim()),
    audienceCap: input.audience.trim(),
    country: input.country.trim(),
    pain: () => pick(niche.pain_points),
    dream: () => pick(niche.dream_outcomes),
    transform: () => pick(niche.transformations),
    objection: () => pick(niche.objections),
    emotion: () => pick(niche.emotions_positive),
    proof: () => pick(niche.proof_elements),
    occasion: () => pick(niche.occasions),
    power: () => pick(niche.power_words),
    rival: () => pick(niche.rivals),
    feature: () => pick(niche.ingredients_or_features),
    noun: () => pick(niche.product_nouns),
    nouns: () => pick(niche.product_nouns_plural),
    n: () => randomSmallNumber().toString(),
    N: () => randomLargeNumber(),
    days: () => randomDays(),
  };
}

function fillTemplate(template: string, bag: ReturnType<typeof buildSlotBag>): string {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    switch (key) {
      case "brand":
        return bag.brand;
      case "product":
        return bag.product;
      case "niche":
        return bag.niche;
      case "nicheLower":
        return bag.nicheLower;
      case "audience":
        return bag.audience;
      case "audienceCap":
        return bag.audienceCap;
      case "country":
        return bag.country;
      case "pain":
        return bag.pain();
      case "dream":
        return bag.dream();
      case "transform":
        return bag.transform();
      case "objection":
        return bag.objection();
      case "emotion":
        return bag.emotion();
      case "proof":
        return bag.proof();
      case "occasion":
        return bag.occasion();
      case "power":
        return bag.power();
      case "rival":
        return bag.rival();
      case "feature":
        return bag.feature();
      case "noun":
        return bag.noun();
      case "nouns":
        return bag.nouns();
      case "n":
        return bag.n();
      case "N":
        return bag.N();
      case "days":
        return bag.days();
      default:
        return `{${key}}`;
    }
  });
}

// ─── Public API ───────────────────────────────────────────────────

const CATEGORY_ORDER: HookCategoryKey[] = [
  "scroll_stopping",
  "emotional",
  "problem_solution",
  "tiktok_opener",
  "meta_ad",
  "ugc_concept",
  "founder_story",
  "short_script",
  "cta",
];

const PER_CATEGORY = 6;

let counter = 0;
function nextId(): string {
  counter = (counter + 1) % 100000;
  return `${Date.now().toString(36)}-${counter.toString(36)}`;
}

function generateForCategory(
  key: HookCategoryKey,
  input: GeneratorInput,
  count: number
): CategoryResult {
  const meta = CATEGORY_LIBRARY[key];
  const bag = buildSlotBag(input);
  const templates = pickN(meta.templates, count);

  const hooks: Hook[] = templates.map((tpl) => {
    const raw = fillTemplate(tpl, bag);
    const text = fixSentenceCase(cleanWhitespace(raw));
    return {
      id: nextId(),
      text,
      framework: meta.framework,
    };
  });

  return {
    key,
    title: meta.title,
    subtitle: meta.subtitle,
    hooks,
  };
}

/**
 * Generate a small preview (3 mixed-category hooks) for the teaser
 * step — shown before the lead-capture gate.
 */
export function generatePreview(input: GeneratorInput): Hook[] {
  // Pick one hook each from 3 high-impact categories.
  const previewCategories: HookCategoryKey[] = [
    "scroll_stopping",
    "emotional",
    "tiktok_opener",
  ];

  const previews: Hook[] = previewCategories.map((key) => {
    const result = generateForCategory(key, input, 1);
    return result.hooks[0];
  });

  return previews;
}

/**
 * Generate the full result set — every category, populated.
 * This is what the user sees after handing over their details.
 */
export function generateFull(input: GeneratorInput): GenerationResult {
  const categories: CategoryResult[] = CATEGORY_ORDER.map((key) =>
    generateForCategory(key, input, PER_CATEGORY)
  );

  return {
    generatedAt: new Date().toISOString(),
    input,
    preview: generatePreview(input),
    categories,
  };
}
