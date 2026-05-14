import { NextResponse } from "next/server";
import { generatePreview } from "@/lib/hook-engine";
import { GeneratorInputSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = GeneratorInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const hooks = generatePreview(parsed.data);
    return NextResponse.json({ ok: true, hooks });
  } catch (e: unknown) {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Try again." },
      { status: 500 }
    );
  }
}
