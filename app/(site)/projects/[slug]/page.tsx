import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, CATEGORY_LABELS, type GalleryImage } from "@/sanity/lib/queries";
import ProjectGallery from "@/components/ProjectGallery";

export const revalidate = 60;

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const allImages: GalleryImage[] = project.gallery?.length
    ? project.gallery
    : project.coverImage
      ? [project.coverImage as GalleryImage]
      : [];

  return (
    <article className="mx-auto max-w-5xl px-6 py-16">
      <Link href="/projects" className="text-xs uppercase tracking-[0.18em] text-taupe hover:text-ink">
        ← Quay lại danh sách dự án
      </Link>

      <header className="mt-8 border-b border-ink/10 pb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-accent">
          {CATEGORY_LABELS[project.category] || project.category}
          {project.location ? ` · ${project.location}` : ""}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-6xl">{project.title}</h1>
        {project.story && (
          <p className="mt-5 max-w-2xl whitespace-pre-line text-sm leading-loose text-taupe sm:text-base">{project.story}</p>
        )}
      </header>

      <div className="mt-12">
        <ProjectGallery images={allImages} title={project.title} />
      </div>

      <div className="mt-20 border-t border-ink/10 pt-12 text-center">
        <p className="font-serif text-2xl text-ink">Bạn muốn thực hiện một bộ ảnh mang bầu không khí tương tự?</p>
        <Link
          href="/about#contact"
          className="mt-6 inline-block bg-espresso px-7 py-3 text-xs uppercase tracking-[0.18em] text-paper transition hover:bg-amber-accent"
        >
          Trao đổi lịch chụp với limfphoto
        </Link>
      </div>
    </article>
  );
}