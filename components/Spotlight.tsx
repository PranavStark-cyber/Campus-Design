"use client";

/** Lets a soft light follow the pointer across the child blocks marked `spot`. */
export function Spotlight({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={className} onPointerMove={(e) => {
      const tile = (e.target as HTMLElement).closest<HTMLElement>(".spot");
      if (!tile) return;
      const box = tile.getBoundingClientRect();
      tile.style.setProperty("--x", `${e.clientX - box.left}px`);
      tile.style.setProperty("--y", `${e.clientY - box.top}px`);
    }}>{children}</div>
  );
}
