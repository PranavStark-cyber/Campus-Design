"use client";
import Link from "next/link";
import { useState } from "react";
import { levelName, routes } from "@/lib/taxonomy";
import type { ProgramListing, RouteId } from "@/lib/types";

/** Answers a school leaver's first question using only the published entry requirements. */
export function ProgramFinder({ programs }: { programs: ProgramListing[] }) {
  const [route, setRoute] = useState<RouteId>("al");
  const [chosen, setChosen] = useState(false);
  const matches = programs.filter((p) => p.entryRoutes.some((r) => r.from === route));
  return (
    <div className="rounded-xl border border-line bg-white p-5 text-ink shadow-lg sm:p-7">
      <form action="/programs" method="get">
        <fieldset>
          <legend className="font-display text-xl font-bold">What have you completed?</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {routes.map((r) => (
              <label key={r.id} className="cursor-pointer">
                <input type="radio" name="from" value={r.id} checked={route === r.id} onChange={() => { setRoute(r.id); setChosen(true); }} className="peer sr-only" />
                <span className="block rounded-lg border border-[#6d858a] px-3.5 py-1.5 font-medium peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">{r.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-5 border-b-2 border-ink pb-2 font-semibold" aria-live="polite">
          {matches.length} {matches.length === 1 ? "program lists" : "programs list"} this as an entry route
        </p>
        <ul key={route} className={`max-h-[17rem] overflow-y-auto ${chosen ? "deal" : ""}`} tabIndex={0} aria-label="Matching programs">
          {matches.map((p, n) => (
            <li key={p.slug} style={{ "--i": n } as React.CSSProperties} className="border-b border-line">
              <Link href={`/programs/${p.slug}`} className="block py-2.5 hover:bg-mist">
                <span className="block text-[1.08rem] font-semibold leading-tight text-brand">{p.title}</span>
                <span className="block text-[0.95rem] text-muted">{p.entryRoutes.find((r) => r.from === route)!.note}. {levelName(p.level)}.</span>
              </Link>
            </li>
          ))}
        </ul>
        <button type="submit" className="btn btn-solid mt-5 w-full">Compare these programs</button>
      </form>
    </div>
  );
}
