import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Backdrop } from "./Backdrop";

export function AdmissionsBand({ program }: { program?: string }) {
  return (
    <section aria-labelledby="next-step" className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <Backdrop slot="home-cta" art="pair"
        frame="inset-x-0 bottom-0 h-64 md:inset-y-0 md:left-auto md:h-auto md:w-[56%]" focus="object-[100%_30%]"
        shade="bg-linear-to-b from-navy via-navy/10 via-40% to-transparent md:bg-linear-to-r md:via-navy/55 md:via-25% md:to-transparent md:to-55%"
        artClass="inset-x-4 bottom-0 h-52 w-[calc(100%-2rem)] md:left-auto md:right-4 md:h-[94%] md:w-[34%]" />
      <div className="wrap">
        <div className="pb-60 pt-12 md:flex md:min-h-[27rem] md:w-[58%] md:flex-col md:justify-center md:py-16">
          <h2 id="next-step">Your next step starts here</h2>
          <p className="mt-3 max-w-xl text-white/90">Tell admissions what you have completed and what you want to study. Ask about fees, documents and the next intake.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/programs" className="btn btn-accent">Explore programs<ArrowRight aria-hidden size={17} /></Link>
            <Link href={program ? `/contact?program=${program}` : "/contact"} className="btn btn-line">Contact admissions</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
