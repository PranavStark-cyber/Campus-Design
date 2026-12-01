"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { levels, routes, schools } from "@/lib/taxonomy";
import type { ProgramListing } from "@/lib/types";
import { ProgramRows } from "./ProgramRows";

export function filterPrograms(items: ProgramListing[], f: { q: string; school: string; level: string; from: string }) {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((p) =>
    (!f.school || p.school === f.school) && (!f.level || p.level === f.level) &&
    (!f.from || p.entryRoutes.some((r) => r.from === f.from)) && words.every((w) => p.searchText.includes(w)));
}

export function ProgramExplorer({ programs }: { programs: ProgramListing[] }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const get = (k: string, allowed: string[]) => (allowed.includes(params.get(k) ?? "") ? params.get(k)! : "");
  const school = get("school", schools.map((s) => s.id));
  const level = get("level", levels.map((s) => s.id));
  const from = get("from", routes.map((s) => s.id));
  const urlQ = params.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  useEffect(() => setQ(urlQ), [urlQ]);

  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params.toString());
    if (q) next.set("q", q); else next.delete("q");
    if (v) next.set(k, v); else next.delete(k);
    router.replace(next.size ? `${path}?${next}` : path, { scroll: false });
  };
  // The search term is mirrored into the address without a navigation, so typing stays instant.
  const search = (v: string) => {
    setQ(v);
    const next = new URLSearchParams(window.location.search);
    if (v) next.set("q", v); else next.delete("q");
    window.history.replaceState(null, "", next.size ? `${path}?${next}` : path);
  };

  const results = filterPrograms(programs, { q, school, level, from });
  const filtered = Boolean(q || school || level || from);

  return (
    <div className="wrap section !pt-8">
      <form id="search" role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-4 rounded-xl bg-mist p-4 sm:p-6 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="block">
          <span className="label">Search programs</span>
          <span className="relative block">
            <Search aria-hidden size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input type="search" value={q} onChange={(e) => search(e.target.value)} placeholder="Subject or module" className="field !pl-10" />
          </span>
        </label>
        {([["school", "Subject area", school, schools], ["level", "Qualification", level, levels], ["from", "What you have completed", from, routes.map((r) => ({ id: r.id, name: r.label }))]] as const).map(([key, label, value, options]) => (
          <label key={key} className="block">
            <span className="label">{label}</span>
            <select className="field" value={value} onChange={(e) => set(key, e.target.value)}>
              <option value="">Any</option>
              {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          </label>
        ))}
      </form>
      <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="font-semibold">{results.length} {results.length === 1 ? "program" : "programs"}{filtered ? ` of ${programs.length}` : ""}</p>
        {filtered && <button type="button" className="link cursor-pointer" onClick={() => { setQ(""); router.replace(path, { scroll: false }); }}>Clear search and filters</button>}
      </div>
      {from && results.length > 0 && (
        <p className="mb-4 max-w-2xl">These programs list your qualification as an entry route. Some also require a foundation course or have age conditions, so check each page.</p>
      )}
      {results.length > 0 ? (
        schools.filter((s) => results.some((p) => p.school === s.id)).map((s) => (
          <section key={s.id} aria-labelledby={`school-${s.id}`} className="mt-10 first-of-type:mt-4">
            <h2 id={`school-${s.id}`} className="mb-4 !text-3xl">{s.name}</h2>
            <ProgramRows items={results.filter((p) => p.school === s.id)} />
          </section>
        ))
      ) : (
        <div className="border border-line p-8">
          <h2 className="!text-2xl">No listed program matches</h2>
          <p className="mt-2">Try a broader word or clear a filter. If you cannot find your subject, <a className="link" href="/contact">ask admissions</a> what is currently open.</p>
        </div>
      )}
    </div>
  );
}
