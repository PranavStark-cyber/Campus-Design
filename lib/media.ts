import "server-only";
import fs from "node:fs";
import path from "node:path";
import media from "@/content/media.json";
import gallery from "@/content/gallery.json";
import type { ProgramListing } from "./types";

type Slot = Exclude<keyof typeof media, "_help">;
const pub = path.join(process.cwd(), "public");

/** Returns the slot only when an approved file has actually been added. */
export function getMedia(slot: Slot) {
  const entry: { file: string; alt: string; brief: string; video?: string; nova782Photo?: boolean; illustrationAlt?: string; focus?: string } = media[slot];
  return {
    ...entry, src: `/${entry.file}`, exists: fs.existsSync(path.join(pub, entry.file)),
    videoSrc: entry.video && fs.existsSync(path.join(pub, entry.video)) ? `/${entry.video}` : null,
    nova782Photo: entry.nova782Photo === true,
  };
}

const exists = (file: string) => fs.existsSync(path.join(pub, file));

/** Card images: a course's own photograph, else its subject photograph, else none (a brand graphic is drawn). */
export function withImages(items: ProgramListing[]): ProgramListing[] {
  return items.map((p) => {
    const own = `media/programs/${p.slug}.webp`;
    const subject = getMedia(`school-${p.school}`);
    if (exists(own)) return { ...p, image: `/${own}` };
    return { ...p, image: subject.exists ? subject.src : null, imageFocus: subject.focus, illustrative: subject.exists && !subject.nova782Photo };
  });
}

/** Returns the public address of an optional file named in a content record. */
export const optionalImage = (file: string | null) => (file && exists(file) ? `/${file}` : null);

export interface GalleryImage { album: string; src: string; caption: string }

export function getGallery(albumTitles: Record<string, string>): GalleryImage[] {
  const root = path.join(pub, "media", "gallery");
  if (!fs.existsSync(root)) return [];
  const captions = gallery.captions as Record<string, string>;
  return Object.entries(albumTitles).flatMap(([album, title]) => {
    const dir = path.join(root, album);
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).sort().map((f, i) => ({
      album, src: `/media/gallery/${album}/${f}`, caption: captions[`${album}/${f}`] ?? `${title}, photograph ${i + 1}`,
    }));
  });
}
