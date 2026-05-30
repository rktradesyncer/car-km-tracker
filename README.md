# Porsche KM Tracker

A small mile/km registration app + dashboard for **Ivan**, **Eduard** and **Rodin**.
Built with Next.js (App Router), TypeScript, Tailwind CSS and Firebase Firestore.

All database access runs server-side through the **Firebase Admin SDK**, behind a
PIN that is enforced on the server (httpOnly session cookie). The browser never
touches Firestore directly, so the Firestore rules stay fully locked down.

## Features

- **Log a drive** — pick the driver, enter `from`, `to`, `km` and `reason`.
- **Dashboard** — total km, average per trip, top driver, top destination.
- **Leaderboard** — km + trips + share per driver.
- **Rankings** — most popular reasons and destinations.
- **Recent drives** — latest trips at a glance.

Data is stored in Firestore in the `carkmtracker` collection, one document per drive:

```
{ name, from, to, km, reason, createdAt }
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Fill in `.env.local`:
   - Firebase web config (`NEXT_PUBLIC_FIREBASE_*`) — from **Project settings → Your apps → Web app**.
   - `SERVICE_ACCOUNT_KEY` — a service account JSON (single line) from
     **Project settings → Service accounts → Generate new private key**.
   - `APP_PIN` — the login PIN (server-only, e.g. `TS2025`).

3. Publish the locked-down Firestore rules in `firestore.rules`
   (Firestore console → Rules → paste → Publish, or `firebase deploy --only firestore:rules`).
   The Admin SDK bypasses these rules, so the server can still read/write.

4. Run the dev server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000

## Notes

- `.env.local` is git-ignored — secrets (incl. the service account key) are not committed.
- The app uses **Firestore**, not the Realtime Database.
- The PIN is enforced server-side; the browser only talks to `/api/*` routes.
