import "server-only";
import {
  cert,
  getApps,
  initializeApp,
  type App,
  type ServiceAccount,
} from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

function loadServiceAccount(): ServiceAccount {
  const raw = process.env.SERVICE_ACCOUNT_KEY;
  if (!raw) {
    throw new Error("SERVICE_ACCOUNT_KEY env var is not set");
  }
  try {
    return JSON.parse(raw) as ServiceAccount;
  } catch {
    throw new Error("SERVICE_ACCOUNT_KEY is not valid JSON");
  }
}

const app: App = getApps().length
  ? getApps()[0]
  : initializeApp({ credential: cert(loadServiceAccount()) });

export const adminDb: Firestore = getFirestore(app);
export const REGISTRATIONS_COLLECTION = "carkmtracker";
