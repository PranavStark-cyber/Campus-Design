// Fails when content records are inconsistent. Run: npm run check:content
import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(new URL(`../content/${f}`, import.meta.url)));
const errors = [];
const files = fs.readdirSync(new URL("../content/programs", import.meta.url)).filter((f) => f.endsWith(".json"));
const index = fs.readFileSync(new URL("../content/programs/index.ts", import.meta.url), "utf8");
const slugs = new Set();
for (const f of files) {
  const p = read(`programs/${f}`);
  if (f !== `${p.slug}.json`) errors.push(`${f}: slug does not match file name`);
  if (!index.includes(`./${f}`)) errors.push(`${f}: not listed in programs/index.ts`);
  if (slugs.has(p.slug)) errors.push(`${p.slug}: duplicate slug`);
  slugs.add(p.slug);
  for (const k of ["title", "school", "level", "qualification", "summary", "sourceUrl", "retrieved", "verificationStatus"]) if (!p[k]) errors.push(`${p.slug}: missing ${k}`);
  if (!p.entryRequirements.length || !p.entryRoutes.length) errors.push(`${p.slug}: missing entry information`);
  if (!["business", "technology", "language"].includes(p.school)) errors.push(`${p.slug}: unknown school`);
  if (!["othm", "higher-diploma", "bachelor"].includes(p.level)) errors.push(`${p.slug}: unknown level`);
}
for (const f of ["news.json", "events.json", "faq.json"]) {
  const ids = read(f).map((x) => x.id);
  if (new Set(ids).size !== ids.length) errors.push(`${f}: duplicate id`);
}
for (const t of read("testimonials.json")) if (!["granted", "pending", "refused"].includes(t.permissionStatus)) errors.push(`testimonial ${t.id}: permissionStatus required`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Content OK: ${files.length} programs, ${read("news.json").length} news, ${read("events.json").length} events, ${read("faq.json").length} questions.`);
