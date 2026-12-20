import HomeView from "@/components/HomeView";
import { getSiteData, getFeaturedProjects, getServices } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function HomePage() {
  const [{ settings, profile }, projects, services] = await Promise.all([
    getSiteData(),
    getFeaturedProjects(),
    getServices(),
  ]);

  return <HomeView settings={settings} profile={profile} projects={projects} services={services} />;
}