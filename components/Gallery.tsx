"use client";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/lib/media";

export function Gallery({ images, albums }: { images: GalleryImage[]; albums: Record<string, string> }) {
  const [album, setAlbum] = useState("");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = album ? images.filter((i) => i.album === album) : images;
  const present = Object.entries(albums).filter(([id]) => images.some((i) => i.album === id));
  const step = useCallback((d: number) => setIndex((i) => (i + d + shown.length) % shown.length), [shown.length]);
  const current = shown[Math.min(index, shown.length - 1)];

  return (
    <div>
      <div role="group" aria-label="Filter photographs by event" className="mb-6 flex flex-wrap gap-2">
        {[["", "All"], ...present].map(([id, name]) => (
          <button key={id} type="button" aria-pressed={album === id} onClick={() => { setAlbum(id); setIndex(0); }}
            className="cursor-pointer rounded-full border border-[#6d858a] px-3.5 py-1.5 font-medium aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white">{name}</button>
        ))}
      </div>
      <ul className="columns-2 gap-3 md:columns-3">
        {shown.map((img, i) => (
          <li key={img.src} className="mb-3 break-inside-avoid">
            <button type="button" className="block w-full cursor-zoom-in" onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
              <Image src={img.src} alt={img.caption} width={800} height={600} sizes="(min-width: 768px) 33vw, 50vw" className="h-auto w-full" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label="Photograph viewer" className="m-auto w-[min(70rem,95vw)] bg-navy on-dark p-3 text-white backdrop:bg-black/85"
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}>
        {current && (
          <figure>
            <div className="relative h-[70vh]"><Image src={current.src} alt={current.caption} fill sizes="95vw" className="object-contain" /></div>
            <figcaption className="flex items-center justify-between gap-3 pt-3">
              <span>{current.caption}</span>
              <span className="flex shrink-0">
                <button type="button" className="grid h-11 w-11 cursor-pointer place-items-center" onClick={() => step(-1)} aria-label="Previous photograph"><ChevronLeft aria-hidden /></button>
                <button type="button" className="grid h-11 w-11 cursor-pointer place-items-center" onClick={() => step(1)} aria-label="Next photograph"><ChevronRight aria-hidden /></button>
                <button type="button" className="grid h-11 w-11 cursor-pointer place-items-center" onClick={() => dialog.current?.close()} aria-label="Close viewer"><X aria-hidden /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </div>
  );
}
