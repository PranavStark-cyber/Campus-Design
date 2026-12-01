import { AdmissionsBand } from "@/components/AdmissionsBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { faqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Questions and answers", "Answers about Nova 782 Campus courses, entry requirements, intakes, duration, fees, qualifications and contact details.", "/faq");

export default function FaqPage() {
  const categories = [...new Set(faqs.map((f) => f.category))];
  const id = (c: string) => c.toLowerCase().replace(/\W+/g, "-");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
      <PageHeader title="Questions and answers" intro="Based on information the campus has published. Where something is not published, we say so." crumbs={[["Questions and answers", "/faq"]]} />
      <div className="wrap section grid gap-10 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="Question topics" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:block">{categories.map((c) => <li key={c}><a href={`#${id(c)}`} className="link inline-block py-1">{c}</a></li>)}</ul>
        </nav>
        <div className="max-w-3xl">
          {categories.map((c) => (
            <section key={c} id={id(c)} aria-labelledby={`${id(c)}-h`} className="mb-10">
              <h2 id={`${id(c)}-h`} className="mb-3 !text-3xl">{c}</h2>
              {faqs.filter((f) => f.category === c).map((f) => (
                <details key={f.id} className="border-t border-line last:border-b"><summary className="cursor-pointer py-4 text-xl font-semibold">{f.question}</summary><p className="pb-5">{f.answer}</p></details>
              ))}
            </section>
          ))}
        </div>
      </div>
      <AdmissionsBand />
    </>
  );
}
