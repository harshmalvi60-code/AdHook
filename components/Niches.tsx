"use client";

import { motion } from "framer-motion";

const NICHES = [
  { emoji: "🧴", label: "Skincare", line: "Glow, clear, calm — built around your serum or routine." },
  { emoji: "👗", label: "Fashion", line: "From everyday essentials to premium drops." },
  { emoji: "💪", label: "Fitness", line: "Programs, supplements, gear, recovery." },
  { emoji: "💍", label: "Jewelry", line: "Daily wear, heirloom pieces, festive drops." },
  { emoji: "🎧", label: "Gadgets", line: "Consumer electronics that compete with the big brands." },
  { emoji: "💄", label: "Beauty", line: "Lips, eyes, base, kits — built for shade-confidence." },
  { emoji: "🌿", label: "Wellness", line: "Supplements, tonics, rituals, Ayurveda." },
  { emoji: "🪴", label: "Home decor", line: "Crafted homeware that grows with the home." },
];

export function Niches() {
  return (
    <section id="niches" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow text-brand mb-3">Built for D2C</p>
          <h2 className="display text-4xl sm:text-5xl text-ink">
            Eight verticals.{" "}
            <span className="text-ink-500">Tailored language for each one.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-600 leading-relaxed">
            Every niche has its own library of pain points, dream outcomes, transformations
            and proof patterns. So your fitness ad sounds like a fitness ad — not a generic
            template with the niche swapped in.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {NICHES.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="group relative bg-white border border-ink/5 rounded-2xl p-5 hover:border-brand/40 transition-colors"
            >
              <div className="text-3xl mb-3" aria-hidden>
                {n.emoji}
              </div>
              <p className="font-display font-semibold text-ink">{n.label}</p>
              <p className="mt-1 text-xs text-ink-500 leading-relaxed">{n.line}</p>
              <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-ink/10 group-hover:bg-brand transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
