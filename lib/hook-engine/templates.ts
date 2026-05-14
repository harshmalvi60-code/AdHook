import type { HookCategoryKey } from "./types";

/**
 * Template variables you can use in any template string:
 *   {brand}     — brand name
 *   {product}   — product name (as user typed it)
 *   {niche}     — niche label, e.g. "Skincare"
 *   {audience}  — audience as user typed it
 *   {country}   — country
 *   {pain}      — a niche-specific pain point
 *   {dream}     — a niche-specific dream outcome
 *   {transform} — a transformation phrase
 *   {objection} — a common objection
 *   {emotion}   — a positive emotion
 *   {proof}     — a proof element (numbers / credibility)
 *   {occasion}  — an occasion / use moment
 *   {power}     — a niche power word
 *   {rival}     — a generic rival category
 *   {feature}   — an ingredient or feature common to the niche
 *   {noun}      — a niche product noun (e.g. "serum")
 *   {nouns}     — plural form
 *   {n}         — small random number (3–9)
 *   {N}         — large random number (1k–60k, weighted)
 *   {days}      — short time window: "7 days", "14 days", "30 days"
 */

export type CategoryMeta = {
  title: string;
  subtitle: string;
  framework?: string;
  tip?: string;
  templates: string[];
};

export const CATEGORY_LIBRARY: Record<HookCategoryKey, CategoryMeta> = {
  scroll_stopping: {
    title: "Scroll-Stopping Hooks",
    subtitle: "Pattern interrupts that make the thumb pause.",
    framework: "Pattern interrupt",
    tip:
      "Best used as the first 1–2 seconds of any Reel or Meta ad. The job is one thing: stop the scroll.",
    templates: [
      "POV: you finally found a {noun} that delivers {dream}.",
      "Stop scrolling — this is the {noun} {audience} are quietly obsessed with.",
      "I tried {n} {nouns} so you don't have to. {brand} won.",
      "If you struggle with {pain}, you'll want to see this.",
      "Why is no one talking about {brand}?",
      "The {noun} that's selling out in {country} every two weeks.",
      "I was today years old when I learned about {brand}.",
      "This {noun} broke my entire {nicheLower} routine. In a good way.",
      "Day {n} of using {brand} — and I'm never going back.",
      "What {audience} actually use instead of {rival}: {brand}.",
      "Three things I wish I knew about {nicheLower} before I tried {brand}.",
      "The {power} {noun} the {nicheLower} industry doesn't want you to find.",
      "Wait. You haven't tried {brand}?",
      "Show me a better {noun} than {brand}. I'll wait.",
      "Hot take: {brand} is making everyone else in {nicheLower} look outdated.",
      "Real review: {brand}, after {days}. No filter. No fluff.",
      "If your {nicheLower} routine isn't working, it's probably this one thing.",
      "{brand} is the {noun} I would've paid 3× for.",
    ],
  },

  emotional: {
    title: "Emotional Hooks",
    subtitle: "Hit the feeling first, the product second.",
    framework: "Emotion → Identity → Outcome",
    tip:
      "These work best on cold audiences who don't know you yet. Lead with feeling, not features.",
    templates: [
      "She used to hide because of {pain}. Now she can't stop showing up.",
      "Three months ago: {pain}. Today: {dream}.",
      "You deserve to feel {emotion} every single morning.",
      "My mum told me {pain} is just part of life. {brand} proved her wrong.",
      "The day I stopped accepting {pain} as 'normal' is the day everything changed.",
      "If you've ever cried over {pain} — this one's for you.",
      "You're not lazy. You're not broken. You just haven't tried {brand} yet.",
      "Quietly, in the last {days}, my {nicheLower} routine has saved my confidence.",
      "I'm not the same person I was before {brand}. And neither is my mirror.",
      "Imagine waking up to {dream}. That's it. That's the post.",
      "To everyone tired of {pain}: this is your sign — especially if you're {audience}.",
      "{transform}. That's not a promise. That's a Tuesday.",
      "She didn't need a new look. She needed {brand}.",
      "I bought {brand} because I was tired of feeling 'almost'.",
      "There's a version of you with {dream}. {brand} is how you meet her.",
      "{pain} isn't a personality trait. It's a problem with a solution.",
    ],
  },

  meta_ad: {
    title: "Meta Ad Concepts",
    subtitle: "Full ad ideas — hook + visual + CTA — ready to brief a creative.",
    framework: "Hook → Visual → CTA",
    tip:
      "Format these as creative briefs for your editor. Each block is one ad you can shoot this week.",
    templates: [
      "HOOK: 'If you have {pain}, watch this.' | VISUAL: split-screen — before vs after using {brand} for {days}. | CTA: 'Try {brand} risk-free.'",
      "HOOK: '{n} {nouns} I tried before finding {brand}.' | VISUAL: founder voiceover unboxing each, ending on {brand}. | CTA: 'Skip the trial-and-error.'",
      "HOOK: 'Day 1 vs Day 30 using {brand}.' | VISUAL: split-screen — before vs after, same lighting, no makeup. Time-lapse. | CTA: 'See your own Day 30.'",
      "HOOK: 'Why {audience} are switching from {rival} to {brand}.' | VISUAL: 3 quick customer reaction clips. | CTA: 'Switch today — no commitment.'",
      "HOOK: 'I bet you've never seen {nicheLower} done this way.' | VISUAL: founder shows the product close-up, then in real use. | CTA: 'See what makes {brand} different.'",
      "HOOK: 'The {feature} no one in {nicheLower} is talking about.' | VISUAL: ingredient deck, close-ups, lab shots. | CTA: 'Read the full breakdown.'",
      "HOOK: '{N} {audience} in {country} can't be wrong.' | VISUAL: testimonial montage, fast cuts, real faces. | CTA: 'Join {N}+ who switched.'",
      "HOOK: 'I almost didn't post this.' | VISUAL: founder talking head, raw, no edit, sharing the story behind {brand}. | CTA: 'Try the {noun} I made for you.'",
      "HOOK: 'You're applying your {niche} wrong. Here's the fix.' | VISUAL: a 15s tutorial using {brand}. | CTA: 'Get the routine that actually works.'",
      "HOOK: 'Tell me you have {pain} without telling me.' | VISUAL: 4 quick relatable clips, ending with {brand} as the answer. | CTA: 'Yeah, us too. Try {brand}.'",
      "HOOK: 'POV: you finally bought {brand}.' | VISUAL: first-person unboxing → first use → first compliment. | CTA: 'Be the next POV.'",
      "HOOK: 'This is the {noun} that ruined every other {niche} brand for me.' | VISUAL: side-by-side product comparison. | CTA: 'See for yourself.'",
      "HOOK: '{brand} sold out 4 times. Here's why.' | VISUAL: rapid montage — reviews, results, restock alert. | CTA: 'Grab one before it goes again.'",
    ],
  },

  tiktok_opener: {
    title: "TikTok-Style Openers",
    subtitle: "Short-form video openers built for the first 1.5 seconds.",
    framework: "Native, fast, raw",
    tip:
      "Read each line out loud — if it doesn't sound like a real person texting a friend, rewrite it.",
    templates: [
      "Wait wait wait. You haven't tried {brand}??",
      "POV: it's 3am and you just discovered {brand}.",
      "Okay so I have to tell you about this {noun}.",
      "Things that just make sense: {brand} for {audience}.",
      "Tell me you have {pain} without telling me you have {pain}.",
      "I'm gonna be so honest with you about {brand}.",
      "Girl. Get the {noun}. Get it. Get the {noun}.",
      "Day {n} of trying {brand} and I have thoughts.",
      "Nobody told me {brand} was gonna give me {dream}.",
      "Run, don't walk, to try {brand}.",
      "Things in my {nicheLower} routine that just hit different — starting with {brand}.",
      "Okay {audience}, this is your sign to try {brand}.",
      "I was a {brand} hater until I tried it for {days}.",
      "The way I gasped when {brand} actually delivered {dream}.",
      "Not me crying because {brand} finally fixed {pain}.",
      "Hot take from someone who's tried {n}+ {nouns}: {brand} is the one.",
    ],
  },

  ugc_concept: {
    title: "UGC Content Concepts",
    subtitle: "Creator/customer-style video ideas — give these to your UGC partners.",
    framework: "Native creator angle",
    tip:
      "Don't over-script. Send the concept to a creator and let them say it in their own voice.",
    templates: [
      "Get ready with me using {brand} for {occasion}.",
      "Day in the life of {audience} obsessed with {brand}.",
      "Unboxing {brand} — let's see if it's worth the hype.",
      "Trying {brand} for {days}: my honest review.",
      "Things I'd tell my younger self about {nicheLower} — including using {brand}.",
      "What's in my bag — and why {brand} is in it.",
      "Reacting to my friend's {nicheLower} routine vs mine (featuring {brand}).",
      "My {brand} order arrived. Let's see if it lives up to the reviews.",
      "Story time: how {brand} fixed my {pain}.",
      "I made a 'wear-test' of {brand} — here's everything I noticed.",
      "ASMR unboxing of {brand} (with first impressions).",
      "Rating {n} {nouns} I've tried this year. {brand} is #1.",
      "I asked {n} {audience} what they actually use. Most said {brand}.",
      "My {nicheLower} cabinet tour — explaining every single product (yes, {brand} too).",
      "Bought {brand} on impulse. Here's what {days} later looks like.",
    ],
  },

  cta: {
    title: "CTA Lines",
    subtitle: "Drop these at the end of any ad, email, or landing section.",
    framework: "Specific > generic",
    tip:
      "Always pair the CTA with a small risk-reverser (free shipping, 14-day return, etc).",
    templates: [
      "Try {brand} risk-free for {days}.",
      "Join {N}+ {audience} who switched to {brand}.",
      "Limited drop — {brand} sells out every single time.",
      "Don't take our word for it. Try it. Then tell us.",
      "Built for {audience} in {country}. Made for the way you actually live.",
      "Tap to see why {brand} has {proof}.",
      "Get yours before the next restock disappears.",
      "Order today, see your first results in {days}.",
      "We back it with a no-questions guarantee.",
      "Click to read the {n}-step routine that's changing {nicheLower}.",
      "Skip the trial-and-error. Start with {brand}.",
      "Be the next 'why didn't I find this sooner' review.",
      "If you don't love it in {days}, we'll refund every rupee.",
      "Make this the year you stop fighting {pain}.",
      "Try the {noun} {audience} swear by.",
    ],
  },

  problem_solution: {
    title: "Problem–Solution Hooks (PAS)",
    subtitle: "Problem → Agitate → Solve. The most reliable framework in direct response.",
    framework: "PAS (Problem, Agitate, Solve)",
    tip:
      "Don't soften the agitate step — it's what makes the solve feel like a relief.",
    templates: [
      "PROBLEM: {pain}. AGITATE: And every {noun} you've tried has only made it worse. SOLVE: {brand} is engineered for exactly this — and most users see a shift in {days}.",
      "PROBLEM: You keep wasting money on {nouns} that don't work. AGITATE: The cycle resets every month — buy, hope, return, repeat. SOLVE: {brand} replaces {n} products in your {nicheLower} routine with one that actually performs.",
      "PROBLEM: You're tired of {pain}. AGITATE: It's not just a beauty thing or a {nicheLower} thing — it's draining your confidence. SOLVE: {brand} was built by people who lived with the same problem. Try it for {days}.",
      "PROBLEM: Big brands ignore {audience}. AGITATE: You're not their target customer, and it shows in every product. SOLVE: {brand} was made for you, in {country}, by people who actually understand what you need.",
      "PROBLEM: {objection}. AGITATE: We've heard it from {N}+ first-time customers — and we get it. SOLVE: That's exactly why {brand} comes with a no-questions, full-refund {days} guarantee. Try it. If it's not for you, we'll handle the rest.",
      "PROBLEM: Your {nicheLower} routine has gotten too complicated. AGITATE: {n} products, {n} steps, and you're still dealing with {pain}. SOLVE: {brand} simplifies the whole thing into one {noun} you can trust.",
    ],
  },

  founder_story: {
    title: "Founder-Story Angles",
    subtitle: "Narrative hooks for personal-brand and origin-story ads.",
    framework: "Conflict → Decision → Outcome",
    tip:
      "Founder ads beat polished ads in cold traffic. Shoot these as raw, vertical, talking-head.",
    templates: [
      "I built {brand} because I was tired of {pain} — and tired of {audience} being ignored.",
      "{n} years ago, I was struggling with {pain}. Today, I run a {nicheLower} brand that helps thousands of {audience} stop feeling that way.",
      "My family didn't take me seriously when I said I was starting {brand}. Then the first {N} orders came in.",
      "I spent {days} researching why nothing in {nicheLower} worked for {audience}. {brand} is the answer I wrote myself.",
      "There's a moment when you realize the problem isn't you — it's the product. {brand} is what I made after that moment.",
      "Every founder has a 'why now'. Mine was watching my closest friend struggle with {pain} for years.",
      "I left my job to build {brand}. Two years in, and I'd do it again tomorrow.",
      "I'm not a {nicheLower} expert. I'm just someone who refused to settle for {pain}. {brand} came out of that.",
      "We could've cut corners. We didn't. {brand} costs us more to make — and the {N}+ people who repeat-order tell us why.",
      "Honest founder confession: I almost gave up on {brand} in month 4. The first email that said 'this changed everything' is why I didn't.",
      "I built {brand} for one person — my younger self, dealing with {pain}. It turns out a lot of {audience} needed the same thing.",
    ],
  },

  short_script: {
    title: "Short Ad Scripts (15–30s)",
    subtitle: "Plug-and-play scripts your editor can cut against any visual.",
    framework: "Hook → Problem → Solution → Proof → CTA",
    tip:
      "Time these out — the full script should land under 28 seconds for Meta and 22 for TikTok.",
    templates: [
      "[0–3s] If you have {pain}, stop scrolling. [3–10s] You've probably tried {n}+ {nouns} already — none of them lasted. [10–18s] {brand} is built differently. {feature}, made for {audience} in {country}. [18–25s] {N}+ already switched. {proof}. [25–30s] Try it for {days} — we'll refund you if it doesn't work.",
      "[0–4s] I used to have {pain}. Then I found {brand}. [4–12s] Here's what changed: {transform}. [12–22s] No magic. Just {feature} + a routine that respects how {audience} actually live. [22–30s] Try {brand} today. {days} risk-free.",
      "[0–3s] POV: you just discovered {brand}. [3–10s] {transform} — and you wonder why you didn't try it sooner. [10–20s] Made in {country}, made for {audience}, {proof}. [20–30s] Click below. Be the next person to leave a 5-star review.",
      "[0–4s] Most {nicheLower} brands lie to you. [4–14s] They sell you {n} products you don't need and one that almost works. [14–22s] {brand} is the opposite. One {noun}. {feature}. Built around {audience}. [22–30s] Try it. We dare you to keep using anything else.",
      "[0–3s] Watch this if you've ever felt {pain}. [3–12s] {brand} was made for that exact feeling. Not for everyone — for {audience}, specifically. [12–22s] {proof}. [22–30s] Start with one {noun}. See if you feel the difference in {days}.",
      "[0–3s] This is the most-asked-about {noun} in my dms. [3–10s] It's {brand}, and yes, the hype is real. [10–20s] Here's why: {feature}, not the corner-cutting most {nicheLower} brands settle for, made for {audience}. [20–30s] Limited stock. Link in bio.",
    ],
  },
};
