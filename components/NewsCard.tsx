import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface Entry {
  id: string; title: string; summary: string; category: string; date: string; dateLabel: string;
  href: string | null; kind: "News" | "Event"; image?: string | null;
}

export function NewsCard({ entry: e, heading = "h3" }: { entry: Entry; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <article className="card relative flex h-full flex-col">
      <div className="relative h-44 overflow-hidden bg-brand">
        {e.image ? <Image src={e.image} alt="" fill sizes="(min-width: 1024px) 24rem, 100vw" className="object-cover" /> : (
          <>
            <span aria-hidden className="absolute -bottom-2 -top-2 right-[18%] w-[30%] -skew-x-12 bg-[#012f68]" />
            <span aria-hidden className="absolute -bottom-2 -top-2 right-[8%] w-[5%] -skew-x-12 bg-accent" />
          </>
        )}
        <span className="absolute bottom-3 left-3 rounded-md bg-white px-3 py-1 text-[0.85rem] font-bold text-brand">{e.category}</span>
      </div>
      <div className="flex grow flex-col p-5">
        <p className="text-[0.9rem] font-semibold text-muted"><time dateTime={e.date || undefined}>{e.dateLabel}</time> · {e.kind}</p>
        <H className="mt-2 !text-[1.15rem]">
          {e.href ? <Link href={e.href} className="after:absolute after:inset-0 hover:text-brand">{e.title}</Link> : e.title}
        </H>
        <p className="mt-2 text-[0.98rem] text-muted">{e.summary}</p>
        {e.href && <p aria-hidden className="mt-auto flex items-center gap-1.5 pt-4 font-semibold text-accent">Read more<ArrowRight size={17} /></p>}
      </div>
    </article>
  );
}
