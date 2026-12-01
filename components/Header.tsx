"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { navigation, type NavItem } from "./nav";
import { ScrollTiles } from "./ScrollTiles";

const isActive = (item: NavItem, path: string) => {
  const roots = [item.href, ...(item.children?.map((c) => c.href.split(/[?#]/)[0]) ?? [])];
  return roots.some((r) => (r === "/" ? path === "/" : path === r || path.startsWith(`${r}/`)));
};

export function Header({ logo }: { logo: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) { header.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus(); setOpen(null); }
      if (mobile) { setMobile(false); menuButton.current?.focus(); }
    };
    const click = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", click);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", click); };
  }, [open, mobile]);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    const rest = document.querySelectorAll<HTMLElement>("main, footer, [data-actionbar]");
    rest.forEach((el) => (el.inert = mobile));
    return () => { document.body.style.overflow = ""; rest.forEach((el) => (el.inert = false)); };
  }, [mobile]);

  const close = () => { setOpen(null); setMobile(false); };

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/" onClick={close} className="shrink-0">{logo}<span className="sr-only"> home</span></Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {navigation.map((item) => (
              <li key={item.label} className="relative flex items-center"
                onBlur={(e) => { if (item.children && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen((o) => (o === item.label ? null : o)); }}>
                <Link href={item.href} onClick={close} aria-current={path === item.href ? "page" : undefined}
                  className={`border-b-[3px] py-2 text-[1rem] font-semibold hover:border-line ${item.children ? "pl-2.5" : "px-2.5"} ${isActive(item, path) ? "!border-accent text-brand" : "border-transparent"}`}>
                  {item.label}
                </Link>
                {item.children && (
                  <>
                    <button type="button" data-menu={item.label} aria-expanded={open === item.label} aria-controls={`sub-${item.label.replace(/\W/g, "")}`}
                      aria-label={`${item.label} submenu`} onClick={() => setOpen(open === item.label ? null : item.label)}
                      className="mr-1 grid h-9 w-6 place-items-center">
                      <ChevronDown aria-hidden size={16} className={open === item.label ? "rotate-180" : ""} />
                    </button>
                    <ul id={`sub-${item.label.replace(/\W/g, "")}`} hidden={open !== item.label}
                      className="absolute left-0 top-full mt-4 w-64 border border-line rounded-b-lg border-t-[3px] border-t-accent bg-white py-2 shadow-lg">
                      {item.children.map((c) => (
                        <li key={c.href}><Link href={c.href} onClick={close} className="block px-4 py-2 hover:bg-mist">{c.label}</Link></li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/programs#search" onClick={close} className="hidden h-11 w-11 place-items-center rounded-lg text-brand hover:bg-mist sm:grid">
            <Search aria-hidden size={21} /><span className="sr-only">Search programs</span>
          </Link>
          <Link href="/contact?type=application" onClick={close} className="btn btn-accent !min-h-11 !px-4">Apply now<ArrowRight aria-hidden size={17} className="max-[400px]:hidden" /></Link>
          <button ref={menuButton} type="button" className="grid h-11 w-11 place-items-center xl:hidden" aria-expanded={mobile}
            aria-controls="mobile-nav" onClick={() => setMobile(!mobile)}>
            {mobile ? <X aria-hidden /> : <Menu aria-hidden />}<span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Main (mobile)" hidden={!mobile}
        className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain bg-white xl:hidden">
        <ul className="wrap pb-16 pt-2">
          {navigation.map((item) => (
            <li key={item.label} className="border-b border-line">
              <div className="flex items-center justify-between">
                <Link href={item.href} onClick={close} aria-current={path === item.href ? "page" : undefined}
                  className={`block grow py-3.5 text-xl font-semibold ${isActive(item, path) ? "text-brand underline decoration-accent decoration-4 underline-offset-8" : ""}`}>
                  {item.label}
                </Link>
                {item.children && (
                  <button type="button" aria-expanded={open === `m-${item.label}`} aria-label={`${item.label} submenu`}
                    onClick={() => setOpen(open === `m-${item.label}` ? null : `m-${item.label}`)} className="grid h-12 w-12 place-items-center">
                    <ChevronDown aria-hidden className={open === `m-${item.label}` ? "rotate-180" : ""} />
                  </button>
                )}
              </div>
              {item.children && (
                <ul hidden={open !== `m-${item.label}`} className="pb-3 pl-3">
                  {item.children.map((c) => (
                    <li key={c.href}><Link href={c.href} onClick={close} className="block py-2.5 text-lg">{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <ScrollTiles />
    </header>
  );
}
