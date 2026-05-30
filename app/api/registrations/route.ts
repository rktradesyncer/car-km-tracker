import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb, REGISTRATIONS_COLLECTION } from "@/lib/firebase-admin";
import { isAuthed } from "@/lib/auth";
import type { Registration } from "@/lib/types";

export const dynamic = "force-dynamic";

function toNumber(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = parseFloat(value.replace(",", "."));
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

export async function GET() {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const col = adminDb.collection(REGISTRATIONS_COLLECTION);
  let snapshot;
  try {
    snapshot = await col.orderBy("createdAt", "desc").get();
  } catch {
    snapshot = await col.get();
  }

  const registrations: Registration[] = snapshot.docs.map((doc) => {
    const data = doc.data() as Record<string, unknown>;
    const createdAt = data.createdAt as { toMillis?: () => number } | undefined;
    return {
      id: doc.id,
      name: String(data.name ?? ""),
      from: String(data.from ?? ""),
      to: String(data.to ?? ""),
      km: toNumber(data.km),
      reason: String(data.reason ?? ""),
      createdAt: createdAt?.toMillis ? createdAt.toMillis() : undefined,
    };
  });

  return NextResponse.json({ registrations });
}

export async function POST(req: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const from = String(body.from ?? "").trim();
  const to = String(body.to ?? "").trim();
  const reason = String(body.reason ?? "").trim();
  const km = toNumber(body.km);

  if (!name || !from || !to || km <= 0) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  await adminDb.collection(REGISTRATIONS_COLLECTION).add({
    name,
    from,
    to,
    km,
    reason,
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true });
}
