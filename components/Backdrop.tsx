import Image from "next/image";
import { getMedia } from "@/lib/media";
import { reviewMode } from "@/lib/site";
import { BackdropVideo } from "./BackdropVideo";
import { IllustrativeTag } from "./IllustrativeTag";
import { PhotoNeeded } from "./PhotoNeeded";
import { type Art, StudentArt } from "./StudentArt";
import { TileOpening } from "./TileOpening";

/**
 * A section background. With a video or picture in the slot: placed in `frame`, darkened where text sits.
 * Without one: an illustration of students standing, placed clear of the text.
 * The parent needs `relative isolate overflow-hidden`.
 */
export function Backdrop({ slot, art, shade, artClass, frame = "inset-0", focus = "object-[70%_30%]", cornerClass = "bottom-2 right-2", priority = false, opening }: {
  slot: Parameters<typeof getMedia>[0]; art: Art; shade: string; artClass: string;
  /** Where the picture sits, and which part of it stays in view when cropped. */
  frame?: string; focus?: string; cornerClass?: string; priority?: boolean; opening?: "tiles" | "sweep";
}) {
  const m = getMedia(slot);
  const filled = m.exists || Boolean(m.videoSrc);
  return (
    <>
      {m.videoSrc ? (
        <BackdropVideo src={m.videoSrc} poster={m.exists ? m.src : undefined} shade={shade} frame={frame} focus={focus} buttonClass={`${cornerClass} ${m.nova782Photo ? "" : "!mb-9"}`} />
      ) : (
        <div className="absolute inset-0 -z-10">
          {m.exists ? (
            <div className={`absolute overflow-hidden ${frame}`}>
              <Image src={m.src} alt="" fill sizes="100vw" preload={priority} className={`settle object-cover ${focus}`} />
              <div className={`absolute inset-0 ${shade}`} />
            </div>
          ) : (
            <div className="wrap relative h-full"><StudentArt art={art} live={priority && art === "group"} priority={priority} className={artClass} /></div>
          )}
        </div>
      )}
      {filled && opening && <TileOpening kind={opening} frame={frame} />}
      {filled && !m.nova782Photo && <IllustrativeTag className={cornerClass} />}
      {!filled && reviewMode && <PhotoNeeded compact brief={m.brief} file={m.file} className="hidden xl:block" />}
    </>
  );
}
