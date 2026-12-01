import Link from "next/link";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { ReviewNote } from "@/components/ReviewNote";
import { institution, leadership, staff } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { canShow } from "@/lib/site";
import { schools } from "@/lib/taxonomy";

export const metadata = pageMeta("About Nova 782 Campus", "The history, vision, mission and approach of Nova 782 Campus, a private higher education institution in Meridian City founded by Dr. Rowan Vale.", "/about");

const Block = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-h`} className="grid gap-6 border-t border-line py-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
    <h2 id={`${id}-h`} className="!text-[2.1rem]">{title}</h2>
    <div className="max-w-2xl">{children}</div>
  </section>
);

export default function About() {
  return (
    <>
      <PageHeader title="About Nova 782 Campus" intro={institution.shortDescription} crumbs={[["About", "/about"]]} />
      <div className="wrap pt-10">
        <Photo slot="about-campus" art="row" aspect="aspect-[21/9]" className="mb-10" />
        <Block id="overview" title="Our institution">
          <p>Nova 782 Campus offers courses in Meridian City intended to be recognised locally and internationally, helping students pursue tertiary education they might otherwise miss. Confirm the recognition of your own course before you enrol.</p>
          <p className="mt-4">Full-time programs and weekend courses are offered. {institution.support}</p>
        </Block>
        <Block id="history" title="History">
          {institution.history.map((p) => <p key={p} className="mb-4">{p}</p>)}
          <ReviewNote>Please confirm the year of establishment. It is not stated on the official website, so none is shown.</ReviewNote>
        </Block>
        <Block id="vision" title="Vision and mission">
          <h3>Vision</h3><p className="lede mt-2 text-brand">{institution.vision}.</p>
          <h3 className="mt-8">Mission</h3><p className="lede mt-2 text-brand">{institution.mission}.</p>
          <ReviewNote className="mt-6">No formal list of core values is published. Send the approved values to add them here.</ReviewNote>
        </Block>
        <Block id="approach" title="Educational approach">
          <dl>
            {institution.commitments.filter((c) => c.title !== "University collaboration" || canShow("partners")).map((c) => (
              <div key={c.title} className="mb-5"><dt className="text-xl font-semibold">{c.title}</dt><dd>{c.text}</dd></div>
            ))}
          </dl>
        </Block>
        <Block id="opportunities" title="Academic opportunities">
          <ul className="prose-list">{schools.map((s) => <li key={s.id}><Link href={`/programs?school=${s.id}`} className="link">{s.name}</Link>: {s.intro}</li>)}</ul>
          <ReviewNote className="mt-4">The current site also names Building Studies, Hotel Management, Postgraduate, Engineering, Biomedical Science, Law and Arts, but publishes no courses for them.</ReviewNote>
        </Block>
        <Block id="leadership" title="Leadership">
          {canShow("leadership") ? (
            <>
              <ul>{leadership.map((p) => (
                <li key={p.id} className="border-b border-line py-4 first:pt-0">
                  <h3>{p.name}</h3><p className="font-semibold text-muted">{p.position}</p>{p.biography && <p className="mt-1">{p.biography}</p>}
                </li>
              ))}</ul>
              <ReviewNote className="mt-4">Names and roles come from the current website and may date from 2021. Confirm who serves today and that each person agrees to be listed.</ReviewNote>
            </>
          ) : <p>Nova 782 Campus was founded by {institution.founder}. For governance enquiries, <Link href="/contact" className="link">contact the campus</Link>.</p>}
        </Block>
        <Block id="staff" title="Academic staff">
          {staff.length ? (
            <ul className="grid gap-6 sm:grid-cols-2">{staff.map((p) => <li key={p.id}><h3>{p.name}</h3><p>{p.position}</p>{p.biography && <p>{p.biography}</p>}</li>)}</ul>
          ) : <p>Lecturer profiles are not yet published. <Link href="/contact" className="link">Ask admissions</Link> who teaches the course you are interested in.</p>}
        </Block>
      </div>
      <AdmissionsBand />
    </>
  );
}
