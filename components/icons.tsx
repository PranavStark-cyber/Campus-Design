import { BookOpen, Briefcase, Monitor } from "lucide-react";
import type { SchoolId } from "@/lib/types";

export const schoolIcons: Record<SchoolId, typeof BookOpen> = { business: Briefcase, technology: Monitor, language: BookOpen };
