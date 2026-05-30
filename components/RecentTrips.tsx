"use client";

import type { Registration } from "@/lib/types";

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function formatDate(ms?: number): string {
  if (!ms) return "";
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function RecentTrips({ registrations }: { registrations: Registration[] }) {
  const recent = registrations.slice(0, 12);

  return (
    <div className="card p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
        <span className="inline-block h-5 w-1.5 rounded-full bg-white/40" />
        Recent drives
      </h2>
      {recent.length === 0 ? (
        <p className="text-sm text-white/40">No drives registered yet.</p>
      ) : (
        <ul className="divide-y divide-white/5">
          {recent.map((r) => (
            <li key={r.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {r.from || "—"} <span className="text-white/30">→</span> {r.to || "—"}
                </p>
                <p className="mt-0.5 truncate text-xs text-white/40">
                  {r.name}
                  {r.reason ? ` · ${r.reason}` : ""}
                  {r.createdAt ? ` · ${formatDate(r.createdAt)}` : ""}
                </p>
              </div>
              <span className="shrink-0 rounded-lg bg-white/5 px-2.5 py-1 text-sm font-semibold">
                {fmt.format(r.km)} km
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
