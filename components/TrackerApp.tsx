"use client";

import { useCallback, useEffect, useState } from "react";
import Dashboard from "@/components/Dashboard";
import RecentTrips from "@/components/RecentTrips";
import RegistrationForm from "@/components/RegistrationForm";
import { fetchRegistrations } from "@/lib/registrations";
import type { Registration } from "@/lib/types";

export default function TrackerApp() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchRegistrations();
      setRegistrations(data);
    } catch (err) {
      console.error(err);
      setError("Could not load registrations. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="mb-10 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-porsche-red">
            Porsche
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">KM Tracker</h1>
          <p className="mt-1 text-sm text-white/50">
            Drive log & dashboard for Ivan, Eduard and Rodin
          </p>
        </div>
      </header>

      {error && (
        <div className="card mb-8 border-red-500/30 bg-red-500/5 p-4 text-sm text-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
        <div className="order-2 space-y-8 lg:order-1">
          {loading ? (
            <div className="card p-10 text-center text-sm text-white/40">
              Loading dashboard…
            </div>
          ) : (
            <>
              <Dashboard registrations={registrations} />
              <RecentTrips registrations={registrations} />
            </>
          )}
        </div>
        <div className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-8">
            <RegistrationForm onAdded={load} />
          </div>
        </div>
      </div>

      <footer className="mt-12 text-center text-xs text-white/30">
        Data stored in Firestore · collection <code className="text-white/50">carkmtracker</code>
      </footer>
    </main>
  );
}
