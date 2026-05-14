"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Tell us about your brand",
    body:
      "Brand name, product, niche, audience, country. The fields take 20 seconds. We use them to shape every hook to your voice.",
  },
  {
    n: "02",
    title: "See the preview",
    body:
      "We generate 3 hooks instantly — across scroll-stopping, emotional, and TikTok-style. Get a feel for the quality before you commit a single click further.",
  },
  {
    n: "03",
    title: "Unlock the full pack",
    body:
      "Drop a name, email, WhatsApp and your website. You get 50+ tailored hooks across all 9 categories. Copy, paste, ship.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 sm:py-32 bg-ink-50/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand mb-3">How it works</p>
            <h2 className="display text-4xl sm:text-5xl text-ink">
              Three fields. One preview. Fifty hooks.
            </h2>
          </div>
          <p className="text-ink-600 max-w-md text-[15px]">
            From "I need ad copy" to "I have a creative brief in front of me" in under a
            minute.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative bg-white border border-ink/5 rounded-2xl p-7 sm:p-8 overflow-hidden"
            >
              <span className="absolute -top-2 -right-3 display text-[120px] text-brand/8 leading-none select-none pointer-events-none">
                {step.n}
              </span>
              <p className="eyebrow text-brand relative">Step {step.n}</p>
              <h3 className="mt-3 font-display font-semibold text-ink text-xl relative">
                {step.title}
              </h3>
              <p className="mt-3 text-ink-600 text-[15px] leading-relaxed relative">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
