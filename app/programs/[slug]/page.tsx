import Link from "next/link";
import { notFound } from "next/navigation";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { ProgramRows } from "@/components/ProgramRows";
import { ReviewNote } from "@/components/ReviewNote";
import { awardingBody, formatDate, getProgram, programListings, programs, universityProgram } from "@/lib/content";
import { withImages } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { canShow, siteUrl } from "@/lib/site";
import { levelName, schoolName } from "@/lib/taxonomy";

export const dynamicParams = false;
export const generateStaticParams = () => programs.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProgram((await params).slug);
  if (!p) return {};
  return pageMeta(p.title, `${p.summary} Study in Meridian City at Nova 782 Campus.`.slice(0, 160), `/programs/${p.slug}`);
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="border-t border-line py-9 first:border-0 first:pt-0"><h2 className="mb-4 !text-[1.85rem]">{title}</h2>{children}</section>
);

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProgram((await params).slug);
  if (!p) notFound();
  const award = awardingBody(p);
  const university = universityProgram(p);
  const related = withImages(programListings().filter((r) => r.school === p.school && r.slug !== p.slug).slice(0, 3));
  const facts: [string, string][] = [
    ["Qualification", p.qualification],
    ["Subject area", schoolName(p.school)],
    ["Duration", p.duration ?? "Ask admissions"],
    ["Study mode", p.studyMode ?? "Ask admissions about full-time and weekend options"],
    ...(university ? [["University program", `${university}, as described on the course page`] as [string, string]] : []),
    ["Awarding institution", award ?? "Ask admissions to confirm"],
    ...(p.credits ? [["Credits", String(p.credits)] as [string, string]] : []),
    ["Intakes", `${p.intakes.join(", ")}. Confirm the next opening.`],
    ["Fees", p.fees ?? "Not published. Ask admissions."],
  ];
  const hasCredits = p.modules.some((m) => m.credits !== null);
  const hasCodes = p.modules.some((m) => m.code !== null);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Course", name: p.title, description: p.summary, url: `${siteUrl}/programs/${p.slug}`,
        provider: { "@type": "EducationalOrganization", name: "Nova 782 Campus", url: siteUrl },
        ...(p.entryRequirements.length ? { coursePrerequisites: p.entryRequirements.join(" ") } : {}),
      }} />
      <PageHeader title={p.title} intro={p.summary} crumbs={[["Programs", "/programs"], [p.title, `/programs/${p.slug}`]]}>
        <p className="mt-6 font-semibold text-blush">{levelName(p.level)} in {schoolName(p.school)}</p>
      </PageHeader>

      <div className="wrap section grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <aside aria-label="Key facts" className="lg:order-2">
          <div className="rounded-xl border-t-[6px] border-accent bg-mist p-6 lg:sticky lg:top-28">
            <h2 className="!text-2xl">Key facts</h2>
            <dl className="mt-3">
              {facts.map(([k, v]) => <div key={k} className="border-b border-line py-2.5"><dt className="text-[0.95rem] text-muted">{k}</dt><dd className="font-semibold leading-snug">{v}</dd></div>)}
            </dl>
            <Link href={`/contact?type=application&program=${p.slug}`} className="btn btn-solid mt-5 w-full">Apply for this program</Link>
            <Link href={`/contact?program=${p.slug}`} className="btn btn-line mt-3 w-full text-brand">Ask a question</Link>
          </div>
        </aside>

        <div className="max-w-3xl">
          <Photo slot={`school-${p.school}`} art="trio" className="mb-9" sizes="(min-width: 1024px) 50rem, 100vw" />
          <Section title="Overview">{p.overview.map((o) => <p key={o} className="mb-4 last:mb-0">{o}</p>)}</Section>
          {p.aims.length > 0 && <Section title="Program aims"><ul className="prose-list">{p.aims.map((a) => <li key={a}>{a}</li>)}</ul></Section>}
          <Section title="Entry requirements">
            <ul className="prose-list">{p.entryRequirements.map((r) => <li key={r}>{r}</li>)}</ul>
            <p className="mt-4">Admissions makes the final decision on eligibility.</p>
          </Section>
          <Section title="Curriculum">
            {p.modules.length === 0 ? (
              <p>The module list for this program is not yet published. <Link href={`/contact?program=${p.slug}`} className="link">Request the curriculum</Link>.</p>
            ) : (
              <>
                {p.modulesNote && <p className="mb-4">{p.modulesNote}</p>}
                {hasCodes || hasCredits ? (
                  <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Module table">
                    <table className="w-full text-left text-[0.93rem] sm:text-base">
                      <thead><tr className="border-b-2 border-ink">{hasCodes && <th scope="col" className="py-2 pr-2 sm:pr-4">Code</th>}<th scope="col" className="py-2 pr-2 sm:pr-4">Module</th>{hasCredits && <th scope="col" className="py-2 text-right">Credits</th>}</tr></thead>
                      <tbody>{p.modules.map((m) => (
                        <tr key={m.title} className="border-b border-line">{hasCodes && <td className="whitespace-nowrap py-2.5 pr-2 text-muted sm:pr-4">{m.code}</td>}<td className="py-2.5 pr-2 sm:pr-4">{m.title}</td>{hasCredits && <td className="py-2.5 text-right">{m.credits}</td>}</tr>
                      ))}</tbody>
                    </table>
                  </div>
                ) : (
                  <ul className="columns-1 gap-8 sm:columns-2">{p.modules.map((m) => <li key={m.title} className="break-inside-avoid border-b border-line py-2">{m.title}</li>)}</ul>
                )}
              </>
            )}
          </Section>
          {p.careerOpportunities.length > 0 && (
            <Section title="Career directions">
              <p className="mb-3">Roles the course information names as possible directions. Employment is not guaranteed, and some roles need further qualifications or experience.</p>
              <ul className="prose-list sm:columns-2">{p.careerOpportunities.map((c) => <li key={c}>{c}</li>)}</ul>
            </Section>
          )}
          <Section title="Further study">
            {p.levelComparison && canShow("awardingBodies") && <p className="mb-3">{p.levelComparison}</p>}
            <p>Progression to another qualification is not automatic. Ask admissions, and the institution you hope to move to, what they will accept.</p>
          </Section>
          <ReviewNote>
            <span>Captured {formatDate(p.retrieved)} from <span className="break-all">{p.sourceUrl}</span>. Confirm that the course is open.</span>
            {p.reviewNotes.length > 0 && <ul className="prose-list">{p.reviewNotes.map((n) => <li key={n}>{n}</li>)}</ul>}
          </ReviewNote>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="wrap pb-16">
          <h2 id="related" className="mb-5 !text-3xl">Related programs</h2>
          <ProgramRows items={related} showSummary={false} />
        </section>
      )}
      <AdmissionsBand program={p.slug} />
    </>
  );
}
