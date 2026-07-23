// Email service — the ONLY place that talks to the email provider (SendGrid).
// Falls back to a console log when no API key is configured, so local dev works
// without external credentials.
//
// To go live: `npm i @sendgrid/mail`, set SENDGRID_API_KEY in .env, and swap the
// stub below for the real SDK call (left inline as a comment).

import { env } from '../config/env.js';

export async function sendEmail({ to, subject, html, text }) {
  if (!env.sendgridApiKey) {
    // eslint-disable-next-line no-console
    console.log(`[email:stub] To: ${to} | Subject: ${subject}`);
    return { stubbed: true };
  }

  // --- Real SendGrid integration (uncomment after installing @sendgrid/mail) ---
  // import sgMail from '@sendgrid/mail';
  // sgMail.setApiKey(env.sendgridApiKey);
  // return sgMail.send({ to, from: env.emailFrom, subject, html, text });

  // eslint-disable-next-line no-console
  console.log(`[email] Would send via SendGrid -> ${to}: ${subject}`);
  return { sent: true, to, subject, text };
}

// Convenience: notify a user that their notice was approved/rejected.
export function sendApprovalDecisionEmail(user, notice, decision) {
  return sendEmail({
    to: user.email,
    subject: `Your notice "${notice.title}" was ${decision}`,
    html: `<p>Hi ${user.name},</p><p>Your notice <strong>${notice.title}</strong> was <strong>${decision}</strong>.</p>`,
    text: `Your notice "${notice.title}" was ${decision}.`,
  });
}
