import AboutView from "@/components/AboutView";
import { getSiteData } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function AboutPage() {
  const { profile } = await getSiteData();
  return <AboutView profile={profile} />;
}