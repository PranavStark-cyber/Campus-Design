import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { institution, programs } from "@/lib/content";
import { schools } from "@/lib/taxonomy";
import { Logo } from "./Logo";
import { ReviewNote } from "./ReviewNote";

export function Footer() {
  const a = institution.address;
  const cols: [string, [string, string][]][] = [
    ["Quick links", [["About", "/about"], ["Admissions", "/admissions"], ["Academic partners", "/partners"], ["Campus life", "/campus-life"], ["Student stories", "/student-stories"], ["News & events", "/news"], ["Questions and answers", "/faq"], ["Contact", "/contact"]]],
    ["Programs", [...schools.map((s): [string, string] => [s.name, `/programs?school=${s.id}`]), [`All ${programs.length} programs`, "/programs"]]],
  ];
  const heading = "!text-[1.05rem] border-b-2 border-accent pb-2 inline-block";
  return (
    <footer className="on-dark bg-[#011a38] text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-xs text-white/85">{institution.shortDescription}</p>
        </div>
        {cols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className={heading}>{title}</h2>
            <ul className="mt-4 space-y-1.5">
              {links.map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-0.5 text-white/90 hover:underline">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className={heading}>Contact us</h2>
          <ul className="mt-4 space-y-3 text-white/90">
            <li className="flex gap-3"><MapPin aria-hidden size={19} className="mt-1 shrink-0 text-blush" /><address className="not-italic">{a.street}<br />{a.city}, {a.country}</address></li>
            <li className="flex gap-3"><Phone aria-hidden size={19} className="mt-1 shrink-0 text-blush" />
              <ul>{institution.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="hover:underline">{p.display}</a></li>)}</ul></li>
            <li className="flex gap-3"><Mail aria-hidden size={19} className="mt-1 shrink-0 text-blush" /><a href={`mailto:${institution.email}`} className="break-all hover:underline">{institution.email}</a></li>
          </ul>
          <ul aria-label="Social media" className="mt-5 flex flex-wrap gap-2">
            {institution.social.map((s) => <li key={s.name}><a href={s.url} rel="noopener noreferrer" target="_blank" className="block rounded-lg border border-white/40 px-3 py-1.5 text-[0.95rem] hover:border-white hover:bg-white/10">{s.name}<span className="sr-only"> (opens in a new tab)</span></a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap"><ReviewNote className="mb-4">Phone numbers and the email domain (blccampus.com, while the website uses blccampus.edu.lk) are copied from the current website.</ReviewNote></div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/25 py-5 text-[0.95rem] text-white/80">
          <p>© {new Date().getFullYear()} BLC Campus</p>
          <Link href="/privacy" className="underline">Privacy information</Link>
        </div>
      </div>
    </footer>
  );
}
