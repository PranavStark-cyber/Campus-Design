/** Shown on any slot picture not confirmed as a real Nova 782 photograph. */
export function IllustrativeTag({ className = "bottom-2 right-2" }: { className?: string }) {
  return <p className={`absolute z-10 max-w-[calc(100%-1rem)] rounded bg-black/75 px-2 py-1 text-[0.75rem] leading-snug text-white ${className}`}>Illustrative image. Not Nova 782 students or premises.</p>;
}
