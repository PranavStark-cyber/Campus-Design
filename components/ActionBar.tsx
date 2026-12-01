"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, MessageSquare, Phone } from "lucide-react";

/** Phone and tablet shortcuts that rise from the bottom edge once the page has been scrolled. */
export function ActionBar({ phone }: { phone: { display: string; tel: string } }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const check = () => setShown(window.scrollY > 420);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  const item = "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.85rem] font-semibold";
  return (
    <nav aria-label="Quick actions" data-actionbar data-shown={shown || undefined} className="actionbar">
      <ul className="grid grid-cols-3">
        <li><Link href="/programs" className={`${item} text-brand`}><BookOpen aria-hidden size={20} />Courses</Link></li>
        <li><a href={`tel:${phone.tel}`} className={`${item} text-brand`}><Phone aria-hidden size={20} />Call<span className="sr-only"> {phone.display}</span></a></li>
        <li><Link href="/contact" className={`${item} bg-accent text-white`}><MessageSquare aria-hidden size={20} />Enquire</Link></li>
      </ul>
    </nav>
  );
}
