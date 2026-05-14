"use client";

import { useMemo, useState } from "react";
import { Search, ExternalLink, MessageCircle, Mail } from "lucide-react";
import { NICHE_LIBRARY } from "@/lib/hook-engine/niches";
import type { Lead } from "@/lib/storage";

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function nicheLabel(key: string): string {
  const n = (NICHE_LIBRARY as Record<string, { label: string; emoji: string }>)[key];
  return n ? `${n.emoji} ${n.label}` : key;
}

function waLink(num: string): string {
  const cleaned = num.replace(/[^\d]/g, "");
  return `https://wa.me/${cleaned}`;
}

function siteLink(url: string): string {
  return url.startsWith("http") ? url : `https://${url}`;
}

export function LeadsTable({ leads }: { leads: Lead[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return leads;
    return leads.filter((l) => {
      return (
        l.name.toLowerCase().includes(needle) ||
        l.email.toLowerCase().includes(needle) ||
        l.brand.toLowerCase().includes(needle) ||
        l.product.toLowerCase().includes(needle) ||
        l.niche.toLowerCase().includes(needle) ||
        l.audience.toLowerCase().includes(needle) ||
        l.country.toLowerCase().includes(needle) ||
        l.website.toLowerCase().includes(needle)
      );
    });
  }, [q, leads]);

  return (
    <div className="bg-white rounded-2xl border border-ink/5 overflow-hidden">
      {/* Search */}
      <div className="p-4 border-b border-ink/5 flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search leads…"
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-ink-50 border border-transparent focus:bg-white focus:border-ink/15 transition-colors text-sm focus-brand"
          />
        </div>
        <p className="text-xs text-ink-500">
          {filtered.length} of {leads.length}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-ink-500 text-sm">
            {leads.length === 0
              ? "Leads will show up here as soon as someone unlocks the full pack."
              : "No leads match that search."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-medium text-ink-500 border-b border-ink/5 bg-ink-50/50">
                <th className="px-5 py-3 font-medium">When</th>
                <th className="px-5 py-3 font-medium">Lead</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Brand</th>
                <th className="px-5 py-3 font-medium">Niche</th>
                <th className="px-5 py-3 font-medium">Audience</th>
                <th className="px-5 py-3 font-medium">Country</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr
                  key={l.id}
                  className="border-b border-ink/5 last:border-b-0 hover:bg-ink-50/40 transition-colors"
                >
                  <td className="px-5 py-4 text-ink-500 whitespace-nowrap text-xs">
                    {formatDate(l.created_at)}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-ink">{l.name}</p>
                    <a
                      href={siteLink(l.website)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-ink-500 hover:text-brand inline-flex items-center gap-1"
                    >
                      {l.website.replace(/^https?:\/\//, "")}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-1">
                      <a
                        href={`mailto:${l.email}`}
                        className="inline-flex items-center gap-1.5 text-ink-700 hover:text-brand"
                      >
                        <Mail className="w-3 h-3" />
                        <span className="truncate max-w-[180px]">{l.email}</span>
                      </a>
                      <a
                        href={waLink(l.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-ink-700 hover:text-green-600"
                      >
                        <MessageCircle className="w-3 h-3" />
                        {l.whatsapp}
                      </a>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-ink">{l.brand}</p>
                    <p className="text-xs text-ink-500 truncate max-w-[180px]">{l.product}</p>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">{nicheLabel(l.niche)}</td>
                  <td className="px-5 py-4 text-ink-700 max-w-[200px]">
                    <p className="line-clamp-2">{l.audience}</p>
                  </td>
                  <td className="px-5 py-4 text-ink-700 whitespace-nowrap">
                    {l.country}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
