"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const links = [
    { href: "/projects", label: t.nav.projects },
    { href: "/services", label: t.nav.services },
    { href: "/about", label: t.nav.about },
  ];

  const LangSwitch = (
    <div className="flex items-center gap-1.5 border border-ink/15 bg-sand/40 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em]">
      <button
        type="button"
        onClick={() => setLang("vi")}
        className={`transition ${lang === "vi" ? "font-semibold text-ink underline underline-offset-4" : "text-taupe hover:text-ink"}`}
      >
        VI
      </button>
      <span className="text-ink/25">/</span>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`transition ${lang === "en" ? "font-semibold text-ink underline underline-offset-4" : "text-taupe hover:text-ink"}`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-2xl tracking-tight text-ink">
          limfphoto
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.16em] transition hover:text-amber-accent ${
                pathname.startsWith(item.href) ? "font-medium text-amber-accent" : "text-taupe"
              }`}
            >
              {item.label}
            </Link>
          ))}
          {LangSwitch}
          <Link
            href="/about#contact"
            className="border border-ink px-4 py-2 text-xs uppercase tracking-[0.16em] text-ink transition hover:bg-espresso hover:text-paper"
          >
            {t.nav.book}
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          {LangSwitch}
          <button type="button" onClick={() => setOpen(!open)} className="text-ink" aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-t border-ink/10 bg-paper px-6 py-6 md:hidden">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-[0.18em] text-ink"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/about#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-block w-fit border border-ink px-4 py-2 text-xs uppercase tracking-[0.16em]"
          >
            {t.nav.bookFull}
          </Link>
        </div>
      )}
    </header>
  );
}