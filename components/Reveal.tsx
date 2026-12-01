"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades [data-reveal] blocks in as they are scrolled to. Content is only hidden once this script runs,
 * only below the first screen, and never for visitors who ask for reduced motion.
 */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.state = "in";
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -6% 0px" });
    for (const el of waiting) { el.dataset.state = "wait"; observer.observe(el); }
    return () => { observer.disconnect(); for (const el of waiting) delete el.dataset.state; };
  }, [path]);
  return null;
}
