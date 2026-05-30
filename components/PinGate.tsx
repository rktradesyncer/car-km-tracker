"use client";

import { useEffect, useState } from "react";

export default function PinGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [ready, setReady] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/session", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { authed?: boolean }) => setUnlocked(Boolean(data.authed)))
      .catch(() => setUnlocked(false))
      .finally(() => setReady(true));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pin.trim() }),
      });
      if (res.ok) {
        setUnlocked(true);
      } else {
        setError(true);
        setPin("");
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) return null;
  if (unlocked) return <>{children}</>;

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="card w-full max-w-sm p-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-porsche-red">
          Porsche
        </p>
        <h1 className="mt-1 text-center text-2xl font-bold tracking-tight">KM Tracker</h1>
        <p className="mt-1 mb-6 text-center text-sm text-white/50">Enter your PIN to continue</p>

        <input
          type="password"
          autoFocus
          className="input text-center text-lg tracking-[0.4em]"
          placeholder="••••••"
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            setError(false);
          }}
        />

        {error && (
          <p className="mt-3 text-center text-sm text-red-300">Incorrect PIN. Try again.</p>
        )}

        <button
          type="submit"
          disabled={submitting || !pin}
          className="mt-5 w-full rounded-xl bg-porsche-red px-4 py-3 text-sm font-semibold text-white transition hover:bg-porsche-red/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Checking…" : "Unlock"}
        </button>
      </form>
    </main>
  );
}
