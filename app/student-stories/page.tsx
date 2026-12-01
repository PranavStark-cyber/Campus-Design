import Image from "next/image";
import Link from "next/link";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { PageHeader } from "@/components/PageHeader";
import { ReviewNote } from "@/components/ReviewNote";
import { testimonials } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Student stories", "Experiences, achievements and graduate journeys from Nova 782 Campus students, published with their permission.", "/student-stories");

export default function Stories() {
  return (
    <>
      <PageHeader title="Student stories" intro="Experiences, achievements and graduate journeys, in students’ own words." crumbs={[["Student stories", "/student-stories"]]} />
      <div className="wrap section"><div className="max-w-4xl">
        {testimonials.length > 0 ? testimonials.map((t) => (
          <figure key={t.id} className="mb-12 border-t-2 border-ink pt-6">
            {t.image && <Image src={t.image} alt={t.studentName} width={640} height={480} className="mb-5 h-auto w-full max-w-sm" />}
            <blockquote className="text-2xl">{t.testimonial}</blockquote>
            <figcaption className="mt-4 font-semibold">{t.studentName}, {t.program}</figcaption>
          </figure>
        )) : (
          <>
            <h2>No stories published yet</h2>
            <p className="lede mt-4">We will publish a story only when a real student or graduate has written it and agreed to share it.</p>
            <ReviewNote className="mt-5">No testimonials were found on the official website. Add approved entries to content/testimonials.json with permissionStatus “granted”.</ReviewNote>
          </>
        )}
        <section aria-labelledby="share" className="mt-12 bg-mist p-7">
          <h2 id="share" className="!text-3xl">Share your story</h2>
          <p className="mt-3">Tell us what you studied, what helped, and what you are doing now. We will ask your permission before publishing your words, name or photograph, and you can withdraw it later.</p>
          <p className="mt-5"><Link href="/contact" className="btn btn-solid">Write to us</Link></p>
        </section>
      </div></div>
      <AdmissionsBand />
    </>
  );
}
