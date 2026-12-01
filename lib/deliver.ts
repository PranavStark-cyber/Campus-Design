import "server-only";
import nodemailer from "nodemailer";

export const deliveryConfigured = () =>
  Boolean(process.env.INQUIRY_WEBHOOK_URL || (process.env.SMTP_HOST && process.env.INQUIRY_TO && process.env.INQUIRY_FROM));

export interface Delivery { reference: string; subject: string; text: string; replyTo: string; payload: Record<string, string> }

/** Resolves only when a delivery service has accepted the enquiry. SMTP takes priority over the webhook. */
export async function deliver(d: Delivery) {
  const env = process.env;
  if (env.SMTP_HOST && env.INQUIRY_TO && env.INQUIRY_FROM) {
    const port = Number(env.SMTP_PORT || 587);
    const transport = nodemailer.createTransport({
      host: env.SMTP_HOST, port, secure: port === 465,
      requireTLS: env.SMTP_ALLOW_INSECURE !== "true" && port !== 465,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
      connectionTimeout: 8000, socketTimeout: 12000,
    });
    const info = await transport.sendMail({ from: env.INQUIRY_FROM, to: env.INQUIRY_TO, replyTo: d.replyTo, subject: d.subject, text: d.text });
    if (!info.accepted.length) throw new Error("SMTP server rejected the recipient");
    return;
  }
  const res = await fetch(env.INQUIRY_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(env.INQUIRY_WEBHOOK_TOKEN ? { Authorization: `Bearer ${env.INQUIRY_WEBHOOK_TOKEN}` } : {}) },
    body: JSON.stringify({ reference: d.reference, ...d.payload }),
    signal: AbortSignal.timeout(10000), redirect: "error",
  });
  if (!res.ok) throw new Error(`Webhook returned ${res.status}`);
}
