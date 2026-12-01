import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { deliver, deliveryConfigured } from "@/lib/deliver";
import { fieldErrors, inquirySchema } from "@/lib/inquiry";
import { getProgram } from "@/lib/content";

const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>(); // Per server instance. Use a shared store if you run several.

const reply = (status: number, body: object) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function limited(key: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > LIMIT;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== host)) return reply(403, { ok: false, message: "This request was not accepted." });
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, { ok: false, message: "Your enquiry was not sent. The form needs JavaScript, or you can email or telephone the campus." });

  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, { ok: false, message: "The message is too long." });
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return reply(400, { ok: false, message: "The request could not be read." }); }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) return reply(422, { ok: false, message: "Check the highlighted fields.", errors: fieldErrors(parsed.error) });
  const d = parsed.data;
  // Honeypot: report the same "not sent" outcome without delivering, never a false success.
  if (d.website) return reply(400, { ok: false, message: "Your enquiry was not sent." });
  if (d.program && !getProgram(d.program)) return reply(422, { ok: false, message: "Check the highlighted fields.", errors: { program: "Choose a listed program" } });

  if (!deliveryConfigured()) {
    return reply(503, { ok: false, message: "Online enquiries are not switched on yet, so your message was not sent." });
  }
  const client = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(client)) return reply(429, { ok: false, message: "Too many enquiries from this connection. Try again in a few minutes." });

  const reference = `N782-${randomUUID().slice(0, 8).toUpperCase()}`;
  const program = getProgram(d.program)?.title ?? "Not decided";
  const kind = d.type === "application" ? "Application enquiry" : "Course enquiry";
  try {
    await deliver({
      reference, replyTo: d.email, subject: `${kind} ${reference}: ${program}`,
      text: `${kind}\nReference: ${reference}\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nProgram: ${program}\n\n${d.message}\n`,
      payload: { type: d.type, name: d.name, email: d.email, phone: d.phone, program, message: d.message },
    });
  } catch (error) {
    console.error("Enquiry delivery failed:", error instanceof Error ? error.message : "unknown error");
    return reply(502, { ok: false, message: "Your enquiry was not sent because delivery failed." });
  }
  return reply(200, { ok: true, reference });
}
