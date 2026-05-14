import { NextResponse } from "next/server";
import { generateFull } from "@/lib/hook-engine";
import { GeneratorInputSchema } from "@/lib/validation";

export const runtime = "nodejs";

/**
 * Re-roll the hook pack without re-storing the lead.
 * We trust the user has already passed through generate-full once
 * because the client only exposes this from the results screen,
 * but we don't enforce server-side since the inputs alone aren't
 * sensitive enough to gate.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = GeneratorInputSchema.safeParse(body?.generatorInput);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }
    const result = generateFull(parsed.data);
    return NextResponse.json({ ok: true, result });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Try again." },
      { status: 500 }
    );
  }
}
