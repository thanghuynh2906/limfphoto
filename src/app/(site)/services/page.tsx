import Image from "next/image";
import Link from "next/link";
import { getServices } from "@/sanity/lib/queries";
import { getMediaUrl } from "@/lib/media";

export const revalidate = 60;

const STEPS = [
  { num: "01", title: "Trao đổi concept", desc: "Lắng nghe câu chuyện, chọn bối cảnh, trang phục và khung giờ ánh sáng đẹp nhất." },
  { num: "02", title: "Buổi chụp tự nhiên", desc: "Hướng dẫn nhẹ nhàng, ưu tiên tương tác thật thay vì tạo dáng gò bó." },
  { num: "03", title: "Tuyển chọn ảnh", desc: "Gửi toàn bộ ảnh gốc phân loại gọn gàng để bạn cùng chọn ra những khung hình ưng ý." },
  { num: "04", title: "Hậu kỳ & bàn giao", desc: "Chỉnh màu tỉ mỉ theo phong cách điện ảnh của limfphoto và gửi file chất lượng cao." },
];

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">Services</p>
      <h1 className="mt-2 font-serif text-5xl text-ink">Các hạng mục chụp</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-taupe">
        Mỗi buổi chụp đều được chuẩn bị riêng theo câu chuyện và nhịp điệu của bạn.
      </p>

      <div className="mt-16 space-y-20">
        {services.map((s, idx) => {
          const coverSrc = getMediaUrl(s.coverImage, 1000, 85);
          return (
            <div key={s._id} className="grid items-center gap-10 border-b border-ink/10 pb-16 md:grid-cols-12">
              <div className={`relative aspect-[4/5] overflow-hidden bg-sand md:col-span-5 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                {coverSrc && <Image src={coverSrc} alt={s.title} fill className="object-cover" />}
              </div>
              <div className="md:col-span-7">
                <span className="text-xs uppercase tracking-[0.2em] text-amber-accent">0{idx + 1}</span>
                <h2 className="mt-2 font-serif text-4xl text-ink">{s.title}</h2>
                {s.priceNote && <p className="mt-2 text-sm font-medium text-ink">{s.priceNote}</p>}
                <p className="mt-4 whitespace-pre-line text-sm leading-loose text-taupe">{s.description}</p>

                {s.deliverables && s.deliverables.length > 0 && (
                  <ul className="mt-6 space-y-2 border-t border-ink/10 pt-5 text-sm text-ink">
                    {s.deliverables.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-amber-accent">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <Link
                  href="/about#contact"
                  className="mt-8 inline-block border border-ink px-6 py-3 text-xs uppercase tracking-[0.18em] transition hover:bg-espresso hover:text-paper"
                >
                  Nhận tư vấn gói này
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-24 bg-sand/60 p-8 sm:p-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">Workflow</p>
        <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">Quy trình làm việc</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((st) => (
            <div key={st.num}>
              <span className="font-serif text-3xl text-amber-accent">{st.num}</span>
              <h3 className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-ink">{st.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-taupe">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}