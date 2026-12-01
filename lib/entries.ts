import "server-only";
import type { Entry } from "@/components/NewsCard";
import { events, formatDate, news } from "./content";
import { optionalImage } from "./media";

export const newsEntries = (): Entry[] => news.map((n) => ({
  id: n.id, title: n.title, summary: n.summary, category: n.category, date: n.date, dateLabel: formatDate(n.date),
  href: `/news/${n.slug}`, kind: "News", image: optionalImage(n.image),
}));
export const eventEntries = (): Entry[] => events.map((e) => ({
  id: e.id, title: e.title, summary: e.description, category: e.category, date: e.date ?? "", dateLabel: formatDate(e.date),
  href: null, kind: "Event", image: optionalImage(`media/events/${e.id}.webp`),
}));
