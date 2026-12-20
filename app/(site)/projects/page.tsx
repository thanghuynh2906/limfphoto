import ProjectsView from "@/components/ProjectsView";
import { getAllProjects } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  return <ProjectsView projects={projects} />;
}