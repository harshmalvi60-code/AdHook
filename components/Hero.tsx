"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

// Sample hooks shown in the hero demo card — pulled from real engine output
// so visitors see exactly what they'll get.
const DEMO_HOOKS = [
  {
    cat: "Scroll-stopping",
    text: "I was today years old when I learned about your brand.",
  },
  {
    cat: "Emotional",
    text: "She didn't need a new look. She needed this.",
  },
  {
    cat: "Problem–Solution",
    text:
      "PROBLEM: stubborn acne. AGITATE: every serum has only made it worse. SOLVE: built for exactly this.",
  },
];

export function Hero() {
  return (
    <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32 overflow-hidden">
      {/* Background grain */}
      <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial-fade pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: headline + CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand/15 text-brand-700 text-xs font-medium mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="eyebrow text-brand">Free for D2C founders</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[44px] sm:text-[58px] lg:text-[68px] xl:text-[76px] text-ink"
            >
              50+ ad hooks{" "}
              <span className="relative inline-block">
                <span className="relative z-10">for your brand.</span>
                <span className="absolute inset-x-0 bottom-1 sm:bottom-2 h-3 sm:h-4 bg-brand/25 -z-0 -skew-x-3" />
              </span>{" "}
              In <span className="text-brand">60 seconds</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-6 text-lg sm:text-xl text-ink-600 max-w-2xl leading-relaxed"
            >
              Scroll-stopping hooks, Meta ad concepts, UGC scripts and CTAs — tailored to
              your niche, your audience, and how you actually sell. No fluff. No
              hallucinations. Just patterns that move product.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-col sm:flex-row gap-3 sm:items-center"
            >
              <Link href="/generator">
                <Button size="lg">
                  Generate my hooks
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a
                href="#how"
                className="inline-flex items-center justify-center h-14 px-6 text-ink-700 hover:text-ink font-medium text-[15px] transition-colors"
              >
                See how it works →
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex items-center gap-5 text-sm text-ink-500"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span>Free, no credit card</span>
              </div>
              <div className="hidden sm:block w-1 h-1 rounded-full bg-ink-300" />
              <div className="hidden sm:flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span>Built by Yuvaan Technologies</span>
              </div>
            </motion.div>
          </div>

          {/* Right: live demo card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute -inset-3 bg-gradient-to-br from-brand/15 via-brand/5 to-transparent rounded-[28px] blur-2xl" />
            <div className="relative card p-6 sm:p-7 rotate-[-1.5deg] shadow-soft-lg">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="eyebrow text-ink-500">Live preview</p>
                  <p className="font-display font-semibold text-ink mt-0.5">
                    GlowKart · Skincare
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-ink text-white text-[10px] font-medium tracking-wider uppercase">
                  Generated
                </div>
              </div>

              <div className="space-y-3.5">
                {DEMO_HOOKS.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 + i * 0.12, duration: 0.5 }}
                    className="p-4 rounded-xl bg-ink-50 border border-ink/5"
                  >
                    <p className="text-[10px] eyebrow text-brand mb-1.5">{h.cat}</p>
                    <p className="text-sm text-ink-800 leading-snug">{h.text}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-ink/5 flex items-center justify-between text-xs text-ink-500">
                <span>+ 50 more across 9 categories</span>
                <span className="font-display font-semibold text-ink-700">→</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
