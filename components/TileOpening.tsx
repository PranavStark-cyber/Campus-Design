/**
 * The opening move over a banner picture, built from the slanted tiles of the logo: "tiles" lifts a shutter
 * of five slats off the home picture, "sweep" sends one red slat across inner page headings. Decorative,
 * plays once, and is not shown to visitors who ask for reduced motion.
 */
export function TileOpening({ kind, frame }: { kind: "tiles" | "sweep"; frame: string }) {
  return (
    <div aria-hidden className="opening pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`absolute overflow-hidden ${frame}`}>
        <div className={`opening-${kind}`}>
          {Array.from({ length: kind === "tiles" ? 5 : 1 }, (_, i) => <span key={i} style={{ "--i": i } as React.CSSProperties} />)}
        </div>
      </div>
    </div>
  );
}
