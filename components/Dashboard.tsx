"use client";

import { useMemo } from "react";
import { computeStats } from "@/lib/stats";
import type { Registration } from "@/lib/types";

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

const DRIVER_COLORS: Record<string, string> = {
  Ivan: "#d5001c",
  Eduard: "#3b82f6",
  Rodin: "#b8860b",
};

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="card p-5">
      <p className="text-xs uppercase tracking-wider text-white/40">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
      {sub && <p className="mt-1 text-sm text-white/50">{sub}</p>}
    </div>
  );
}

export default function Dashboard({ registrations }: { registrations: Registration[] }) {
  const stats = useMemo(() => computeStats(registrations), [registrations]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total km" value={`${fmt.format(stats.totalKm)} km`} sub={`${stats.totalTrips} trips`} />
        <StatCard
          label="Avg / trip"
          value={`${fmt.format(stats.avgKmPerTrip)} km`}
        />
        <StatCard
          label="Top driver"
          value={stats.topDriver ? stats.topDriver.name : "—"}
          sub={stats.topDriver ? `${fmt.format(stats.topDriver.totalKm)} km` : undefined}
        />
        <StatCard
          label="Top destination"
          value={stats.topDestination ? stats.topDestination.label : "—"}
          sub={stats.topDestination ? `${stats.topDestination.count}× visited` : undefined}
        />
      </div>

      <div className="card p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
          <span className="inline-block h-5 w-1.5 rounded-full bg-porsche-red" />
          Leaderboard
        </h2>
        <div className="space-y-4">
          {stats.perDriver.map((d) => (
            <div key={d.name}>
              <div className="mb-1.5 flex items-baseline justify-between text-sm">
                <span className="font-medium">{d.name}</span>
                <span className="text-white/50">
                  {fmt.format(d.totalKm)} km · {d.trips} trips · {Math.round(d.share * 100)}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.max(d.share * 100, d.totalKm > 0 ? 3 : 0)}%`,
                    backgroundColor: DRIVER_COLORS[d.name] ?? "#d5001c",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <RankedList title="Popular reasons" items={stats.reasons} empty="No reasons logged yet" />
        <RankedList title="Popular destinations" items={stats.destinations} empty="No destinations yet" />
      </div>
    </div>
  );
}

function RankedList({
  title,
  items,
  empty,
}: {
  title: string;
  items: { label: string; count: number; km: number }[];
  empty: string;
}) {
  const top = items.slice(0, 5);
  const max = top[0]?.count ?? 1;

  return (
    <div className="card p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
        <span className="inline-block h-5 w-1.5 rounded-full bg-porsche-gold" />
        {title}
      </h2>
      {top.length === 0 ? (
        <p className="text-sm text-white/40">{empty}</p>
      ) : (
        <ul className="space-y-3">
          {top.map((item) => (
            <li key={item.label}>
              <div className="mb-1 flex items-baseline justify-between text-sm">
                <span className="truncate font-medium">{item.label}</span>
                <span className="ml-3 shrink-0 text-white/50">
                  {item.count}× · {fmt.format(item.km)} km
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-porsche-gold/80"
                  style={{ width: `${(item.count / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
