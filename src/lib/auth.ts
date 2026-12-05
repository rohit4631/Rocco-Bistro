import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "rocco_admin_session";
const DEFAULT_ADMIN_USER = process.env.ROCCO_ADMIN_USER || "owner@theroccobistro.in";
const DEFAULT_ADMIN_PASS = process.env.ROCCO_ADMIN_PASS || "rocco2026";
const SESSION_SECRET =
  process.env.ROCCO_SESSION_SECRET || "rocco-bistro-sangrur-nord-byte-labs-secret";

function signToken(payload: string): string {
  const hmac = crypto.createHmac("sha256", SESSION_SECRET);
  hmac.update(payload);
  return `${payload}.${hmac.digest("hex")}`;
}

function verifyToken(token: string): string | null {
  const idx = token.lastIndexOf(".");
  if (idx === -1) return null;
  const payload = token.slice(0, idx);
  const expected = signToken(payload);
  if (token.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected))) {
    return null;
  }
  return payload;
}

export function validateAdminCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === DEFAULT_ADMIN_USER.toLowerCase() &&
    password === DEFAULT_ADMIN_PASS
  );
}

export async function createAdminSession(email: string): Promise<void> {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString("base64url");
  const signed = signToken(payload);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, signed, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getAdminSession(): Promise<{ email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email: string;
      exp: number;
    };
    if (Date.now() > parsed.exp) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}
