import { NextResponse } from "next/server";
import { clearAdminCookie } from "@/lib/auth";

export const runtime = "nodejs";

// Form-based logout — POSTs from the dashboard.
export async function POST(req: Request) {
  clearAdminCookie();
  const url = new URL(req.url);
  return NextResponse.redirect(new URL("/admin", url.origin), 303);
}
