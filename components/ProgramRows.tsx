import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { levelName } from "@/lib/taxonomy";
import type { ProgramListing } from "@/lib/types";
import { schoolIcons } from "./icons";
import { cardArt, StudentArt } from "./StudentArt";

/** Program discovery cards. The whole card is clickable through its title link. */
export function ProgramRows({ items, showSummary = true, heading = "h3" }: { items: ProgramListing[]; showSummary?: boolean; heading?: "h3" | "h4" }) {
  const H = heading;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, index) => {
        const Icon = schoolIcons[p.school];
        return (
          <li key={p.slug} data-reveal style={{ "--delay": `${(index % 3) * 0.09}s`, "--i": Math.min(index, 6) } as React.CSSProperties} className="card group relative flex flex-col transition-colors hover:border-brand has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand">
            <div className="card-picture relative h-36 overflow-hidden bg-brand">
              {p.image ? <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: p.imageFocus }} /> : (
                <StudentArt art={cardArt(index)} className="bottom-0 right-0 h-[95%] w-full" />
              )}
              {p.illustrative && <span className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-0.5 text-[0.72rem] text-white">Illustrative image</span>}
            </div>
            <div className="flex grow flex-col px-5 pb-5">
              <span aria-hidden className="tile-flip relative z-10 -mt-6 grid h-12 w-12 place-items-center rounded-lg border-4 border-white bg-accent text-white"><Icon size={20} /></span>
              <p className="mt-3 text-[0.9rem] font-semibold text-muted">{levelName(p.level)} · {p.duration ?? "Duration: ask admissions"}</p>
              <H className="mt-1.5 !text-[1.12rem]">
                <Link href={`/programs/${p.slug}`} className="text-ink outline-none after:absolute after:inset-0 group-hover:text-brand">{p.title}</Link>
              </H>
              {showSummary && <p className="mt-2 text-[0.98rem] text-muted">{p.summary}</p>}
              {p.institutionLabel && <p className="mt-2 text-[0.9rem] text-muted">{p.institutionLabel}</p>}
              <p aria-hidden className="mt-auto flex items-center gap-1.5 pt-4 font-semibold text-accent">View program<ArrowRight size={17} /></p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
