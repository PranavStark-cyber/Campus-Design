import Link from "next/link";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { PageHeader } from "@/components/PageHeader";
import { ReviewNote } from "@/components/ReviewNote";
import { partners } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { canShow } from "@/lib/site";

export const metadata = pageMeta("Academic partners and qualifications", "Universities and awarding organisations connected with Nova 782 Campus courses in Meridian City, and what to check before you enrol.", "/partners");

export default function Partners() {
  return (
    <>
      <PageHeader title="Academic partners and qualifications" intro="Know who awards your qualification before you enrol." crumbs={[["Academic partners", "/partners"]]} />
      <div className="wrap section">
        {canShow("partners") ? (
          <>
            <ReviewNote className="mb-8">Partner names come from the current website. Confirm each agreement is current, its exact scope, and permission to use each name and logo. A TVEC approval badge also appears there; send the registration number and validity before it is shown.</ReviewNote>
            <ul className="border-t-2 border-ink">
              {partners.map((p) => (
                <li key={p.id} className="grid gap-x-10 gap-y-1 border-b border-line py-6 md:grid-cols-[20rem_1fr]">
                  <div><h2 className="!text-2xl">{p.name}</h2><p className="text-muted">{p.type}{p.country && `, ${p.country}`}</p></div>
                  <div><p>{p.note}</p>{p.url && <p className="mt-2"><a href={p.url} target="_blank" rel="noopener noreferrer" className="link ui">Visit the {p.name} website<span className="sr-only"> (opens in a new tab)</span></a></p>}</div>
                </li>
              ))}
            </ul>
          </>
        ) : <p className="lede">Partner details are being confirmed. <Link href="/contact" className="link">Ask admissions</Link> who awards the course you are interested in.</p>}
        <section aria-labelledby="check" className="mt-12 max-w-3xl">
          <h2 id="check" className="!text-3xl">Before you enrol, ask</h2>
          <ul className="prose-list mt-4">
            <li>Which organisation awards this qualification?</li>
            <li>Is the agreement between that organisation and Nova 782 Campus current for my intake?</li>
            <li>What approval or recognition applies in Exampleland and wherever I plan to work or study next?</li>
            <li>Are there award, registration or examination fees in addition to tuition?</li>
          </ul>
        </section>
      </div>
      <AdmissionsBand />
    </>
  );
}
