// Verifies enquiry delivery against local webhook and SMTP receivers. Run after `npm run build`: node tests/delivery.mjs
import http from "node:http";
import { spawn } from "node:child_process";
import { SMTPServer } from "smtp-server";
import { simpleParser } from "mailparser";

let passed = 0, failed = 0;
const check = (ok, label) => { ok ? passed++ : failed++; console.log(`${ok ? "ok  " : "FAIL"} ${label}`); };
const received = { hooks: [], mail: [] };
let hookStatus = 200;
const hook = http.createServer((req, res) => {
  let body = ""; req.on("data", (c) => (body += c));
  req.on("end", () => { received.hooks.push({ headers: req.headers, body: JSON.parse(body) }); res.writeHead(hookStatus).end(); });
}).listen(4010);
const smtp = new SMTPServer({ authOptional: true, disabledCommands: ["STARTTLS", "AUTH"],
  onData(stream, _s, done) { simpleParser(stream).then((m) => { received.mail.push(m); done(); }); } });
smtp.listen(4025);

const data = { type: "application", name: "Test Person", email: "test@example.com", phone: "0771234567", program: "bachelor-education-tesl", message: "I would like to apply for the next intake.", consent: "yes" };
async function withServer(env, port, run) {
  const proc = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { env: { ...process.env, ...env }, stdio: "ignore" });
  const url = `http://localhost:${port}/api/inquiry`;
  for (let i = 0; i < 80; i++) { try { await fetch(url); break; } catch { await new Promise((r) => setTimeout(r, 150)); } }
  const send = async (ip = "203.0.113.1") => { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(data) }); return [r.status, await r.json()]; };
  try { await run(send); } finally { proc.kill(); }
}

await withServer({ INQUIRY_WEBHOOK_URL: "http://127.0.0.1:4010/", INQUIRY_WEBHOOK_TOKEN: "t0k" }, 3101, async (send) => {
  const [s, j] = await send();
  check(s === 200 && j.ok && /^BLC-[0-9A-F]{8}$/.test(j.reference), "webhook success returns a reference");
  const h = received.hooks.at(-1);
  check(h.body.reference === j.reference && h.body.program.includes("Education") && h.headers.authorization === "Bearer t0k", "webhook received payload and token");
  hookStatus = 500; const [s2, j2] = await send(); check(s2 === 502 && j2.ok === false, "webhook failure is reported as not sent"); hookStatus = 200;
  for (let i = 0; i < 3; i++) await send();
  check((await send())[0] === 429, "sixth enquiry in the window is rate limited");
  check((await send("203.0.113.9"))[0] === 200, "other client is unaffected");
});
await withServer({ SMTP_HOST: "127.0.0.1", SMTP_PORT: "4025", SMTP_ALLOW_INSECURE: "true", INQUIRY_TO: "admissions@example.com", INQUIRY_FROM: "web@example.com" }, 3102, async (send) => {
  const [s, j] = await send(); check(s === 200 && j.ok, "SMTP success");
  const m = received.mail.at(-1);
  check(m?.to.text === "admissions@example.com" && m.replyTo.text === "test@example.com" && m.subject.includes(j.reference) && m.text.includes("next intake"), "email has recipient, reply-to, subject and message");
});
await withServer({ SMTP_HOST: "127.0.0.1", SMTP_PORT: "4999", SMTP_ALLOW_INSECURE: "true", INQUIRY_TO: "a@example.com", INQUIRY_FROM: "web@example.com" }, 3103, async (send) => {
  check((await send())[0] === 502, "unreachable mail server is reported as not sent");
});
hook.close(); smtp.close();
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
