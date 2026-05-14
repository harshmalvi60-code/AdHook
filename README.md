# Hook Forge

**Free ad-hook generator for D2C founders — built as a lead-gen tool for Yuvaan Technologies.**

Visitors type their brand, product, niche, audience and country. We show them 3 teaser hooks. They drop name / email / WhatsApp / website to unlock the full pack of **54 hooks across 9 categories** — scroll-stoppers, emotional, PAS, TikTok openers, Meta concepts, UGC ideas, founder-story angles, short scripts, and CTAs.

Their contact lands in an admin dashboard you control. You get qualified D2C leads. They get a tool that's actually useful.

---

## What's inside

```
hook-forge/
├── app/
│   ├── page.tsx                      ← landing page
│   ├── layout.tsx                    ← fonts (Montserrat + Poppins) + metadata
│   ├── globals.css                   ← brand tokens
│   ├── generator/page.tsx            ← 4-step generator flow
│   ├── admin/
│   │   ├── page.tsx                  ← login
│   │   ├── LoginForm.tsx
│   │   └── dashboard/
│   │       ├── page.tsx              ← leads dashboard
│   │       └── LeadsTable.tsx
│   └── api/
│       ├── generate-preview/         ← 3 teaser hooks (no gate)
│       ├── generate-full/            ← 54 hooks + saves lead
│       ├── regenerate/               ← re-roll without new lead
│       └── admin/
│           ├── login/  logout/  leads/
├── components/
│   ├── Navbar.tsx  Footer.tsx
│   ├── Hero.tsx  HookTicker.tsx  Features.tsx
│   ├── HowItWorks.tsx  Niches.tsx  WhyAndCTA.tsx
│   ├── generator/                    ← Stepper, InputForm, PreviewStep, LeadStep, ResultsStep
│   └── ui/                           ← Button, Field, Wordmark
├── lib/
│   ├── hook-engine/                  ← the IP — see below
│   │   ├── index.ts                  ← slot-filler, randomizer, grammar cleanup
│   │   ├── templates.ts              ← ~140 hook patterns across 9 categories
│   │   ├── niches.ts                 ← 8 niche libraries (pains, dreams, proof, etc.)
│   │   └── types.ts
│   ├── storage.ts                    ← Supabase + JSON fallback
│   ├── auth.ts                       ← admin auth (signed cookie)
│   └── validation.ts                 ← Zod schemas
├── scripts/test-engine.ts            ← run with `npx tsx scripts/test-engine.ts`
├── data/                             ← dev-only lead storage (gitignored)
├── .env.example
├── tailwind.config.ts                ← brand colors locked in
└── package.json
```

---

## The hook engine

Hooks are generated **without LLM API calls.** It's a framework-based engine:

1. **9 categories** of hook templates, each with 12–18 patterns built on real D2C ad frameworks (PAS, founder-narrative, pattern-interrupt, etc.).
2. **8 niche libraries** — skincare, fashion, fitness, jewelry, gadgets, beauty, wellness, home decor. Each has its own pains, dream outcomes, transformations, objections, proof phrases, occasions, power words, rivals, and ingredients/features.
3. **Slot filler** — templates use `{brand}`, `{product}`, `{audience}`, `{country}`, `{pain}`, `{dream}`, etc. The engine picks niche-appropriate values at random.
4. **Grammar cleanup** — capitalizes after periods, colons, pipes, and timestamps; collapses whitespace; preserves brand-name capitalization.

The whole engine runs in ~50ms server-side. Costs nothing. Per-user.

**To see it in action without spinning up the app:**

```bash
npm install
npx tsx scripts/test-engine.ts
```

You'll see preview + full output for two test brands (skincare and fitness).

---

## Local setup

Requirements: Node 18+ (Node 20 recommended).

```bash
git clone <this-repo>
cd hook-forge
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

```bash
# These two can stay blank for local dev — leads will write to data/leads.json
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# These two are required even locally
ADMIN_PASSWORD=pick-a-strong-one
ADMIN_SESSION_SECRET=any-long-random-string-at-least-16-chars
```

Then:

```bash
npm run dev
# → http://localhost:3000
# admin → http://localhost:3000/admin
```

---

## Production setup — Supabase + Vercel

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com), create a free project. Then in the SQL editor, run:

```sql
create table public.leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  whatsapp text not null,
  website text not null,
  brand text not null,
  product text not null,
  niche text not null,
  audience text not null,
  country text not null,
  source text
);

create index leads_created_at_desc on public.leads (created_at desc);
create index leads_email on public.leads (email);

-- Lock down the table — only the service-role key (server-side) can touch it.
alter table public.leads enable row level security;
```

Grab two values from **Project Settings → API**:
- `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- `service_role` secret → `SUPABASE_SERVICE_ROLE_KEY` *(server-only; never expose in client)*

### 2. Push to GitHub

```bash
git init && git add . && git commit -m "initial: Hook Forge"
gh repo create yuvaan/hook-forge --private --push
```

### 3. Deploy on Vercel

1. Import the repo at [vercel.com/new](https://vercel.com/new).
2. Add all four env vars from `.env.example` under **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSWORD`
   - `ADMIN_SESSION_SECRET` *(generate with `openssl rand -hex 32`)*
3. Deploy. First build takes ~90s.

Custom domain → **Project Settings → Domains**. Point your domain's CNAME at Vercel.

---

## Admin dashboard

Once deployed, visit `/admin`, sign in with the password you set in `ADMIN_PASSWORD`. You get:

- **Total leads** + last-24h counter + top niche + unique brands
- **Searchable table** (name, email, brand, product, niche, audience, country)
- **One-click WhatsApp / email / website** links per lead
- **CSV export** button — downloads every lead with the date as the filename
- **Sign out**

The cookie lasts 7 days. You can change that in `lib/auth.ts`.

---

## Customizing the engine

The whole engine lives in `lib/hook-engine/`. Three files matter:

| File | What it controls |
|---|---|
| `niches.ts` | Add a new niche or tune an existing one (pains, dreams, proof, occasions, features) |
| `templates.ts` | Add/edit hook patterns. Each uses `{slot}` syntax — see the comment at the top |
| `index.ts` | The slot filler. Add new slots here if you add new fields to niches |

Run `npx tsx scripts/test-engine.ts` after any edit to see live output.

---

## Adapting positioning

A few things you might want to swap before launch:

- **Brand name** — "Hook Forge" is throughout `components/`, `app/layout.tsx`, `app/page.tsx`. Rename via project-wide find-and-replace.
- **Yuvaan upsell** — the dark CTA card at the bottom of the results screen lives in `components/generator/ResultsStep.tsx`. Update the WhatsApp link and copy.
- **Hero copy** — `components/Hero.tsx`. Swap "50+ ad hooks for your brand. In 60 seconds." for whatever messaging you A/B test into.
- **Niches** — add or remove verticals in `lib/hook-engine/niches.ts` and `components/Niches.tsx` (they need to stay in sync).
- **Hook count** — `PER_CATEGORY = 6` in `lib/hook-engine/index.ts`. Up it to 8 if you want a heavier pack.

---

## Brand tokens

Per Yuvaan brand guidelines:

| Token | Value |
|---|---|
| Primary | `#F85026` (brand orange) |
| Ink | `#0A0A0A` |
| Display font | Montserrat (500–800) |
| Body font | Poppins (300–600) |
| Background | White (`#FFFFFF`) — never grey or off-white |

All of these are wired into `tailwind.config.ts` and `app/globals.css`. Use the `brand-*`, `ink-*` color scales and `font-display` / `font-sans` Tailwind classes everywhere.

---

## License

Internal — Yuvaan Technologies. Generated hooks are owned by whoever generates them, royalty-free.
