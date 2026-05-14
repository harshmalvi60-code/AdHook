"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

const PILLARS = [
  {
    title: "Pattern-built, not AI-guessed",
    body:
      "Every hook is built on a real D2C ad framework — PAS, founder-narrative, pattern-interrupt — so the output is structurally sound, not just stylistically catchy.",
  },
  {
    title: "Tailored to your niche, not just your prompt",
    body:
      "Each vertical has its own library of pains, dreams, transformations and proof points. The fitness ad and the skincare ad share zero vocabulary by design.",
  },
  {
    title: "Built by people who run D2C ads",
    body:
      "Yuvaan Technologies has shipped creative for 100+ ecommerce, hospitality and SaaS brands. Hook Forge is the cheat-sheet we kept rebuilding in Google Docs.",
  },
];

export function WhyAndCTA() {
  return (
    <section className="py-24 sm:py-32 bg-ink text-white relative overflow-hidden">
      {/* Soft brand glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-dot-grid opacity-[0.04] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand mb-3">Why Hook Forge</p>
            <h2 className="display text-4xl sm:text-5xl text-white">
              Not another GPT wrapper. <span className="text-white/50">A real tool.</span>
            </h2>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              We didn't build Hook Forge to look like AI. We built it to behave like a
              creative director who's already shipped a thousand D2C ads.
            </p>

            <Link href="/generator" className="inline-block mt-8">
              <Button size="lg">
                Try it now — it's free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-2">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-t border-white/10 py-7 first:border-t-0 first:pt-0"
              >
                <div className="flex items-baseline gap-5">
                  <span className="display text-3xl text-brand">0{i + 1}</span>
                  <div>
                    <h3 className="font-display font-semibold text-white text-xl tracking-tight">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-white/65 leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
