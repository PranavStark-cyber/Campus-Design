/** Review-mode label naming the photograph that belongs in a slot. `compact` is for section backgrounds. */
export function PhotoNeeded({ brief, file, compact = false, className = "" }: { brief: string; file: string; compact?: boolean; className?: string }) {
  return (
    <p title={compact ? brief : undefined}
      className={`absolute right-3 top-3 z-10 max-w-[calc(100%-1.5rem)] rounded-md bg-white px-3 py-2 text-[0.78rem] leading-snug text-muted ${compact ? "" : "max-w-[min(18rem,calc(100%-1.5rem))] !text-[0.82rem]"} ${className}`}>
      <strong className={`text-ink ${compact ? "mr-1.5" : "block"}`}>Photograph needed</strong>
      {!compact && brief}<span className="block break-all">public/{file}</span>
    </p>
  );
}
