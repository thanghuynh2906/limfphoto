import ProjectGrid from "@/components/ProjectGrid";
import { getAllProjects } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">Portfolio</p>
      <h1 className="mt-2 font-serif text-5xl text-ink">Các dự án đã thực hiện</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-taupe">
        Tuyển tập những câu chuyện về cặp đôi, ảnh cưới tự nhiên, chân dung và không gian đời sống từ @limf.photo & @cametory.
      </p>
      <div className="mt-12">
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}