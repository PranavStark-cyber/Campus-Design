import Link from "next/link";
import { Backdrop } from "./Backdrop";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export function PageHeader({ title, intro, crumbs, children }: {
  title: string; intro?: string; crumbs: [string, string][]; children?: React.ReactNode;
}) {
  const trail: [string, string][] = [["Home", "/"], ...crumbs];
  return (
    <div className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <JsonLd data={breadcrumbLd(trail)} />
      <Backdrop slot="page-header" art="trio" priority opening="sweep"
        frame="inset-0 md:left-auto md:w-[52%]" focus="object-[75%_20%] md:object-[100%_20%]"
        shade="bg-navy/90 md:bg-transparent md:bg-linear-to-r md:from-navy md:via-navy/45 md:via-30% md:to-transparent md:to-65%"
        artClass="bottom-0 right-4 hidden h-[95%] w-[34%] md:block" />
      <div className="wrap pb-12 pt-6 md:min-h-[19rem] md:pb-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-x-2 text-[0.95rem] text-white/85">
            {trail.map(([name, href], i) => (
              <li key={href} className="flex gap-2">
                {i < trail.length - 1 ? <><Link href={href} className="underline">{name}</Link><span aria-hidden>/</span></> : <span aria-current="page">{name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="md:max-w-[62%]">
          <h1 className="enter-title mt-8">{title}</h1>
          {intro && <p className="enter lede mt-4 text-white/90 [--delay:.15s]">{intro}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
