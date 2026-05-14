import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getLeads } from "@/lib/storage";
import { NICHE_LIBRARY } from "@/lib/hook-engine/niches";
import { LeadsTable } from "./LeadsTable";
import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  if (!isAdmin()) redirect("/admin");

  const leads = await getLeads();
  const total = leads.length;

  // Bucket leads by niche for the summary strip
  const nicheTallies: Record<string, number> = {};
  leads.forEach((l) => {
    nicheTallies[l.niche] = (nicheTallies[l.niche] ?? 0) + 1;
  });

  // Leads created in the last 24h
  const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
  const last24h = leads.filter((l) => new Date(l.created_at).getTime() > dayAgo).length;

  return (
    <main className="min-h-screen bg-ink-50/30">
      {/* Topbar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-lg border-b border-ink/5">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Wordmark compact />
            <span className="hidden sm:inline text-sm text-ink-500">/ Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="text-sm text-ink-500 hover:text-ink transition-colors px-3 py-1.5"
            >
              View site
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <p className="eyebrow text-brand mb-2">Leads</p>
            <h1 className="display text-3xl sm:text-4xl text-ink">
              {total === 0
                ? "No leads yet."
                : `${total} ${total === 1 ? "lead" : "leads"} captured.`}
            </h1>
          </div>
          <a
            href="/api/admin/leads?format=csv"
            className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-ink text-white text-sm font-display font-semibold tracking-tight hover:bg-ink-700 transition-colors"
          >
            Export CSV
          </a>
        </div>

        {/* Stat strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          <Stat label="Total leads" value={total.toString()} />
          <Stat label="Last 24 hours" value={last24h.toString()} />
          <Stat
            label="Top niche"
            value={
              Object.entries(nicheTallies).sort((a, b) => b[1] - a[1])[0]?.[0]
                ? NICHE_LIBRARY[
                    Object.entries(nicheTallies).sort((a, b) => b[1] - a[1])[0][0] as keyof typeof NICHE_LIBRARY
                  ]?.label ?? "—"
                : "—"
            }
          />
          <Stat
            label="Unique brands"
            value={new Set(leads.map((l) => l.brand.toLowerCase())).size.toString()}
          />
        </div>

        <LeadsTable leads={leads} />
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-ink/5 rounded-2xl p-5">
      <p className="eyebrow text-ink-500">{label}</p>
      <p className="mt-2 display text-3xl text-ink">{value}</p>
    </div>
  );
}

function LogoutButton() {
  return (
    <form action="/api/admin/logout" method="POST">
      <button
        type="submit"
        className="text-sm text-ink-500 hover:text-red-500 transition-colors px-3 py-1.5"
      >
        Sign out
      </button>
    </form>
  );
}
