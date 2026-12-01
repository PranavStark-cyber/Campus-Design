"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { admissionSteps } from "@/lib/admissions";

/** The route to enrolment. A line draws through the numbered tiles as the section is scrolled. */
export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  // All steps are lit until the script knows motion is welcome, so nothing depends on it.
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      // The line follows a point four fifths of the way down the screen. A short (sideways) list finishes
      // by the time it is in the upper part of the screen.
      const travelled = window.innerHeight * 0.8 - box.top;
      setProgress(Math.min(1, Math.max(0, travelled / Math.max(box.height, window.innerHeight * 0.4))));
    };
    const queue = () => { frame ||= requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);
  return (
    <ol ref={ref} className="journey" style={{ "--p": progress } as React.CSSProperties}>
      {admissionSteps.map((s, n) => (
        <li key={s.title} data-lit={progress >= n / admissionSteps.length + 0.02 || undefined}>
          <span aria-hidden className="journey-tile"><span>{n + 1}</span></span>
          <div>
            <h3 className="!text-[1.12rem]">{s.title}</h3>
            <p className="mt-1.5 text-[0.98rem] text-muted">{s.text}</p>
            {s.link && <p className="mt-2"><Link href={s.link[1]} className="link font-semibold">{s.link[0]}</Link></p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
