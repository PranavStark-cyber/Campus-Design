import { NewsList, type Entry } from "@/components/NewsList";
import { PageHeader } from "@/components/PageHeader";
import { ReviewNote } from "@/components/ReviewNote";
import { news } from "@/lib/content";
import { eventEntries, newsEntries } from "@/lib/entries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("News and events", "Announcements, academic activities and events from Nova 782 Campus in Meridian City.", "/news");

export default function News() {
  const entries: Entry[] = [...newsEntries(), ...eventEntries()].sort((x, y) => y.date.localeCompare(x.date));
  const featured = news[0];
  return (
    <>
      <PageHeader title="News and events" intro="Announcements and campus occasions, newest first. Check the date on each item." crumbs={[["News and events", "/news"]]}>
        {featured && <p className="mt-6"><a href={`/news/${featured.slug}`} className="text-lg font-semibold text-blush underline underline-offset-4">Featured: {featured.title}</a></p>}
      </PageHeader>
      <div className="wrap section">
        <ReviewNote className="mb-8">The current website also contains test entries and suspicious uploads, which were excluded. No upcoming events were found.</ReviewNote>
        <NewsList entries={entries} />
      </div>
    </>
  );
}
