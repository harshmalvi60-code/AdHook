// Lightweight admin auth — just enough for a single-operator dashboard.
// One password (set in env), one signed cookie. No user table needed.

import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "hf_admin";
const ONE_DAY = 60 * 60 * 24;

function getSecret(): string {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 16) {
    // Fail loud in production, silent in dev.
    if (process.env.NODE_ENV === "production") {
      throw new Error("ADMIN_SESSION_SECRET must be set and >= 16 chars in production");
    }
    return "dev-only-not-secret-please-change-me-before-deploy";
  }
  return s;
}

function sign(payload: string): string {
  const h = crypto.createHmac("sha256", getSecret());
  h.update(payload);
  return h.digest("hex");
}

function makeToken(): string {
  const ts = Date.now().toString();
  const sig = sign(ts);
  return `${ts}.${sig}`;
}

function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const [ts, sig] = token.split(".");
  if (!ts || !sig) return false;
  if (sign(ts) !== sig) return false;

  const age = Date.now() - parseInt(ts, 10);
  if (Number.isNaN(age) || age > ONE_DAY * 7 * 1000) return false; // 7-day session
  return true;
}

export function passwordIsCorrect(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 4) return false;
  // Constant-time compare
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function setAdminCookie() {
  cookies().set(COOKIE_NAME, makeToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ONE_DAY * 7,
  });
}

export function clearAdminCookie() {
  cookies().delete(COOKIE_NAME);
}

export function isAdmin(): boolean {
  const token = cookies().get(COOKIE_NAME)?.value;
  return verifyToken(token);
}
