"use client";

import { motion } from "framer-motion";
import { Lock, Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "../ui/Button";
import type { Hook } from "@/lib/hook-engine/types";

type Props = {
  hooks: Hook[];
  brand: string;
  onContinue: () => void;
  onBack: () => void;
};

export function PreviewStep({ hooks, brand, onContinue, onBack }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-center mb-10">
        <p className="eyebrow text-brand mb-3">A taste</p>
        <h1 className="display text-3xl sm:text-4xl text-ink">
          Here are 3 hooks for{" "}
          <span className="text-brand">{brand}</span>.
        </h1>
        <p className="mt-3 text-ink-600 max-w-md mx-auto">
          The full pack has <strong className="text-ink">54 hooks</strong> across 9
          categories. One click away.
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-3.5">
        {hooks.map((h, i) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.12, duration: 0.5 }}
            className="card p-5 sm:p-6"
          >
            <div className="flex items-start gap-4">
              <span className="display text-2xl text-brand/80 leading-none mt-1">
                0{i + 1}
              </span>
              <p className="text-lg text-ink leading-snug font-medium">{h.text}</p>
            </div>
          </motion.div>
        ))}

        {/* Locked previews — visual proof there's more */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`locked-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
            className="relative p-5 sm:p-6 rounded-[18px] border border-ink/5 bg-ink-50/40 overflow-hidden"
          >
            <div className="flex items-center gap-3 blur-sm select-none pointer-events-none">
              <span className="display text-2xl text-ink-300">0{i + 4}</span>
              <p className="text-lg text-ink-400">
                {"████████ ".repeat(4 + i)}██████████
              </p>
            </div>
            <div className="absolute inset-0 flex items-center justify-end pr-6">
              <Lock className="w-4 h-4 text-ink-400" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 max-w-md mx-auto">
        <Button size="lg" fullWidth onClick={onContinue}>
          <Sparkles className="w-4 h-4" />
          Unlock all 54 hooks
        </Button>
        <p className="mt-3 text-center text-xs text-ink-500">
          We'll ask for your name, email, WhatsApp and website. That's it.
        </p>

        <button
          onClick={onBack}
          className="mt-6 mx-auto flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Change brand details
        </button>
      </div>
    </motion.div>
  );
}
