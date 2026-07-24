import { cookies } from "next/headers";
import { getEnv } from "./db";

const COOKIE_NAME = "admin_session";
const SESSION_HOURS = 12;

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createSessionValue(): Promise<string> {
  const exp = Date.now() + SESSION_HOURS * 3600_000;
  const sig = await hmac(getEnv().ADMIN_SECRET, String(exp));
  return `${exp}.${sig}`;
}

export async function verifySessionValue(value: string | undefined): Promise<boolean> {
  if (!value) return false;
  const [expStr, sig] = value.split(".");
  const exp = Number(expStr);
  if (!exp || !sig || exp < Date.now()) return false;
  const expected = await hmac(getEnv().ADMIN_SECRET, expStr);
  return sig === expected;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionValue(store.get(COOKIE_NAME)?.value);
}

export const ADMIN_COOKIE = COOKIE_NAME;
