"use client";

import { useState } from "react";
import { addRegistration } from "@/lib/registrations";
import { DRIVERS } from "@/lib/types";

const REASON_SUGGESTIONS = ["Commute", "Groceries", "Trip", "Business", "Leisure"];

export default function RegistrationForm({ onAdded }: { onAdded: () => void }) {
  const [name, setName] = useState<string>(DRIVERS[0]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [km, setKm] = useState("");
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!from.trim() || !to.trim()) {
      setError("Please fill in both 'from' and 'to'.");
      return;
    }
    const kmValue = parseFloat(km.replace(",", "."));
    if (!Number.isFinite(kmValue) || kmValue <= 0) {
      setError("Please enter a valid number of kilometers.");
      return;
    }

    setSaving(true);
    try {
      await addRegistration({ name, from, to, km, reason });
      setFrom("");
      setTo("");
      setKm("");
      setReason("");
      setDone(true);
      setTimeout(() => setDone(false), 2500);
      onAdded();
    } catch (err) {
      console.error(err);
      setError("Could not save. Check your Firebase config / network.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
        <span className="inline-block h-5 w-1.5 rounded-full bg-porsche-red" />
        Log a drive
      </h2>

      <div className="mb-4">
        <span className="label">Driver</span>
        <div className="grid grid-cols-3 gap-2">
          {DRIVERS.map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => setName(d)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                name === d
                  ? "border-porsche-red bg-porsche-red/15 text-white"
                  : "border-white/10 bg-black/20 text-white/60 hover:border-white/30"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="from">From</label>
          <input
            id="from"
            className="input"
            placeholder="e.g. Home"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="to">To</label>
          <input
            id="to"
            className="input"
            placeholder="e.g. Office"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="km">Kilometers</label>
          <input
            id="km"
            className="input"
            inputMode="decimal"
            placeholder="e.g. 42"
            value={km}
            onChange={(e) => setKm(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="reason">Reason</label>
          <input
            id="reason"
            className="input"
            list="reason-suggestions"
            placeholder="e.g. Commute"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <datalist id="reason-suggestions">
            {REASON_SUGGESTIONS.map((r) => (
              <option key={r} value={r} />
            ))}
          </datalist>
        </div>
      </div>

      {error && (
        <p className="mb-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-porsche-red px-4 py-3 text-sm font-semibold text-white
                   transition hover:bg-porsche-red/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? "Saving…" : done ? "Saved ✓" : "Register drive"}
      </button>
    </form>
  );
}
