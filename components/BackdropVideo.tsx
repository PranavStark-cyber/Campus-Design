"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** A silent looping background video with a pause button. It does not start by itself when reduced motion is on. */
export function BackdropVideo({ src, poster, shade, frame, focus, buttonClass }: {
  src: string; poster?: string; shade: string; frame: string; focus: string; buttonClass: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);
  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className={`absolute overflow-hidden ${frame}`}>
        <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" tabIndex={-1}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className={`absolute inset-0 h-full w-full object-cover ${focus}`} />
        <div className={`absolute inset-0 ${shade}`} />
        </div>
      </div>
      <button type="button" onClick={() => (playing ? ref.current?.pause() : ref.current?.play())}
        className={`absolute z-20 inline-flex min-h-11 items-center gap-2 rounded-lg bg-black/70 px-3 text-[0.9rem] font-semibold text-white ${buttonClass}`}>
        {playing ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}{playing ? "Pause video" : "Play video"}
      </button>
    </>
  );
}
