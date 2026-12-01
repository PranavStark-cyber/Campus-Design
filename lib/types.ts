export type SchoolId = "business" | "technology" | "language";
export type LevelId = "othm" | "higher-diploma" | "bachelor";
export type RouteId = "ol" | "al" | "l3" | "l4" | "experience";

export interface Program {
  slug: string;
  title: string;
  school: SchoolId;
  level: LevelId;
  qualification: string;
  duration: string | null;
  studyMode: string | null;
  awardingInstitution: string | null;
  /** University whose program the course page says this is, where no awarding body is named. */
  universityProgram: string | null;
  summary: string;
  overview: string[];
  aims: string[];
  entryRequirements: string[];
  entryRoutes: { from: RouteId; note: string }[];
  modules: { code: string | null; title: string; credits: number | null }[];
  modulesNote: string | null;
  credits: number | null;
  careerOpportunities: string[];
  levelComparison: string | null;
  fees: string | null;
  intakes: string[];
  image: string | null;
  sourceUrl: string;
  retrieved: string;
  verificationStatus: "verified" | "needs-confirmation";
  reviewNotes: string[];
}

/** The subset sent to the browser for search and the entry finder. */
export type ProgramListing = Pick<Program, "slug" | "title" | "school" | "level" | "summary" | "duration" | "entryRoutes"> & {
  institutionLabel: string | null;
  searchText: string;
  image?: string | null; illustrative?: boolean; imageFocus?: string;
};

export interface NewsItem {
  id: string; slug: string; title: string; date: string; category: string; summary: string;
  content: string[]; relatedPrograms: string[]; image: string | null;
  status: "published" | "draft"; sourceUrl: string | null;
}
export interface EventItem {
  id: string; title: string; date: string | null; category: string; description: string;
  location: string | null; gallery: string; status: "past" | "upcoming" | "draft"; sourceUrl: string | null;
}
export interface Person { id: string; name: string; position: string; biography: string | null; image: string | null; status: string }
export interface Testimonial {
  id: string; studentName: string; program: string; testimonial: string; image: string | null;
  permissionStatus: "granted" | "pending" | "refused";
}
export interface Faq { id: string; category: string; question: string; answer: string }
