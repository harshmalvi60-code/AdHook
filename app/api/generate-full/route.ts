import { NextResponse } from "next/server";
import { generateFull } from "@/lib/hook-engine";
import { LeadInputSchema } from "@/lib/validation";
import { saveLead } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = LeadInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const { name, email, whatsapp, website, generatorInput } = parsed.data;

    // Save lead first — even if generation fails, we keep the contact.
    await saveLead({
      name,
      email,
      whatsapp,
      website,
      brand: generatorInput.brand,
      product: generatorInput.product,
      niche: generatorInput.niche,
      audience: generatorInput.audience,
      country: generatorInput.country,
      source: "tool",
    });

    const result = generateFull(generatorInput);
    return NextResponse.json({ ok: true, result });
  } catch (e: unknown) {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Try again." },
      { status: 500 }
    );
  }
}
