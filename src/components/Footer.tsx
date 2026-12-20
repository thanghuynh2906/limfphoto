import Link from "next/link";
import type { Profile } from "@/sanity/lib/queries";

export default function Footer({ profile }: { profile: Profile | null }) {
  return (
    <footer className="bg-espresso text-paper/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl text-paper">limfphoto</p>
          <p className="mt-3 text-sm leading-relaxed text-paper/65">
            {profile?.tagline || "Storytelling Photography — Ghi lại ánh sáng, cảm xúc và những câu chuyện đời thường."}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">Khám phá</p>
          <div className="flex flex-col gap-2 pt-1">
            <Link href="/projects" className="hover:text-paper">Dự án đã chụp</Link>
            <Link href="/services" className="hover:text-paper">Hạng mục chụp</Link>
            <Link href="/about" className="hover:text-paper">Thông tin & Liên hệ</Link>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-[11px] uppercase tracking-[0.2em] text-paper/45">Kết nối</p>
          <div className="flex flex-col gap-2 pt-1">
            <a href={profile?.instagramMain || "https://www.instagram.com/limf.photo/"} target="_blank" rel="noreferrer" className="hover:text-paper">
              Instagram · @limf.photo
            </a>
            <a href={profile?.instagramSecondary || "https://www.instagram.com/cametory/"} target="_blank" rel="noreferrer" className="hover:text-paper">
              Instagram · @cametory
            </a>
            {profile?.email && <a href={`mailto:${profile.email}`} className="hover:text-paper">{profile.email}</a>}
            {profile?.zaloUrl && (
              <a href={profile.zaloUrl} target="_blank" rel="noreferrer" className="hover:text-paper">
                Zalo · {profile?.phone || "Nhắn tin trực tiếp"}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/40">
        © {new Date().getFullYear()} limfphoto. All rights reserved.
      </div>
    </footer>
  );
}