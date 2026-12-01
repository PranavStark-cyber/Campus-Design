import Image from "next/image";
import logo from "@/public/brand/logo.png";

/**
 * The official logo supplied by BLC Campus, trimmed of empty margin only. Its "CAMPUS" lettering is black,
 * so on dark backgrounds it sits on a white panel; it is never recoloured.
 */
export function Logo({ onDark = false, priority = false }: { onDark?: boolean; priority?: boolean }) {
  return (
    <span className={onDark ? "inline-block rounded-lg bg-white px-4 py-3" : "inline-block"}>
      <Image src={logo} alt="BLC Campus" preload={priority} sizes="160px" className={onDark ? "h-16 w-auto" : "h-14 w-auto"} />
    </span>
  );
}
