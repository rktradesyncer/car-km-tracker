import { DRIVERS, type Registration } from "./types";

export interface DriverStat {
  name: string;
  totalKm: number;
  trips: number;
  share: number;
}

export interface RankedItem {
  label: string;
  count: number;
  km: number;
}

export interface Stats {
  totalKm: number;
  totalTrips: number;
  perDriver: DriverStat[];
  topDriver: DriverStat | null;
  topReason: RankedItem | null;
  topDestination: RankedItem | null;
  reasons: RankedItem[];
  destinations: RankedItem[];
  avgKmPerTrip: number;
}

function rank(
  registrations: Registration[],
  key: "reason" | "to",
): RankedItem[] {
  const map = new Map<string, { count: number; km: number }>();
  for (const reg of registrations) {
    const label = (reg[key] || "").trim();
    if (!label) continue;
    const existing = map.get(label) ?? { count: 0, km: 0 };
    existing.count += 1;
    existing.km += reg.km;
    map.set(label, existing);
  }
  return Array.from(map.entries())
    .map(([label, v]) => ({ label, count: v.count, km: v.km }))
    .sort((a, b) => b.count - a.count || b.km - a.km);
}

export function computeStats(registrations: Registration[]): Stats {
  const totalKm = registrations.reduce((sum, r) => sum + r.km, 0);
  const totalTrips = registrations.length;

  const perDriver: DriverStat[] = DRIVERS.map((name) => {
    const trips = registrations.filter((r) => r.name === name);
    const driverKm = trips.reduce((sum, r) => sum + r.km, 0);
    return {
      name,
      totalKm: driverKm,
      trips: trips.length,
      share: totalKm > 0 ? driverKm / totalKm : 0,
    };
  }).sort((a, b) => b.totalKm - a.totalKm);

  const reasons = rank(registrations, "reason");
  const destinations = rank(registrations, "to");

  return {
    totalKm,
    totalTrips,
    perDriver,
    topDriver: perDriver.find((d) => d.totalKm > 0) ?? null,
    topReason: reasons[0] ?? null,
    topDestination: destinations[0] ?? null,
    reasons,
    destinations,
    avgKmPerTrip: totalTrips > 0 ? totalKm / totalTrips : 0,
  };
}
