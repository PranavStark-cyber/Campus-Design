import Link from "next/link";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { PageHeader } from "@/components/PageHeader";
import { ReviewNote } from "@/components/ReviewNote";
import { faqs, institution, programListings } from "@/lib/content";
import { admissionSteps } from "@/lib/admissions";
import { pageMeta } from "@/lib/seo";
import { levels } from "@/lib/taxonomy";

export const metadata = pageMeta("Admissions", "How to apply to Nova 782 Campus in Meridian City: choose a program, check entry requirements, contact admissions and enrol. Intakes listed for January, May and September.", "/admissions");

export default function Admissions() {
  const list = programListings();
  return (
    <>
      <PageHeader title="Admissions" intro="Course pages list intakes in January, May and September. Start with the course, then talk to admissions." crumbs={[["Admissions", "/admissions"]]}>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/contact?type=application" className="btn btn-accent">Start your application enquiry</Link><a href={`tel:${institution.phones[0].tel}`} className="btn btn-line">Call {institution.phones[0].display}</a></div>
      </PageHeader>

      <section aria-labelledby="steps" className="wrap section">
        <h2 id="steps">How to apply</h2>
        <ReviewNote className="mt-4">Nova 782 Campus does not publish its admissions process. These six steps are a proposal; please correct them.</ReviewNote>
        <ol className="mt-8 border-t border-line">
          {admissionSteps.map(({ title, text, link }, i) => (
            <li key={title} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-line py-6 md:grid-cols-[6rem_18rem_1fr]">
              <span aria-hidden className="row-span-2 text-5xl font-bold leading-none text-brand md:row-span-1">{i + 1}</span>
              <h3>{title}</h3>
              <div><p>{text}</p>{link && <p className="mt-2"><Link href={link[1]} className="link ui font-semibold">{link[0]}</Link></p>}</div>
            </li>
          ))}
        </ol>
      </section>

      <section id="requirements" aria-labelledby="req-h" className="section bg-mist">
        <div className="wrap">
          <h2 id="req-h">Entry requirements</h2>
          <p className="lede mt-3">Open a level to compare its courses.</p>
          <div className="mt-8">
            {levels.map((l) => (
              <details key={l.id} className="border-t border-ink bg-white last:border-b">
                <summary className="cursor-pointer px-5 py-4 text-xl font-semibold">{l.name}</summary>
                <ul className="px-5 pb-4">
                  {list.filter((p) => p.level === l.id).map((p) => (
                    <li key={p.slug} className="grid gap-2 border-t border-line py-3 md:grid-cols-2">
                      <Link href={`/programs/${p.slug}`} className="link ui font-semibold">{p.title}</Link>
                      <ul>{p.entryRoutes.map((r) => <li key={r.from}>{r.note}</li>)}</ul>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="documents" className="wrap section grid gap-10 md:grid-cols-2">
        <div>
          <h2 id="documents" className="!text-3xl">Documents</h2>
          <p className="mt-3">The campus has not published a list of required documents. Ask admissions before you apply, so you can bring the right certificates and identification.</p>
        </div>
        <div>
          <h2 className="!text-3xl">Intakes and fees</h2>
          <p className="mt-3">Course pages list January, May and September intakes. Fees are not published; admissions can give you the current figure and payment arrangements.</p>
        </div>
      </section>

      <section aria-labelledby="adm-faq" className="wrap pb-16">
        <h2 id="adm-faq" className="!text-3xl">Common questions</h2>
        <div className="mt-5 max-w-3xl">
          {faqs.filter((f) => ["al", "ol", "intakes", "fees", "progression"].includes(f.id)).map((f) => (
            <details key={f.id} className="border-t border-line last:border-b"><summary className="cursor-pointer py-4 text-lg font-semibold">{f.question}</summary><p className="pb-4">{f.answer}</p></details>
          ))}
        </div>
        <p className="mt-5"><Link href="/faq" className="link ui font-semibold">All questions and answers</Link></p>
      </section>
      <AdmissionsBand />
    </>
  );
}
