"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Lock, ArrowLeft } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Field";

export type LeadFormData = {
  name: string;
  email: string;
  whatsapp: string;
  website: string;
};

type Props = {
  onSubmit: (data: LeadFormData) => Promise<void>;
  onBack: () => void;
  loading: boolean;
};

export function LeadStep({ onSubmit, onBack, loading }: Props) {
  const [form, setForm] = useState<LeadFormData>({
    name: "",
    email: "",
    whatsapp: "",
    website: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});

  function update<K extends keyof LeadFormData>(key: K, value: LeadFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email";
    if (form.whatsapp.trim().length < 7) next.whatsapp = "Enter a valid number";
    if (form.website.trim().length < 3) next.website = "Required";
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
      <div className="text-center mb-9">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand/15 text-brand-700 text-xs font-medium mb-4">
          <Lock className="w-3 h-3" />
          <span className="eyebrow text-brand">Almost there</span>
        </div>
        <h1 className="display text-3xl sm:text-4xl text-ink">
          Where should we send your hooks?
        </h1>
        <p className="mt-3 text-ink-600 max-w-md mx-auto">
          One quick form. Your full pack of 54 hooks unlocks on the next screen.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-5">
        <Input
          label="Your name"
          name="name"
          placeholder="Harsh Mehta"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          error={errors.name}
          required
          autoFocus
        />

        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@brand.com"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          error={errors.email}
          required
        />

        <Input
          label="WhatsApp number"
          name="whatsapp"
          type="tel"
          placeholder="+91 98765 43210"
          value={form.whatsapp}
          onChange={(e) => update("whatsapp", e.target.value)}
          error={errors.whatsapp}
          hint="Include country code so we can reach you."
          required
        />

        <Input
          label="Brand website"
          name="website"
          placeholder="yourbrand.com"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
          error={errors.website}
          required
        />

        <div className="pt-2">
          <Button type="submit" size="lg" fullWidth disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Unlocking…
              </>
            ) : (
              <>Unlock my 54 hooks →</>
            )}
          </Button>
          <p className="mt-3 text-center text-xs text-ink-500">
            We never spam. Your data lives only with Yuvaan Technologies.
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="mx-auto flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to preview
        </button>
      </form>
    </motion.div>
  );
}
