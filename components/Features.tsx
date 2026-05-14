"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Heart,
  Megaphone,
  Smartphone,
  Camera,
  Target,
  Wrench,
  MessageCircle,
  FileText,
} from "lucide-react";

const CATEGORIES = [
  {
    icon: Zap,
    title: "Scroll-stopping hooks",
    blurb: "Pattern interrupts that make the thumb stop. The first 1.5 seconds, done.",
  },
  {
    icon: Heart,
    title: "Emotional hooks",
    blurb: "Identity-first lines for cold traffic. Lead with feeling, not features.",
  },
  {
    icon: Wrench,
    title: "Problem–Solution (PAS)",
    blurb: "Problem. Agitate. Solve. The most reliable framework in direct response.",
  },
  {
    icon: Smartphone,
    title: "TikTok-style openers",
    blurb: "Native, raw, vertical. The kind of line a real person would actually say.",
  },
  {
    icon: Megaphone,
    title: "Meta ad concepts",
    blurb: "Full briefs — hook + visual + CTA. Hand them straight to your editor.",
  },
  {
    icon: Camera,
    title: "UGC content concepts",
    blurb: "Creator-style video ideas. Brief them once, ship them all month.",
  },
  {
    icon: MessageCircle,
    title: "Founder-story angles",
    blurb: "Narrative hooks built for raw, talking-head, personal-brand ads.",
  },
  {
    icon: FileText,
    title: "Short ad scripts",
    blurb: "Plug-and-play 15–30s scripts your editor can cut against any visual.",
  },
  {
    icon: Target,
    title: "CTA lines",
    blurb: "End frames and email closers that convert. Specific beats generic.",
  },
];

export function Features() {
  return (
    <section id="why" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow text-brand mb-3">What you get</p>
          <h2 className="display text-4xl sm:text-5xl text-ink">
            Nine categories. <span className="text-ink-500">One run.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-600 leading-relaxed">
            Most "AI hook generators" give you a wall of repetitive one-liners. Hook
            Forge gives you a full creative brief — split across the formats your team
            actually ships.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group card p-6 sm:p-7"
              >
                <div className="w-11 h-11 rounded-xl bg-ink-50 group-hover:bg-brand-50 flex items-center justify-center transition-colors duration-300">
                  <Icon className="w-5 h-5 text-ink-700 group-hover:text-brand transition-colors duration-300" />
                </div>
                <h3 className="mt-5 font-display font-semibold text-ink text-lg tracking-tight">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{cat.blurb}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
