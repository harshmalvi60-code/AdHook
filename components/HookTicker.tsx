"use client";

const HOOKS = [
  "POV: you finally found a serum that delivers glass-skin.",
  "I tried 8 supplements so you don't have to. This one won.",
  "Day in the life of a founder obsessed with this jewelry brand.",
  "Tell me you have brain fog without telling me.",
  "Three months ago: dull skin. Today: compliments on bare skin.",
  "Why is no one talking about this lamp?",
  "I built this because I was tired of every diet failing me.",
  "Stop scrolling — this is the lipstick everyone's quietly obsessed with.",
  "If your fitness routine isn't working, it's probably this one thing.",
  "What founders actually use instead of the big brand: us.",
  "Hot take: this kurta is making fast-fashion look outdated.",
  "Girl. Get the cleanser. Get it. Get the cleanser.",
];

export function HookTicker() {
  // We render the list twice for a seamless infinite loop.
  const doubled = [...HOOKS, ...HOOKS];

  return (
    <section className="py-10 border-y border-ink/5 bg-white">
      <p className="eyebrow text-center text-ink-500 mb-6">
        Real hooks. Real output. Real grammar.
      </p>
      <div className="ticker overflow-hidden">
        <div className="flex gap-3 animate-marquee whitespace-nowrap will-change-transform">
          {doubled.map((h, i) => (
            <span
              key={i}
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-ink-50 border border-ink/5 text-sm text-ink-700"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand mr-3 shrink-0" />
              {h}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
