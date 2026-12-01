import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getMedia } from "@/lib/media";
import { schools } from "@/lib/taxonomy";
import type { ProgramListing } from "@/lib/types";
import { schoolIcons } from "./icons";

/**
 * One picture panel per subject area. With a mouse or keyboard on a wide screen, the panel in use opens to list
 * its courses; tablets and touch screens show every list, and phones show a compact tappable panel.
 */
export function SubjectPanels({ programs }: { programs: ProgramListing[] }) {
  return (
    <ul className="panels">
      {schools.map((s, n) => {
        const Icon = schoolIcons[s.id];
        const m = getMedia(`school-${s.id}`);
        const courses = programs.filter((p) => p.school === s.id);
        return (
          <li key={s.id} data-reveal="zoom" style={{ "--delay": `${n * 0.12}s` } as React.CSSProperties} className="panel on-dark relative isolate flex min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-navy text-white">
            {m.exists && <Image src={m.src} alt={m.nova782Photo ? m.alt : `Illustrative image: ${m.illustrationAlt}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="panel-picture -z-20 object-cover" style={{ objectPosition: m.focus }} />}
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy from-30% via-navy/70 via-50% to-transparent to-80%" />
            {m.exists && !m.nova782Photo && <span className="absolute right-3 top-3 rounded bg-black/75 px-2 py-0.5 text-[0.72rem]">Illustrative image</span>}
            <div className="p-5 pt-40 sm:p-6 sm:pt-44">
              <span aria-hidden className="mb-4 grid h-12 w-12 -skew-x-12 place-items-center rounded bg-accent"><Icon size={22} className="skew-x-12" /></span>
              <h3 className="!text-[1.4rem] [text-shadow:0_1px_10px_rgb(2_36_77/.8)]"><Link href={`/programs?school=${s.id}`} className="hover:underline max-sm:after:absolute max-sm:after:inset-0">{s.name}</Link></h3>
              <p className="mt-1 flex items-center gap-1.5 text-white/95 [text-shadow:0_1px_8px_rgb(2_36_77/.9)]">{courses.length} programs<ArrowRight aria-hidden size={16} className="sm:hidden" /></p>
              <div className="panel-more">
                <div>
                  <ul className="panel-list mt-4 border-t border-white/30">
                    {courses.map((p) => (
                      <li key={p.slug} className="border-b border-white/20">
                        <Link href={`/programs/${p.slug}`} className="group flex items-center justify-between gap-3 py-2 text-[0.98rem] leading-snug">
                          <span className="group-hover:underline">{p.title}</span><ArrowRight aria-hidden size={16} className="shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
