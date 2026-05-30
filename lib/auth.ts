import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "pkt-session";

function appPin(): string {
  return process.env.APP_PIN ?? process.env.NEXT_PUBLIC_APP_PIN ?? "";
}

export function sessionToken(): string {
  const secret = appPin() || "no-pin-configured";
  return createHmac("sha256", secret).update("pkt-authenticated").digest("hex");
}

export function checkPin(input: string): boolean {
  const pin = appPin();
  if (!pin) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(pin);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAuthed(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  const expected = sessionToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
