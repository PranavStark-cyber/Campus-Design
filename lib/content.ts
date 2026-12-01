import records from "@/content/programs";
import institutionData from "@/content/institution.json";
import newsData from "@/content/news.json";
import eventsData from "@/content/events.json";
import faqData from "@/content/faq.json";
import leadershipData from "@/content/leadership.json";
import staffData from "@/content/staff.json";
import testimonialData from "@/content/testimonials.json";
import partnersData from "@/content/partners.json";
import facilitiesData from "@/content/facilities.json";
import { canShow } from "./site";
import { levelName, schoolName } from "./taxonomy";
import type { EventItem, Faq, NewsItem, Person, Program, ProgramListing, Testimonial } from "./types";

export const institution = institutionData;
export const programs = records as unknown as Program[];
export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);

export const awardingBody = (p: Program) => (canShow("awardingBodies") ? p.awardingInstitution : null);
export const universityProgram = (p: Program) => (canShow("awardingBodies") ? p.universityProgram : null);
export const institutionLabel = (p: Program) => {
  const award = awardingBody(p), university = universityProgram(p);
  return award ? `Awarding body: ${award}` : university ? `${university} program` : null;
};

export const programListings = (): ProgramListing[] =>
  programs.map((p) => ({
    slug: p.slug, title: p.title, school: p.school, level: p.level, summary: p.summary,
    duration: p.duration, entryRoutes: p.entryRoutes, institutionLabel: institutionLabel(p),
    searchText: [p.title, p.summary, schoolName(p.school), levelName(p.level), institutionLabel(p) ?? "", ...p.modules.map((m) => m.title)]
      .join(" ").toLowerCase(),
  }));

export const news = (newsData as NewsItem[]).filter((n) => n.status === "published").sort((a, b) => b.date.localeCompare(a.date));
export const events = (eventsData as EventItem[]).filter((e) => e.status !== "draft");
export const faqs = faqData as Faq[];
export const leadership = leadershipData as Person[];
export const staff = (staffData as Person[]).filter((s) => s.status === "approved");
export const testimonials = (testimonialData as Testimonial[]).filter((t) => t.permissionStatus === "granted");
export const partners = partnersData;
export const facilities = facilitiesData;

export function formatDate(date: string | null) {
  if (!date) return "Date not published";
  if (/^\d{4}$/.test(date)) return date;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}
