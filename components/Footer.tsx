"use client";

import Link from "next/link";
import type { Profile, SiteSettings } from "@/lib/types";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

const THEME_PALETTES: Record<string, { bg: string; text: string; border: string }> = {
  espresso: { bg: "#1A1715", text: "#F5F1EA", border: "rgba(245, 241, 234, 0.14)" },
  sand: { bg: "#EAE3D7", text: "#1F1C19", border: "rgba(31, 28, 25, 0.14)" },
  paper: { bg: "#F5F1EA", text: "#1F1C19", border: "rgba(31, 28, 25, 0.14)" },
  forest: { bg: "#1F2A24", text: "#F5F1EA", border: "rgba(245, 241, 234, 0.14)" },
  earth: { bg: "#3A2E28", text: "#F5F1EA", border: "rgba(245, 241, 234, 0.14)" },
};

function isValidColor(v?: string): boolean {
  return Boolean(v && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v.trim()));
}

export default function Footer({
  profile,
  settings,
}: {
  profile: Profile | null;
  settings?: SiteSettings | null;
}) {
  const { lang, t } = useLanguage();

  const palette = THEME_PALETTES[settings?.footerTheme || "espresso"] || THEME_PALETTES.espresso;
  const bg = isValidColor(settings?.footerBgColor) ? settings!.footerBgColor!.trim() : palette.bg;
  const text = isValidColor(settings?.footerTextColor) ? settings!.footerTextColor!.trim() : palette.text;
  const layout = settings?.footerLayout || "three-col";

  const brandName = settings?.footerBrandName?.trim() || profile?.displayName || "limfphoto";
  const description =
    pickLang(lang, settings?.footerDescription, settings?.footerDescriptionEn) ||
    pickLang(lang, profile?.tagline, profile?.taglineEn) ||
    t.footer.defaultTagline;
  const address = pickLang(lang, settings?.footerAddress, settings?.footerAddressEn);
  const exploreTitle =
    pickLang(lang, settings?.footerExploreTitle, settings?.footerExploreTitleEn) || t.footer.explore;
  const connectTitle =
    pickLang(lang, settings?.footerConnectTitle, settings?.footerConnectTitleEn) || t.footer.connect;
  const copyright =
    settings?.footerCopyright?.trim() || `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`;

  const digits = (profile?.phone || "").replace(/\D/g, "");
  const zaloHref =
    profile?.zaloUrl && profile.zaloUrl !== "https://zalo.me/"
      ? profile.zaloUrl
      : digits.length >= 9
        ? `https://zalo.me/${digits}`
        : "";

  const connectItems: { label: string; href: string; external?: boolean }[] = [];
  if (settings?.footerShowInstagramMain !== false) {
    connectItems.push({
      label: "Instagram · @limf.photo",
      href: profile?.instagramMain || "https://www.instagram.com/limf.photo/",
      external: true,
    });
  }
  if (settings?.footerShowInstagramSecondary !== false) {
    connectItems.push({
      label: "Instagram · @cametory",
      href: profile?.instagramSecondary || "https://www.instagram.com/cametory/",
      external: true,
    });
  }
  if (settings?.footerShowEmail !== false && profile?.email) {
    connectItems.push({ label: profile.email, href: `mailto:${profile.email}` });
  }
  if (settings?.footerShowZalo !== false && (zaloHref || profile?.phone)) {
    connectItems.push({
      label: `Zalo · ${profile?.phone || t.footer.zaloDirect}`,
      href: zaloHref || "/about#contact",
      external: Boolean(zaloHref),
    });
  }
  if (settings?.footerShowMessenger !== false && profile?.messengerUrl) {
    connectItems.push({ label: "Facebook Messenger", href: profile.messengerUrl, external: true });
  }
  if (settings?.footerExtraLinks?.length) {
    for (const item of settings.footerExtraLinks) {
      if (item.label && item.url) {
        connectItems.push({ label: item.label, href: item.url, external: true });
      }
    }
  }

  return (
    <footer style={{ backgroundColor: bg, color: text, borderTop: `1px solid ${palette.border}` }}>
      {layout === "centered" ? (
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="font-serif text-3xl">{brandName}</p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed opacity-75">{description}</p>
          {address && <p className="mt-2 text-xs opacity-60">{address}</p>}

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.16em] opacity-85">
            <Link href="/projects" className="hover:opacity-100 hover:underline">{t.footer.projectsLink}</Link>
            <Link href="/services" className="hover:opacity-100 hover:underline">{t.footer.servicesLink}</Link>
            <Link href="/about" className="hover:opacity-100 hover:underline">{t.footer.aboutLink}</Link>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm opacity-80">
            {connectItems.map((item) => (
              <a
                key={`${item.label}-${item.href}`}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="hover:opacity-100 hover:underline"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : layout === "two-col" ? (
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-3xl">{brandName}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed opacity-75">{description}</p>
            {address && <p className="mt-3 text-xs opacity-60">{address}</p>}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:col-span-6">
            <div className="space-y-2 text-sm">
              <p className="text-[11px] uppercase tracking-[0.2em] opacity-55">{exploreTitle}</p>
              <div className="flex flex-col gap-2 pt-1 opacity-85">
                <Link href="/projects" className="hover:opacity-100 hover:underline">{t.footer.projectsLink}</Link>
                <Link href="/services" className="hover:opacity-100 hover:underline">{t.footer.servicesLink}</Link>
                <Link href="/about" className="hover:opacity-100 hover:underline">{t.footer.aboutLink}</Link>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-[11px] uppercase tracking-[0.2em] opacity-55">{connectTitle}</p>
              <div className="flex flex-col gap-2 pt-1 opacity-85">
                {connectItems.map((item) => (
                  <a
                    key={`${item.label}-${item.href}`}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="hover:opacity-100 hover:underline"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl">{brandName}</p>
            <p className="mt-3 text-sm leading-relaxed opacity-75">{description}</p>
            {address && <p className="mt-3 text-xs opacity-60">{address}</p>}
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-[11px] uppercase tracking-[0.2em] opacity-55">{exploreTitle}</p>
            <div className="flex flex-col gap-2 pt-1 opacity-85">
              <Link href="/projects" className="hover:opacity-100 hover:underline">{t.footer.projectsLink}</Link>
              <Link href="/services" className="hover:opacity-100 hover:underline">{t.footer.servicesLink}</Link>
              <Link href="/about" className="hover:opacity-100 hover:underline">{t.footer.aboutLink}</Link>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-[11px] uppercase tracking-[0.2em] opacity-55">{connectTitle}</p>
            <div className="flex flex-col gap-2 pt-1 opacity-85">
              {connectItems.map((item) => (
                <a
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="hover:opacity-100 hover:underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <div
        className="py-5 text-center text-xs opacity-55"
        style={{ borderTop: `1px solid ${palette.border}` }}
      >
        {copyright}
      </div>
    </footer>
  );
}