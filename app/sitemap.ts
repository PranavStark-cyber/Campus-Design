import type { MetadataRoute } from "next";
import { news, programs } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/programs", "/admissions", "/partners", "/campus-life", "/student-stories", "/news", "/contact", "/faq", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p || "/"}` })),
    ...programs.map((p) => ({ url: `${siteUrl}/programs/${p.slug}`, lastModified: p.retrieved })),
    ...news.map((n) => ({ url: `${siteUrl}/news/${n.slug}`, lastModified: n.date })),
  ];
}
