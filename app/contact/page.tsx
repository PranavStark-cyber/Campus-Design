import { InquiryForm } from "@/components/InquiryForm";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHeader } from "@/components/PageHeader";
import { ReviewNote } from "@/components/ReviewNote";
import { institution, programs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact admissions", "Contact Nova 782 Campus, 55 Meridian Avenue, Meridian City. Telephone (555) 782-0101 or send a course enquiry.", "/contact");

export default async function Contact({ searchParams }: { searchParams: Promise<{ type?: string; program?: string }> }) {
  const query = await searchParams;
  const a = institution.address;
  const options = programs.map((p) => ({ slug: p.slug, title: p.title }));
  return (
    <>
      <PageHeader title="Contact Nova 782 Campus" intro="Ask about courses, entry requirements, fees and intakes." crumbs={[["Contact", "/contact"]]} />
      <div className="wrap section grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div>
          <ReviewNote className="mb-6">The form delivers only after an email server or webhook is configured. Until then it tells visitors their message was not sent. See the deployment guide.</ReviewNote>
          <InquiryForm programs={options} email={institution.email} application={query.type === "application"}
            wanted={options.some((o) => o.slug === query.program) ? query.program! : ""} />
          <noscript><p className="mt-4">This form needs JavaScript to send. Email <a href={`mailto:${institution.email}`}>{institution.email}</a> or telephone the campus.</p></noscript>
        </div>
        <aside aria-label="Contact details" className="lg:order-last">
          <h2 className="!text-2xl">Visit</h2>
          <address className="mt-2 text-lg not-italic">{a.street}<br />{a.city}, {a.country}</address>
          <h2 className="mt-8 !text-2xl">Telephone</h2>
          <ul className="mt-2 text-lg">{institution.phones.map((p) => <li key={p.tel}><a className="link" href={`tel:${p.tel}`}>{p.display}</a></li>)}</ul>
          <h2 className="mt-8 !text-2xl">Email</h2>
          <p className="mt-2 text-lg"><a className="link break-all" href={`mailto:${institution.email}`}>{institution.email}</a></p>
          <h2 className="mt-8 !text-2xl">Follow</h2>
          <ul className="mt-2 text-lg">{institution.social.map((s) => <li key={s.name}><a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.name}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
          <ReviewNote className="mt-6">Confirm the numbers, email address and office hours. The current site also links a WhatsApp short link, which is withheld until you confirm the number.</ReviewNote>
        </aside>
      </div>
      <section aria-labelledby="map" className="wrap pb-16"><h2 id="map" className="mb-5 !text-3xl">Find the campus</h2><MapEmbed embed={institution.map.embed} link={institution.map.link} /></section>
    </>
  );
}
