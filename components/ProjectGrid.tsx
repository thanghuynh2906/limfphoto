"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getMediaUrl } from "@/lib/media";
import type { ProjectItem } from "@/lib/types";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export default function ProjectGrid({ projects }: { projects: ProjectItem[] }) {
  const [active, setActive] = useState("all");
  const { lang, t } = useLanguage();

  const tabs = [
    { value: "all", label: t.projects.allTab },
    { value: "couple", label: t.categories.couple },
    { value: "prewedding", label: t.categories.prewedding },
    { value: "portrait", label: t.categories.portrait },
    { value: "lifestyle", label: t.categories.lifestyle },
  ];

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3 border-b border-ink/10 pb-5">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.value}
            onClick={() => setActive(tab.value)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
              active === tab.value
                ? "bg-espresso text-paper"
                : "bg-sand/60 text-taupe hover:bg-sand hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-taupe">{t.projects.empty}</p>
      ) : (
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const imgSrc = getMediaUrl(project.coverImage, 900, 85);
            const title = pickLang(lang, project.title, project.titleEn);
            const location = pickLang(lang, project.location, project.locationEn);
            return (
              <Link key={project._id} href={`/projects/${project.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  {imgSrc && (
                    <Image
                      src={imgSrc}
                      alt={title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  )}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl text-ink transition group-hover:text-amber-accent">
                    {title}
                  </h3>
                  <span className="text-xs text-taupe">{project.year}</span>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-taupe">
                  {t.categories[project.category] || project.category}
                  {location ? ` · ${location}` : ""}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}