"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { levels } from "@/lib/taxonomy";
import type { ProgramListing } from "@/lib/types";
import { ProgramRows } from "./ProgramRows";

/** Homepage preview of courses by qualification level. */
export function ProgramTabs({ programs, featured }: { programs: ProgramListing[]; featured: string[] }) {
  const [level, setLevel] = useState("");
  const [chosen, setChosen] = useState(false); // cards are dealt in only after a tab is picked
  const shown = level ? programs.filter((p) => p.level === level) : featured.flatMap((s) => programs.filter((p) => p.slug === s));
  const tabs = [{ id: "", name: "Featured" }, ...[...levels].reverse()];
  return (
    <div>
      <div role="group" aria-label="Show programs by qualification" className="flex flex-wrap gap-2 rounded-xl bg-mist p-2">
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-pressed={level === t.id} onClick={() => { setLevel(t.id); setChosen(true); }}
            className="grow cursor-pointer rounded-lg px-4 py-2.5 font-semibold text-ink hover:bg-white aria-pressed:bg-accent aria-pressed:text-white">{t.name}</button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} programs shown</p>
      <div key={level} className={chosen ? "deal-grid mt-7" : "mt-7"}><ProgramRows items={shown} showSummary={false} /></div>
      <p className="mt-8 text-center">
        <Link href={level ? `/programs?level=${level}` : "/programs"} className="btn btn-solid">
          {level ? "Search this level" : `View all ${programs.length} programs`}<ArrowRight aria-hidden size={17} />
        </Link>
      </p>
    </div>
  );
}
