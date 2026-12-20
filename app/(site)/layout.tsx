import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSiteData } from "@/sanity/lib/queries";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getSiteData();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer profile={profile} />
    </div>
  );
}