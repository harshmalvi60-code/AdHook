import { NextResponse } from "next/server";
import { getLeads, leadsToCSV } from "@/lib/storage";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdmin()) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const format = url.searchParams.get("format");
  const leads = await getLeads();

  if (format === "csv") {
    const csv = leadsToCSV(leads);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="hookforge-leads-${
          new Date().toISOString().slice(0, 10)
        }.csv"`,
      },
    });
  }

  return NextResponse.json({ ok: true, leads });
}
