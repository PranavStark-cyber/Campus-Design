import { reviewMode } from "@/lib/site";

/** Internal note for Nova 782 reviewers. Never rendered in public mode. Amber keeps it distinct from the brand colours. */
export function ReviewNote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (!reviewMode) return null;
  return (
    <div role="note" className={`border-l-4 border-[#b45309] bg-[#fff7e6] px-4 py-2 text-left text-[0.95rem] leading-snug text-ink ${className}`}>
      <strong className="text-[#7c3a04]">To confirm: </strong>{children}
    </div>
  );
}
