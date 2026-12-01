export function Logo({ onDark = false, priority: _priority = false }: { onDark?: boolean; priority?: boolean }) {
  return (
    <span
      aria-label="Nova 782 Campus"
      className={onDark ? "inline-flex rounded-lg border border-white/30 px-3 py-2 text-white" : "inline-flex text-brand"}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-current text-sm font-black">N782</span>
      <span className="ml-2 flex flex-col justify-center leading-none">
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.24em]">Nova</span>
        <span className="mt-1 text-lg font-black">782 Campus</span>
      </span>
    </span>
  );
}
