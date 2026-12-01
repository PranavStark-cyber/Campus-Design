import { schools } from "@/lib/taxonomy";

export interface NavItem { label: string; href: string; children?: { label: string; href: string }[] }

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about", children: [
    { label: "Our institution", href: "/about" }, { label: "History", href: "/about#history" },
    { label: "Vision and mission", href: "/about#vision" }, { label: "Leadership", href: "/about#leadership" },
    { label: "Academic staff", href: "/about#staff" }, { label: "Academic partners", href: "/partners" },
  ] },
  { label: "Programs", href: "/programs", children: [
    { label: "All programs", href: "/programs" },
    ...schools.map((s) => ({ label: s.name, href: `/programs?school=${s.id}` })),
  ] },
  { label: "Admissions", href: "/admissions", children: [
    { label: "How to apply", href: "/admissions" }, { label: "Entry requirements", href: "/admissions#requirements" },
    { label: "Questions and answers", href: "/faq" },
  ] },
  { label: "Campus Life", href: "/campus-life", children: [
    { label: "Events and facilities", href: "/campus-life" }, { label: "Student stories", href: "/student-stories" },
  ] },
  { label: "News & Events", href: "/news" },
  { label: "Contact", href: "/contact" },
];
