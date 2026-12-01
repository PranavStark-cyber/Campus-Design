/** Original illustrations (scripts/make-student-art.py) that hold a photo's place. They depict no real person. */
const sizes = { group: [900, 700], trio: [560, 660], pair: [460, 660], row: [1100, 660] } as const;
export type Art = keyof typeof sizes;
/** Neighbouring cards get different groups. */
export const cardArt = (index: number): Art => (["trio", "row", "pair", "group"] as const)[index % 4];

export function StudentArt({ art, className = "", priority = false, live = false }: { art: Art; className?: string; priority?: boolean; live?: boolean }) {
  const [width, height] = sizes[art];
  return (
    // A static SVG needs no image optimisation. Inside <picture>, React adds no preload hint, which would
    // otherwise fire when another page merely prefetches this one.
    <picture className="contents">
      <img src={`/art/students-${art}${live ? "-live" : ""}.svg`} alt="" width={width} height={height} decoding="async"
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}
        className={`pointer-events-none absolute select-none object-contain object-bottom ${className}`} />
    </picture>
  );
}
