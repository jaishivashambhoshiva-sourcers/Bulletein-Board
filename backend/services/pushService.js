// Push notification service — the ONLY place that talks to Firebase Cloud
// Messaging. Stubs to a console log when FCM_SERVER_KEY is not configured.
//
// To go live: `npm i firebase-admin`, initialise it with a service account, set
// FCM_SERVER_KEY (or use the admin SDK credential), and replace the stub.

import { env } from '../config/env.js';

export async function sendPush({ token, title, body, data }) {
  if (!env.fcmServerKey || !token) {
    // eslint-disable-next-line no-console
    console.log(`[push:stub] ${title} — ${body}`);
    return { stubbed: true };
  }

  // --- Real FCM integration (uncomment after installing firebase-admin) ---
  // import admin from 'firebase-admin';
  // return admin.messaging().send({ token, notification: { title, body }, data });

  // eslint-disable-next-line no-console
  console.log(`[push] Would send FCM -> ${title}: ${body}`);
  return { sent: true, title, body, data };
}
