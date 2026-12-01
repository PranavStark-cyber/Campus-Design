import Link from "next/link";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { ReviewNote } from "@/components/ReviewNote";
import { events, facilities, formatDate } from "@/lib/content";
import { getGallery } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { canShow, reviewMode } from "@/lib/site";

export const metadata = pageMeta("Campus life", "Events, celebrations and facilities at Nova 782 Campus in Meridian City, including orientation, convocation, Thai Pongal and Vaani Vizha.", "/campus-life");

export default function CampusLife() {
  const albums = Object.fromEntries(events.map((e) => [e.gallery, e.title]));
  const images = getGallery(albums);
  return (
    <>
      <PageHeader title="Campus life" intro="Beyond the classroom: orientation, graduation and the celebrations that bring the campus together." crumbs={[["Campus life", "/campus-life"]]} />
      <div className="wrap pt-10"><Photo slot="campus-life" art="group" aspect="aspect-[21/9]" /></div>

      <section aria-labelledby="events" className="wrap section">
        <h2 id="events">Events and celebrations</h2>
        <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
          {events.map((e) => (
            <li key={e.id} className="border-t-2 border-ink pb-8 pt-4">
              <p className="text-muted"><time dateTime={e.date ?? undefined}>{formatDate(e.date)}</time>. {e.category}</p>
              <h3 className="mt-1 !text-2xl">{e.title}</h3>
              <p className="mt-1.5">{e.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {(images.length > 0 || reviewMode) && (
        <section aria-labelledby="gallery" className="wrap pb-16">
          <h2 id="gallery" className="mb-6">Photographs</h2>
          {images.length > 0 ? <Gallery images={images} albums={albums} /> : (
            <ReviewNote>No approved photographs yet. Add files to <span className="break-all">public/media/gallery/&lt;album&gt;/</span> (albums: {Object.keys(albums).join(", ")}) and the gallery appears.</ReviewNote>
          )}
        </section>
      )}

      {canShow("facilities") && (
        <section aria-labelledby="facilities" className="section bg-mist">
          <div className="wrap">
            <h2 id="facilities">Facilities</h2>
            <ul className="mt-8 border-t border-ink">{facilities.map((f) => <li key={f.id} className="border-b border-line py-4 text-2xl font-semibold">{f.name}</li>)}</ul>
            <p className="mt-5">Visit the campus to see what is available for your course. <Link href="/contact" className="link">Arrange a visit</Link>.</p>
            <ReviewNote className="mt-5">Listed on the current homepage. Confirm each facility exists on site today, and whether any are shared or off campus.</ReviewNote>
          </div>
        </section>
      )}

      <section aria-labelledby="sa" className="wrap section">
        <h2 id="sa" className="!text-3xl">Student achievements</h2>
        <p className="mt-3 max-w-2xl">Achievements are published with the student’s permission. <Link href="/student-stories" className="link">Tell us about yours</Link>.</p>
      </section>
      <AdmissionsBand />
    </>
  );
}
