import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getSiteData } from "@/sanity/lib/queries";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getSiteData();
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer profile={profile} />
        <FloatingContact profile={profile} />
      </div>
    </LanguageProvider>
  );
}