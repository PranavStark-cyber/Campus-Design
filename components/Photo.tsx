import Image from "next/image";
import { getMedia } from "@/lib/media";
import { reviewMode } from "@/lib/site";
import { IllustrativeTag } from "./IllustrativeTag";
import { PhotoNeeded } from "./PhotoNeeded";
import { type Art, StudentArt } from "./StudentArt";

/**
 * Renders the picture in a slot when its file exists, labelled as illustrative unless the slot is marked
 * `nova782Photo`. Otherwise an illustration of students holds the space and review mode says which photograph is needed.
 */
export function Photo({ slot, art = "trio", className = "", aspect = "aspect-[16/9]", sizes = "100vw", priority = false, unveil = false }: {
  slot: Parameters<typeof getMedia>[0]; art?: Art; className?: string; aspect?: string; sizes?: string; priority?: boolean;
  /** Wipes the picture in on a slant when it is scrolled to. */
  unveil?: boolean;
}) {
  const m = getMedia(slot);
  const position = /(^|\s)(absolute|fixed)(\s|$)/.test(className) ? "" : "relative";
  return (
    <div data-reveal={unveil ? "slant" : undefined} className={`${position} overflow-hidden ${aspect} ${className}`}>
      {m.exists ? (
        <>
          <Image src={m.src} alt={m.nova782Photo ? m.alt : `Illustrative image: ${m.illustrationAlt ?? "students"}`} fill sizes={sizes} preload={priority}
            className="object-cover" style={{ objectPosition: m.focus }} />
          {!m.nova782Photo && <IllustrativeTag />}
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-brand" />
          <StudentArt art={art} priority={priority} className="inset-x-0 bottom-0 h-[94%] w-full" />
          {reviewMode && <PhotoNeeded brief={m.brief} file={m.file} />}
        </>
      )}
    </div>
  );
}
