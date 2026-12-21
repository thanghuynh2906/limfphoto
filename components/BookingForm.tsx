"use client";

import { useState } from "react";
import { Mail, MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import type { Profile, ServiceItem } from "@/lib/types";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export default function BookingForm({
  profile,
  services = [],
}: {
  profile?: Profile | null;
  services?: ServiceItem[];
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const digits = (profile?.phone || "").replace(/\D/g, "");
  const zaloHref =
    profile?.zaloUrl && profile.zaloUrl !== "https://zalo.me/"
      ? profile.zaloUrl
      : digits.length >= 9
        ? `https://zalo.me/${digits}`
        : "https://zalo.me/0349173392";

  const validateBasic = () => {
    if (!name.trim() || !phone.trim()) {
      setStatus({
        type: "error",
        text: isEn
          ? "Please enter your name and phone/Zalo number."
          : "Vui lòng nhập họ tên và số điện thoại / Zalo để mình liên hệ lại.",
      });
      return false;
    }
    return true;
  };

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateBasic()) return;

    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, service, date, location, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (res.ok && data.ok) {
        setStatus({
          type: "success",
          text: isEn
            ? "Thank you! Your inquiry has been sent. I will get back to you shortly."
            : "Đã gửi yêu cầu thành công! Mình sẽ phản hồi bạn trong thời gian sớm nhất.",
        });
        setName("");
        setPhone("");
        setEmail("");
        setService("");
        setDate("");
        setLocation("");
        setMessage("");
      } else {
        setStatus({
          type: "error",
          text:
            data.error ||
            (isEn
              ? "Could not send email right now. Please try Zalo instead."
              : "Chưa gửi được qua Email lúc này. Bạn có thể bấm Gửi qua Zalo nhé."),
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: isEn
          ? "Network error. Please try again or reach out via Zalo."
          : "Lỗi kết nối mạng. Vui lòng thử lại hoặc gửi qua Zalo.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendZalo = async () => {
    if (!validateBasic()) return;

    const summary = [
      "Chào limfphoto, mình muốn đặt lịch chụp:",
      `- Họ tên: ${name.trim()}`,
      `- SĐT/Zalo: ${phone.trim()}`,
      email.trim() ? `- Email: ${email.trim()}` : null,
      service.trim() ? `- Hạng mục: ${service.trim()}` : null,
      date.trim() ? `- Ngày dự kiến: ${date.trim()}` : null,
      location.trim() ? `- Địa điểm: ${location.trim()}` : null,
      message.trim() ? `- Ghi chú: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setStatus({
        type: "success",
        text: isEn
          ? "Booking details copied! Just paste (Ctrl+V) into the Zalo chat window."
          : "Đã sao chép sẵn thông tin đặt lịch! Bạn chỉ cần Dán (Paste) vào khung chat Zalo vừa mở nhé.",
      });
    } catch {
      setStatus({
        type: "success",
        text: isEn
          ? "Opening Zalo chat..."
          : "Đang mở khung chat Zalo...",
      });
    }

    window.open(zaloHref, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-taupe/60 transition-colors focus:border-amber-accent focus:outline-none";
  const labelClass = "mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-taupe";

  return (
    <form onSubmit={handleSendEmail} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>{isEn ? "Full Name *" : "Họ và tên *"}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isEn ? "Your name" : "Nguyễn Văn A"}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>{isEn ? "Phone / Zalo *" : "Số điện thoại / Zalo *"}</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09xx xxx xxx"
            className={inputClass}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>{isEn ? "Session Type" : "Hạng mục chụp"}</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass}
          >
            <option value="">{isEn ? "Select a session..." : "Chọn hạng mục..."}</option>
            {services.length > 0 ? (
              services.map((s) => {
                const title = pickLang(lang, s.title, s.titleEn) || s.title;
                return (
                  <option key={s._id} value={title}>
                    {title}
                  </option>
                );
              })
            ) : (
              <>
                <option value="Couple">Couple / Đời thường</option>
                <option value="Pre-wedding">Ảnh cưới & Pre-wedding</option>
                <option value="Portrait">Chân dung / Portrait</option>
                <option value="Lifestyle & F&B">Không gian, Đời sống & F&B</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>{isEn ? "Preferred Date" : "Ngày dự kiến"}</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>{isEn ? "Location" : "Địa điểm dự kiến"}</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={isEn ? "Da Lat, HCMC..." : "Đà Lạt, TP.HCM..."}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>{isEn ? "Your Story / Notes" : "Chia sẻ thêm về buổi chụp"}</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isEn
              ? "Tell me about your vision, vibe, or any questions..."
              : "Phong cách bạn thích, số lượng người, khung giờ mong muốn..."
          }
          className={inputClass}
        />
      </div>

      {status && (
        <div
          className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs leading-relaxed ${
            status.type === "success"
              ? "border-emerald-700/20 bg-emerald-50/70 text-emerald-900"
              : "border-red-700/20 bg-red-50/70 text-red-900"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <div className="grid gap-3 pt-2 sm:grid-cols-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-amber-accent disabled:opacity-60"
        >
          <Mail size={15} />
          <span>
            {submitting
              ? isEn
                ? "Sending..."
                : "Đang gửi..."
              : isEn
                ? "Send via Email"
                : "Gửi qua Email"}
          </span>
        </button>

        <button
          type="button"
          onClick={handleSendZalo}
          className="flex items-center justify-center gap-2 rounded-full border border-espresso/25 bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-amber-accent hover:text-amber-accent"
        >
          <MessageCircle size={15} />
          <span>{isEn ? "Send via Zalo" : "Gửi qua Zalo"}</span>
        </button>
      </div>
    </form>
  );
}