"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/projects", label: "Dự án" },
  { href: "/services", label: "Hạng mục chụp" },
  { href: "/about", label: "Giới thiệu" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-2xl tracking-tight text-ink">
          limfphoto
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.18em] transition hover:text-amber-accent ${
                pathname.startsWith(item.href) ? "font-medium text-amber-accent" : "text-taupe"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/about#contact"
            className="border border-ink px-4 py-2 text-xs uppercase tracking-[0.16em] text-ink transition hover:bg-espresso hover:text-paper"
          >
            Đặt lịch
          </Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="text-ink md:hidden" aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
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
            Đặt lịch chụp
          </Link>
        </div>
      )}
    </header>
  );
}