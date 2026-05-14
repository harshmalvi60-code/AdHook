"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "../ui/Button";
import { Input, Select } from "../ui/Field";
import { NICHE_LIBRARY } from "@/lib/hook-engine/niches";
import type { GeneratorInput } from "@/lib/hook-engine/types";

const NICHE_OPTIONS = (Object.keys(NICHE_LIBRARY) as (keyof typeof NICHE_LIBRARY)[]).map(
  (k) => ({
    value: k,
    label: `${NICHE_LIBRARY[k].emoji}  ${NICHE_LIBRARY[k].label}`,
  })
);

const COUNTRY_HINTS = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Australia",
  "Canada",
  "Singapore",
];

type Props = {
  initial: GeneratorInput;
  onSubmit: (input: GeneratorInput) => Promise<void> | void;
  loading: boolean;
};

export function InputForm({ initial, onSubmit, loading }: Props) {
  const [form, setForm] = useState<GeneratorInput>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof GeneratorInput, string>>>({});

  function update<K extends keyof GeneratorInput>(key: K, value: GeneratorInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.brand.trim()) next.brand = "Required";
    if (!form.product.trim()) next.product = "Required";
    if (!form.audience.trim() || form.audience.trim().length < 2)
      next.audience = "Tell us who you sell to";
    if (!form.country.trim()) next.country = "Required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(form);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-center mb-10">
        <p className="eyebrow text-brand mb-3">Step 1 of 3</p>
        <h1 className="display text-3xl sm:text-4xl text-ink">
          Tell us about your brand.
        </h1>
        <p className="mt-3 text-ink-600 max-w-md mx-auto">
          The more specific you are, the sharper the hooks. Takes about 20 seconds.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 max-w-xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-5">
          <Input
            label="Brand name"
            name="brand"
            placeholder="e.g. GlowKart"
            value={form.brand}
            onChange={(e) => update("brand", e.target.value)}
            error={errors.brand}
            required
            autoFocus
          />
          <Input
            label="Product"
            name="product"
            placeholder="e.g. Vitamin C Brightening Serum"
            value={form.product}
            onChange={(e) => update("product", e.target.value)}
            error={errors.product}
            required
          />
        </div>

        <Select
          label="Niche"
          name="niche"
          required
          options={NICHE_OPTIONS}
          value={form.niche}
          onChange={(e) => update("niche", e.target.value as GeneratorInput["niche"])}
        />

        <Input
          label="Target audience"
          name="audience"
          placeholder="e.g. women in their late 20s with sensitive skin"
          value={form.audience}
          onChange={(e) => update("audience", e.target.value)}
          error={errors.audience}
          hint="Describe them like you'd describe them to a creative team."
          required
        />

        <div>
          <Input
            label="Country"
            name="country"
            placeholder="e.g. India"
            list="country-hints"
            value={form.country}
            onChange={(e) => update("country", e.target.value)}
            error={errors.country}
            required
          />
          <datalist id="country-hints">
            {COUNTRY_HINTS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>

        <div className="pt-3">
          <Button type="submit" size="lg" fullWidth disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Generating preview…
              </>
            ) : (
              <>
                Generate preview <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
          <p className="mt-3 text-center text-xs text-ink-500">
            Free. We'll show you 3 hooks before asking for anything.
          </p>
        </div>
      </form>
    </motion.div>
  );
}
