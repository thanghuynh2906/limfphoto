"use client";

import Link from "next/link";
import Image from "next/image";
import { getMediaUrl } from "@/lib/media";
import type { Profile, ProjectItem, ServiceItem, SiteSettings } from "@/lib/types";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export default function HomeView({
  settings,
  profile,
  projects,
  services,
}: {
  settings: SiteSettings;
  profile: Profile;
  projects: ProjectItem[];
  services: ServiceItem[];
}) {
  const { lang, t } = useLanguage();
  const heroSrc = getMediaUrl(settings.heroImage, 2200, 88);
  const avatarSrc = getMediaUrl(profile.avatar, 900, 85);

  const heroTitle = pickLang(lang, settings.heroTitle, settings.heroTitleEn);
  const heroSubtitle = pickLang(lang, settings.heroSubtitle, settings.heroSubtitleEn);
  const location = pickLang(lang, profile.location, profile.locationEn);
  const shortBio = pickLang(lang, profile.shortBio, profile.shortBioEn);

  return (
    <div>
      <section className="relative flex min-h-[82vh] items-end bg-espresso text-paper">
        {heroSrc && (
          <Image src={heroSrc} alt="limfphoto hero" fill priority className="object-cover opacity-60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-32">
          <p className="text-[11px] uppercase tracking-[0.25em] text-paper/75">
            limfphoto · {location}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            {heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/80 sm:text-base">
            {heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="bg-paper px-6 py-3 text-xs uppercase tracking-[0.18em] text-espresso transition hover:bg-sand"
            >
              {t.home.viewProjects}
            </Link>
            <Link
              href="/services"
              className="border border-paper/50 px-6 py-3 text-xs uppercase tracking-[0.18em] text-paper transition hover:border-paper"
            >
              {t.home.viewServices}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">{t.home.selectedKicker}</p>
            <h2 className="mt-2 font-serif text-4xl text-ink">{t.home.selectedTitle}</h2>
          </div>
          <Link href="/projects" className="text-xs uppercase tracking-[0.18em] text-amber-accent hover:underline">
            {t.home.viewAllProjects}
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const coverSrc = getMediaUrl(p.coverImage, 900, 85);
            const title = pickLang(lang, p.title, p.titleEn);
            return (
              <Link key={p._id} href={`/projects/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  {coverSrc && (
                    <Image
                      src={coverSrc}
                      alt={title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  )}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl text-ink transition group-hover:text-amber-accent">{title}</h3>
                  <span className="text-xs text-taupe">{p.year}</span>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-taupe">
                  {t.categories[p.category] || p.category}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-sand/55 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">{t.home.servicesKicker}</p>
              <h2 className="mt-2 font-serif text-4xl text-ink">{t.home.servicesTitle}</h2>
            </div>
            <Link href="/services" className="text-xs uppercase tracking-[0.18em] text-amber-accent hover:underline">
              {t.home.servicesDetail}
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Link key={s._id} href="/services" className="group border border-ink/10 bg-paper p-6 transition hover:border-amber-accent">
                <span className="text-xs text-taupe">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl text-ink transition group-hover:text-amber-accent">
                  {pickLang(lang, s.title, s.titleEn)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">
                  {pickLang(lang, s.subtitle, s.subtitleEn)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand md:col-span-5">
          {avatarSrc && (
            <Image src={avatarSrc} alt={profile.displayName || "limfphoto"} fill className="object-cover" />
          )}
        </div>
        <div className="md:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">{t.home.aboutKicker}</p>
          <h2 className="mt-3 font-serif text-4xl text-ink">
            {t.home.aboutGreeting} <em className="italic">{profile.displayName || "limfphoto"}</em>
          </h2>
          <p className="mt-5 text-sm leading-loose text-taupe sm:text-base">{shortBio}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/about" className="border border-ink px-6 py-3 text-xs uppercase tracking-[0.18em] transition hover:bg-espresso hover:text-paper">
              {t.home.readMoreContact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}