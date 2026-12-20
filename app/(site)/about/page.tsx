import Image from "next/image";
import { getSiteData } from "@/sanity/lib/queries";
import { getMediaUrl } from "@/lib/media";

export const revalidate = 60;

export default async function AboutPage() {
  const { profile } = await getSiteData();
  const avatarSrc = getMediaUrl(profile.avatar, 1000, 88);

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid items-start gap-12 md:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand md:col-span-5">
          {avatarSrc && <Image src={avatarSrc} alt={profile.displayName || "limfphoto"} fill className="object-cover" />}
        </div>

        <div className="md:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">About</p>
          <h1 className="mt-2 font-serif text-5xl text-ink">{profile.displayName || "limfphoto"}</h1>
          <p className="mt-3 text-sm text-amber-accent">{profile.location || "Đà Lạt & Toàn quốc"}</p>

          <div className="mt-6 whitespace-pre-line text-sm leading-loose text-taupe sm:text-base">
            {profile.fullBio || profile.shortBio}
          </div>
        </div>
      </div>

      <section id="contact" className="mt-24 border border-ink/15 bg-sand/50 p-8 sm:p-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">Booking & Contact</p>
        <h2 className="mt-2 font-serif text-4xl text-ink">Đặt lịch chụp cùng limfphoto</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-taupe">
          Gửi cho mình ngày dự kiến, hạng mục bạn quan tâm và vài ý tưởng ban đầu — mình sẽ phản hồi kèm bảng giá chi tiết trong ngày.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a href={profile.zaloUrl || "#"} target="_blank" rel="noreferrer" className="border border-ink/20 bg-paper p-5 transition hover:border-amber-accent">
            <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">Nhanh nhất · Zalo / Điện thoại</p>
            <p className="mt-1 font-serif text-2xl text-ink">{profile.phone || "Nhắn qua Zalo"}</p>
          </a>

          <a href={profile.email ? `mailto:${profile.email}` : "#"} className="border border-ink/20 bg-paper p-5 transition hover:border-amber-accent">
            <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">Email công việc</p>
            <p className="mt-1 font-serif text-2xl text-ink">{profile.email || "booking@limfphoto.vn"}</p>
          </a>

          <a href={profile.instagramMain || "https://www.instagram.com/limf.photo/"} target="_blank" rel="noreferrer" className="border border-ink/20 bg-paper p-5 transition hover:border-amber-accent">
            <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">Couple & Pre-wedding</p>
            <p className="mt-1 font-serif text-2xl text-ink">@limf.photo</p>
          </a>

          <a href={profile.instagramSecondary || "https://www.instagram.com/cametory/"} target="_blank" rel="noreferrer" className="border border-ink/20 bg-paper p-5 transition hover:border-amber-accent">
            <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">Space, Lifestyle & F&B</p>
            <p className="mt-1 font-serif text-2xl text-ink">@cametory</p>
          </a>
        </div>
      </section>
    </div>
  );
}