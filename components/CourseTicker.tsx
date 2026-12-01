"use client";
import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * A slanted ribbon of course names that drifts sideways. It can be paused, stops under the pointer or keyboard
 * focus, and stands still as a scrollable row for visitors who ask for reduced motion.
 */
export function CourseTicker({ courses }: { courses: { slug: string; title: string }[] }) {
  const [paused, setPaused] = useState(false);
  const row = (copy: boolean) => (
    <ul className={`ticker-row ${copy ? "ticker-copy" : ""}`} aria-hidden={copy || undefined}>
      {courses.map((c) => (
        <li key={c.slug}><Link href={`/programs/${c.slug}`} tabIndex={copy ? -1 : undefined} className="whitespace-nowrap py-2 font-display font-bold hover:underline">{c.title}</Link></li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Course names" className="ticker on-dark relative bg-accent text-white" data-paused={paused || undefined}>
      <div className="ticker-view" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) e.currentTarget.scrollLeft = 0; }}>
        <div className="ticker-track">{row(false)}{row(true)}</div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className="ticker-button">
        {paused ? <Play aria-hidden size={16} /> : <Pause aria-hidden size={16} />}<span className="sr-only">{paused ? "Play moving course names" : "Pause moving course names"}</span>
      </button>
    </section>
  );
}
