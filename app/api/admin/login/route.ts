import { NextResponse } from "next/server";
import { passwordIsCorrect, setAdminCookie, clearAdminCookie } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { password } = await req.json();
    if (typeof password !== "string" || !passwordIsCorrect(password)) {
      // Tiny delay to soften brute-force attempts.
      await new Promise((r) => setTimeout(r, 350));
      return NextResponse.json(
        { ok: false, error: "Incorrect password" },
        { status: 401 }
      );
    }
    setAdminCookie();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}

export async function DELETE() {
  clearAdminCookie();
  return NextResponse.json({ ok: true });
}
