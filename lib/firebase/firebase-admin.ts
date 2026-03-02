import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

let app: App | undefined;

function normalizePrivateKey(privateKey?: string): string | undefined {
  if (!privateKey) return undefined;
  return privateKey.replace(/\\n/g, "\n").replace(/^"|"$/g, "");
}

export function initializeFirebaseAdmin(): App {
  if (app) return app;

  const existingApp = getApps()[0];
  if (existingApp) {
    app = existingApp;
    return app;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY);

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Firebase Admin credentials. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY."
    );
  }

  app = initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });

  return app;
}

export const adminAuth = getAuth(initializeFirebaseAdmin());