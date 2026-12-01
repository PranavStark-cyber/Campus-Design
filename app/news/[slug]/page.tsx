import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { formatDate, news } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => news.map((n) => ({ slug: n.slug }));
const find = async (params: Promise<{ slug: string }>) => { const { slug } = await params; return news.find((n) => n.slug === slug); };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const n = await find(params);
  return n ? pageMeta(n.title, n.summary, `/news/${n.slug}`) : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const n = await find(params);
  if (!n) notFound();
  const others = news.filter((o) => o.id !== n.id).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "NewsArticle", headline: n.title, datePublished: n.date, mainEntityOfPage: `${siteUrl}/news/${n.slug}`, publisher: { "@type": "EducationalOrganization", name: "Nova 782 Campus" } }} />
      <PageHeader title={n.title} crumbs={[["News and events", "/news"], [n.title, `/news/${n.slug}`]]}>
        <p className="mt-5"><time dateTime={n.date}>{formatDate(n.date)}</time>. {n.category}</p>
      </PageHeader>
      <article className="wrap section">
        <div className="max-w-2xl">
          {n.image && <Image src={n.image} alt="" width={1200} height={800} className="mb-8 h-auto w-full" />}
          {n.content.map((c) => <p key={c} className="mb-5 text-[1.15rem]">{c}</p>)}
          <p className="mt-8"><Link href="/programs" className="link ui font-semibold">See current program listings</Link></p>
          {others.length > 0 && (
            <nav aria-label="More news" className="mt-12 border-t border-line pt-6">
              <h2 className="!text-2xl">More news</h2>
              <ul className="mt-3">{others.map((o) => <li key={o.id} className="py-1.5"><Link href={`/news/${o.slug}`} className="link">{o.title}</Link></li>)}</ul>
            </nav>
          )}
        </div>
      </article>
    </>
  );
}
