"use client";

import Link from "next/link";
import type { Profile } from "@/lib/types";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export default function Footer({ profile }: { profile: Profile | null }) {
  const { lang, t } = useLanguage();
  const tagline = pickLang(lang, profile?.tagline, profile?.taglineEn) || t.footer.defaultTagline;

  return (
    <footer className="bg-espresso text-paper/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl text-paper">limfphoto</p>
          <p className="mt-3 text-sm leading-relaxed text-paper/65">{tagline}</p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">{t.footer.explore}</p>
          <div className="flex flex-col gap-2 pt-1">
            <Link href="/projects" className="hover:text-paper">{t.footer.projectsLink}</Link>
            <Link href="/services" className="hover:text-paper">{t.footer.servicesLink}</Link>
            <Link href="/about" className="hover:text-paper">{t.footer.aboutLink}</Link>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">{t.footer.connect}</p>
          <div className="flex flex-col gap-2 pt-1">
            <a href={profile?.instagramMain || "https://www.instagram.com/limf.photo/"} target="_blank" rel="noreferrer" className="hover:text-paper">
              Instagram · @limf.photo
            </a>
            <a href={profile?.instagramSecondary || "https://www.instagram.com/cametory/"} target="_blank" rel="noreferrer" className="hover:text-paper">
              Instagram · @cametory
            </a>
            {profile?.email && <a href={`mailto:${profile.email}`} className="hover:text-paper">{profile.email}</a>}
            {profile?.zaloUrl && (
              <a href={profile.zaloUrl} target="_blank" rel="noreferrer" className="hover:text-paper">
                Zalo · {profile?.phone || t.footer.zaloDirect}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/40">
        © {new Date().getFullYear()} limfphoto. All rights reserved.
      </div>
    </footer>
  );
}