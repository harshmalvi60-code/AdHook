// Lead storage — Supabase for production, local JSON file fallback for dev.
//
// We deliberately keep the interface small so swapping in Postgres / Mongo /
// Airtable later is a 30-min change in one file, no UI rewrites.

import fs from "fs";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type Lead = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  whatsapp: string;
  website: string;
  brand: string;
  product: string;
  niche: string;
  audience: string;
  country: string;
  source?: string; // e.g. 'organic', 'meta', etc — for UTM later
};

// ─── Supabase client (lazy) ───────────────────────────────────────

let cached: SupabaseClient | null = null;

function getSupabase(): SupabaseClient | null {
  if (cached) return cached;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}

// ─── Local JSON fallback (dev only) ───────────────────────────────

const LOCAL_FILE = path.join(process.cwd(), "data", "leads.json");

function readLocal(): Lead[] {
  try {
    if (!fs.existsSync(LOCAL_FILE)) return [];
    const raw = fs.readFileSync(LOCAL_FILE, "utf-8");
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

function writeLocal(leads: Lead[]) {
  fs.mkdirSync(path.dirname(LOCAL_FILE), { recursive: true });
  fs.writeFileSync(LOCAL_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

// ─── Public API ───────────────────────────────────────────────────

export async function saveLead(lead: Omit<Lead, "id" | "created_at">): Promise<Lead> {
  const fullLead: Lead = {
    ...lead,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };

  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("leads").insert(fullLead);
    if (error) {
      // Don't lose the lead — fall back to local on Supabase errors.
      // eslint-disable-next-line no-console
      console.error("[supabase] insert failed, falling back to JSON:", error.message);
      try {
        const existing = readLocal();
        writeLocal([fullLead, ...existing]);
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error("[storage] both Supabase and JSON write failed:", e);
      }
    }
    return fullLead;
  }

  // Dev fallback
  const existing = readLocal();
  writeLocal([fullLead, ...existing]);
  return fullLead;
}

export async function getLeads(): Promise<Lead[]> {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      // eslint-disable-next-line no-console
      console.error("[supabase] select failed:", error.message);
      return readLocal();
    }
    return (data ?? []) as Lead[];
  }
  return readLocal();
}

export function leadsToCSV(leads: Lead[]): string {
  const headers = [
    "created_at",
    "name",
    "email",
    "whatsapp",
    "website",
    "brand",
    "product",
    "niche",
    "audience",
    "country",
    "source",
    "id",
  ];

  const esc = (v: unknown) => {
    const s = String(v ?? "");
    if (s.includes('"') || s.includes(",") || s.includes("\n")) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const rows = leads.map((l) => headers.map((h) => esc((l as any)[h])).join(","));
  return [headers.join(","), ...rows].join("\n");
}
