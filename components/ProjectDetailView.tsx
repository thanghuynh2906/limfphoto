"use client";

import Link from "next/link";
import ProjectGallery from "./ProjectGallery";
import type { GalleryImage, ProjectItem } from "@/lib/types";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export default function ProjectDetailView({
  project,
  images,
}: {
  project: ProjectItem;
  images: GalleryImage[];
}) {
  const { lang, t } = useLanguage();
  const title = pickLang(lang, project.title, project.titleEn);
  const location = pickLang(lang, project.location, project.locationEn);
  const story = pickLang(lang, project.story, project.storyEn);

  return (
    <article className="mx-auto max-w-5xl px-6 py-16">
      <Link href="/projects" className="text-xs uppercase tracking-[0.18em] text-taupe hover:text-ink">
        {t.projects.backToList}
      </Link>

      <header className="mt-8 border-b border-ink/10 pb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-accent">
          {t.categories[project.category] || project.category}
          {location ? ` · ${location}` : ""}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-6xl">{title}</h1>
        {story && (
          <p className="mt-5 max-w-2xl whitespace-pre-line text-sm leading-loose text-taupe sm:text-base">{story}</p>
        )}
      </header>

      <div className="mt-12">
        <ProjectGallery images={images} title={title} />
      </div>

      <div className="mt-20 border-t border-ink/10 pt-12 text-center">
        <p className="font-serif text-2xl text-ink">{t.projects.ctaTitle}</p>
        <Link
          href="/about#contact"
          className="mt-6 inline-block bg-espresso px-7 py-3 text-xs uppercase tracking-[0.18em] text-paper transition hover:bg-amber-accent"
        >
          {t.projects.ctaButton}
        </Link>
      </div>
    </article>
  );
}