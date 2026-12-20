"use client";

import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { getMediaUrl } from "@/lib/media";
import type { Profile } from "@/lib/types";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import BookingForm from "./BookingForm";
import InstagramIcon from "./InstagramIcon";

export default function AboutView({ profile }: { profile: Profile }) {
  const { lang, t } = useLanguage();
  const avatarSrc = getMediaUrl(profile.avatar, 1000, 88);
  const location = pickLang(lang, profile.location, profile.locationEn);
  const workingHours = pickLang(lang, profile.workingHours, profile.workingHoursEn);
  const fullBio = pickLang(lang, profile.fullBio || profile.shortBio, profile.fullBioEn || profile.shortBioEn);

  const digits = (profile.phone || "").replace(/\D/g, "");
  const zaloHref =
    profile.zaloUrl && profile.zaloUrl !== "https://zalo.me/"
      ? profile.zaloUrl
      : digits.length >= 9
        ? `https://zalo.me/${digits}`
        : "#";

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid items-start gap-12 md:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand md:col-span-5">
          {avatarSrc && <Image src={avatarSrc} alt={profile.displayName || "limfphoto"} fill className="object-cover" />}
        </div>

        <div className="md:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">{t.about.kicker}</p>
          <h1 className="mt-2 font-serif text-5xl text-ink">{profile.displayName || "limfphoto"}</h1>
          <p className="mt-3 text-sm text-amber-accent">{location}</p>

          <div className="mt-6 whitespace-pre-line text-sm leading-loose text-taupe sm:text-base">
            {fullBio}
          </div>
        </div>
      </div>

      <section id="contact" className="mt-24 scroll-mt-24 border-t border-ink/10 pt-20">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">{t.about.bookingKicker}</p>
          <h2 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">{t.about.bookingTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">{t.about.bookingDesc}</p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">{t.about.channelsTitle}</p>

            <a
              href={zaloHref}
              target={zaloHref.startsWith("http") ? "_blank" : undefined}
              rel={zaloHref.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-start gap-4 border border-ink/15 bg-sand/40 p-5 transition hover:border-amber-accent"
            >
              <MessageCircle size={18} className="mt-1 shrink-0 text-amber-accent" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.about.zaloLabel}</p>
                <p className="mt-1 font-serif text-2xl text-ink">{profile.phone || t.about.zaloFallback}</p>
              </div>
            </a>

            <a
              href={profile.email ? `mailto:${profile.email}` : "#"}
              className="flex items-start gap-4 border border-ink/15 bg-sand/40 p-5 transition hover:border-amber-accent"
            >
              <Mail size={18} className="mt-1 shrink-0 text-amber-accent" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.about.emailLabel}</p>
                <p className="mt-1 font-serif text-xl text-ink break-all">{profile.email || "booking@limfphoto.vn"}</p>
              </div>
            </a>

            {profile.messengerUrl && (
              <a
                href={profile.messengerUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 border border-ink/15 bg-sand/40 p-5 transition hover:border-amber-accent"
              >
                <Send size={18} className="mt-1 shrink-0 text-amber-accent" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.about.messengerLabel}</p>
                  <p className="mt-1 font-serif text-xl text-ink">{t.about.messengerAction}</p>
                </div>
              </a>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={profile.instagramMain || "https://www.instagram.com/limf.photo/"}
                target="_blank"
                rel="noreferrer"
                className="border border-ink/15 bg-sand/40 p-4 transition hover:border-amber-accent"
              >
                <InstagramIcon size={16} className="text-amber-accent" />
                <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-taupe">{t.about.igMainLabel}</p>
                <p className="mt-1 font-serif text-lg text-ink">@limf.photo</p>
              </a>

              <a
                href={profile.instagramSecondary || "https://www.instagram.com/cametory/"}
                target="_blank"
                rel="noreferrer"
                className="border border-ink/15 bg-sand/40 p-4 transition hover:border-amber-accent"
              >
                <InstagramIcon size={16} className="text-amber-accent" />
                <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-taupe">{t.about.igSubLabel}</p>
                <p className="mt-1 font-serif text-lg text-ink">@cametory</p>
              </a>
            </div>

            <div className="space-y-3 border-t border-ink/10 pt-5 text-sm text-taupe">
              {location && (
                <div className="flex items-center gap-3">
                  <MapPin size={15} className="shrink-0 text-amber-accent" />
                  <span>{t.about.locationLabel}: <strong className="font-medium text-ink">{location}</strong></span>
                </div>
              )}
              {workingHours && (
                <div className="flex items-center gap-3">
                  <Clock size={15} className="shrink-0 text-amber-accent" />
                  <span>{t.about.hoursLabel}: <strong className="font-medium text-ink">{workingHours}</strong></span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm profile={profile} />
          </div>
        </div>
      </section>
    </div>
  );
}