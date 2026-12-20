import { notFound } from "next/navigation";
import ProjectDetailView from "@/components/ProjectDetailView";
import { getProjectBySlug, type GalleryImage } from "@/sanity/lib/queries";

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

  return <ProjectDetailView project={project} images={allImages} />;
}