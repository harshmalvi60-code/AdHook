// Type definitions for the Hook Generation Engine

export type NicheKey =
  | "skincare"
  | "fashion"
  | "fitness"
  | "jewelry"
  | "gadgets"
  | "beauty"
  | "wellness"
  | "home_decor";

export type HookCategoryKey =
  | "scroll_stopping"
  | "emotional"
  | "meta_ad"
  | "tiktok_opener"
  | "ugc_concept"
  | "cta"
  | "problem_solution"
  | "founder_story"
  | "short_script";

export type GeneratorInput = {
  brand: string;
  product: string;
  niche: NicheKey;
  audience: string;
  country: string;
};

export type Hook = {
  id: string;
  text: string;
  framework?: string;
  tip?: string;
};

export type CategoryResult = {
  key: HookCategoryKey;
  title: string;
  subtitle: string;
  hooks: Hook[];
};

export type GenerationResult = {
  generatedAt: string;
  input: GeneratorInput;
  preview: Hook[];
  categories: CategoryResult[];
};

export type NicheData = {
  label: string;
  emoji: string;
  product_nouns: string[];
  product_nouns_plural: string[];
  pain_points: string[];
  dream_outcomes: string[];
  transformations: string[];
  objections: string[];
  emotions_positive: string[];
  proof_elements: string[];
  occasions: string[];
  power_words: string[];
  rivals: string[];
  ingredients_or_features: string[];
};
