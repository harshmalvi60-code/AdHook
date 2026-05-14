import { generateFull, generatePreview } from "../lib/hook-engine";

const input = {
  brand: "GlowKart",
  product: "Vitamin C Brightening Serum",
  niche: "skincare" as const,
  audience: "women in their late 20s and 30s",
  country: "India",
};

console.log("\n═══════════ PREVIEW (3 teaser hooks) ═══════════");
generatePreview(input).forEach((h, i) => {
  console.log(`\n[${i + 1}] ${h.text}`);
});

console.log("\n═══════════ FULL GENERATION ═══════════");
const full = generateFull(input);
full.categories.forEach((cat) => {
  console.log(`\n──── ${cat.title} ────`);
  cat.hooks.slice(0, 3).forEach((h, i) => {
    console.log(`  ${i + 1}. ${h.text}`);
  });
});

// Try a totally different vertical too
console.log("\n\n═══════════ SECOND TEST (fitness) ═══════════");
const fit = generateFull({
  brand: "IronWake",
  product: "5-Day Functional Strength Program",
  niche: "fitness",
  audience: "founders and busy professionals",
  country: "Singapore",
});
fit.categories.slice(0, 3).forEach((cat) => {
  console.log(`\n──── ${cat.title} ────`);
  cat.hooks.slice(0, 3).forEach((h, i) => {
    console.log(`  ${i + 1}. ${h.text}`);
  });
});
