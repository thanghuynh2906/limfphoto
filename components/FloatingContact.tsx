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

  const rowClass =
    "group flex w-full items-center justify-between px-4 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/85 transition-colors hover:bg-sand/55 hover:text-amber-accent";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-52 overflow-hidden rounded-2xl border border-ink/10 bg-paper/95 shadow-[0_12px_32px_rgba(35,27,22,0.10)] backdrop-blur-md">
          <div className="divide-y divide-ink/8">
            <a
              href={zaloHref}
              target={zaloHref.startsWith("http") ? "_blank" : undefined}
              rel={zaloHref.startsWith("http") ? "noreferrer" : undefined}
              className={rowClass}
            >
              <span>{t.floating.zalo}</span>
              <MessageCircle size={15} className="shrink-0 text-taupe transition-colors group-hover:text-amber-accent" />
            </a>

            <a href={telHref} className={rowClass}>
              <span>{t.floating.call}</span>
              <Phone size={15} className="shrink-0 text-taupe transition-colors group-hover:text-amber-accent" />
            </a>

            <a
              href={igHref}
              target="_blank"
              rel="noreferrer"
              className={rowClass}
            >
              <span>@limf.photo</span>
              <InstagramIcon size={15} className="shrink-0 text-taupe transition-colors group-hover:text-amber-accent" />
            </a>

            <Link
              href="/about#contact"
              onClick={() => setOpen(false)}
              className={rowClass}
            >
              <span>{t.floating.book}</span>
              <Calendar size={15} className="shrink-0 text-taupe transition-colors group-hover:text-amber-accent" />
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.floating.close : t.floating.open}
        className="flex items-center gap-2 rounded-full bg-espresso/95 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-paper shadow-[0_8px_24px_rgba(35,27,22,0.18)] backdrop-blur-sm transition-all hover:bg-amber-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        {open ? <X size={15} /> : <MessageCircle size={15} />}
        <span>{open ? t.floating.close : t.floating.open}</span>
      </button>
    </div>
  );
}