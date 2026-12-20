"use client";

import ProjectGrid from "./ProjectGrid";
import type { ProjectItem } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

export default function ProjectsView({ projects }: { projects: ProjectItem[] }) {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">{t.projects.kicker}</p>
      <h1 className="mt-2 font-serif text-5xl text-ink">{t.projects.title}</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-taupe">{t.projects.subtitle}</p>
      <div className="mt-12">
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}