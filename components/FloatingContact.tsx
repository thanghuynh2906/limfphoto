"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MessageCircle, Phone, X } from "lucide-react";
import type { Profile } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import InstagramIcon from "./InstagramIcon";

export default function FloatingContact({ profile }: { profile: Profile | null }) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const digits = (profile?.phone || "").replace(/\D/g, "");
  const zaloHref =
    profile?.zaloUrl && profile.zaloUrl !== "https://zalo.me/"
      ? profile.zaloUrl
      : digits.length >= 9
        ? `https://zalo.me/${digits}`
        : "/about#contact";
  const telHref = digits.length >= 9 ? `tel:${digits}` : "/about#contact";
  const igHref = profile?.instagramMain || "https://www.instagram.com/limf.photo/";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="flex flex-col items-end gap-2">
          <a
            href={zaloHref}
            target={zaloHref.startsWith("http") ? "_blank" : undefined}
            rel={zaloHref.startsWith("http") ? "noreferrer" : undefined}
            className="flex items-center gap-2.5 border border-ink/15 bg-paper px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink shadow-md transition hover:border-amber-accent hover:text-amber-accent"
          >
            <span>{t.floating.zalo}</span>
            <MessageCircle size={15} />
          </a>

          <a
            href={telHref}
            className="flex items-center gap-2.5 border border-ink/15 bg-paper px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink shadow-md transition hover:border-amber-accent hover:text-amber-accent"
          >
            <span>{t.floating.call}</span>
            <Phone size={15} />
          </a>

          <a
            href={igHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 border border-ink/15 bg-paper px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink shadow-md transition hover:border-amber-accent hover:text-amber-accent"
          >
            <span>@limf.photo</span>
            <InstagramIcon size={15} />
          </a>

          <Link
            href="/about#contact"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 border border-ink/15 bg-paper px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink shadow-md transition hover:border-amber-accent hover:text-amber-accent"
          >
            <span>{t.floating.book}</span>
            <Calendar size={15} />
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.floating.close : t.floating.open}
        className="flex items-center gap-2 bg-espresso px-4 py-3 text-xs uppercase tracking-[0.16em] text-paper shadow-lg transition hover:bg-amber-accent"
      >
        {open ? <X size={16} /> : <MessageCircle size={16} />}
        <span>{open ? t.floating.close : t.floating.open}</span>
      </button>
    </div>
  );
}