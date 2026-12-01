import type { MetadataRoute } from "next";
import { reviewMode, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (reviewMode) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
