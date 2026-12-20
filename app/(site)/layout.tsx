import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getSiteData } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { settings, profile } = await getSiteData();
  const fontStyle = settings.fontStyle || "editorial";

  return (
    <LanguageProvider>
      <div data-font-style={fontStyle} className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer profile={profile} settings={settings} />
        <FloatingContact profile={profile} />
      </div>
    </LanguageProvider>
  );
}