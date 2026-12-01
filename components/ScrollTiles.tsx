"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Three slanted tiles under the header that fill as the page is read. Hidden when reduced motion is requested. */
export function ScrollTiles() {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const length = document.documentElement.scrollHeight - window.innerHeight;
      ref.current?.style.setProperty("--p", String(length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0));
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    queue();
    return () => { cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener("scroll", queue); };
  }, [path]);
  return (
    <div ref={ref} aria-hidden className="progress">
      {[0, 1, 2].map((i) => <span key={i} style={{ "--i": i } as React.CSSProperties}><i /></span>)}
    </div>
  );
}
