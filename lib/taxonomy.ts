import type { LevelId, RouteId, SchoolId } from "./types";

export const schools: { id: SchoolId; name: string; short: string; intro: string }[] = [
  { id: "business", name: "Business and Management", short: "Business", intro: "Management, administration, banking and finance." },
  { id: "technology", name: "IT and Computing", short: "IT and Computing", intro: "Information technology, computer science, networks and cyber security." },
  { id: "language", name: "Education and English", short: "Education", intro: "Teaching English as a second language (TESL)." },
];
export const levels: { id: LevelId; name: string }[] = [
  { id: "othm", name: "OTHM diploma" },
  { id: "higher-diploma", name: "Higher Diploma" },
  { id: "bachelor", name: "Bachelor's degree" },
];
export const routes: { id: RouteId; label: string; long: string }[] = [
  { id: "ol", label: "O/Levels, or age 16+", long: "GCE Ordinary Level, or aged 16 or over" },
  { id: "al", label: "A/Levels", long: "GCE Advanced Level" },
  { id: "l3", label: "Level 3 diploma", long: "A relevant Level 3 diploma" },
  { id: "l4", label: "Level 4 diploma", long: "A relevant Level 4 diploma" },
  { id: "experience", label: "Management experience, 21+", long: "Management experience, aged over 21" },
];
export const schoolName = (id: SchoolId) => schools.find((s) => s.id === id)!.name;
export const levelName = (id: LevelId) => levels.find((l) => l.id === id)!.name;
