"use client";
import { useState } from "react";
import { NewsCard, type Entry } from "./NewsCard";

export type { Entry };

export function NewsList({ entries }: { entries: Entry[] }) {
  const [category, setCategory] = useState("");
  const categories = [...new Set(entries.map((e) => e.category))].sort();
  const shown = category ? entries.filter((e) => e.category === category) : entries;
  return (
    <div>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {["", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}
            className="cursor-pointer rounded-lg border border-[#71809a] px-4 py-2 font-semibold aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white">{c || "All"}</button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} items shown</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((e, i) => <li key={e.id} data-reveal style={{ "--delay": `${(i % 3) * 0.09}s` } as React.CSSProperties}><NewsCard entry={e} heading="h2" /></li>)}
      </ul>
    </div>
  );
}
