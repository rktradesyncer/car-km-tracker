export const DRIVERS = ["Ivan", "Eduard", "Rodin"] as const;
export type Driver = (typeof DRIVERS)[number];

export interface Registration {
  id: string;
  name: string;
  from: string;
  to: string;
  km: number;
  reason: string;
  createdAt?: number;
}

export interface RegistrationInput {
  name: string;
  from: string;
  to: string;
  km: string;
  reason: string;
}
