import type { Registration, RegistrationInput } from "./types";

export async function fetchRegistrations(): Promise<Registration[]> {
  const res = await fetch("/api/registrations", { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to load registrations (${res.status})`);
  }
  const data = (await res.json()) as { registrations: Registration[] };
  return data.registrations ?? [];
}

export async function addRegistration(input: RegistrationInput): Promise<void> {
  const res = await fetch("/api/registrations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    throw new Error(`Failed to save registration (${res.status})`);
  }
}
