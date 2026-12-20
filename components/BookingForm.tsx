"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Check, Copy } from "lucide-react";
import type { Profile } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

function getZaloLink(profile: Profile): string {
  if (profile.zaloUrl && profile.zaloUrl !== "https://zalo.me/") {
    return profile.zaloUrl;
  }
  const digits = (profile.phone || "").replace(/\D/g, "");
  return digits.length >= 9 ? `https://zalo.me/${digits}` : "https://zalo.me/";
}

export default function BookingForm({ profile }: { profile: Profile }) {
  const { lang, t } = useLanguage();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("couple");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [lastFormatted, setLastFormatted] = useState("");
  const [copied, setCopied] = useState(false);

  const serviceOptions = [
    { value: "couple", label: t.categories.couple },
    { value: "prewedding", label: t.categories.prewedding },
    { value: "portrait", label: t.categories.portrait },
    { value: "lifestyle", label: t.categories.lifestyle },
    { value: "other", label: t.booking.otherService },
  ];

  const getServiceLabel = () => serviceOptions.find((o) => o.value === service)?.label || service;

  const buildBookingText = () => {
    const lines =
      lang === "vi"
        ? [
            "Xin chào limfphoto, mình muốn đặt lịch chụp với thông tin sau:",
            `- Họ tên: ${name.trim()}`,
            `- SĐT / Zalo: ${phone.trim()}`,
            email.trim() ? `- Email: ${email.trim()}` : null,
            `- Hạng mục: ${getServiceLabel()}`,
            date ? `- Ngày dự kiến: ${date}` : null,
            location.trim() ? `- Địa điểm: ${location.trim()}` : null,
            message.trim() ? `- Ý tưởng / Ghi chú: ${message.trim()}` : null,
          ]
        : [
            "Hello limfphoto, I would like to inquire about a photo session:",
            `- Name: ${name.trim()}`,
            `- Phone / Zalo: ${phone.trim()}`,
            email.trim() ? `- Email: ${email.trim()}` : null,
            `- Session type: ${getServiceLabel()}`,
            date ? `- Preferred date: ${date}` : null,
            location.trim() ? `- Location: ${location.trim()}` : null,
            message.trim() ? `- Notes: ${message.trim()}` : null,
          ];
    return lines.filter(Boolean).join("\n");
  };

  const handleEmailSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !phone.trim()) {
      setStatus({ type: "error", text: t.booking.missingRequired });
      return;
    }

    const formatted = buildBookingText();
    setLastFormatted(formatted);
    setSubmitting(true);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          service: getServiceLabel(),
          date,
          location,
          message,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; mode?: "email" | "mailto" };

      if (res.ok && data.mode === "email") {
        setStatus({ type: "success", text: t.booking.emailSuccess });
        setName("");
        setPhone("");
        setEmail("");
        setDate("");
        setLocation("");
        setMessage("");
      } else if (res.ok && data.mode === "mailto") {
        const targetEmail = profile.email || "booking@limfphoto.vn";
        const subject = encodeURIComponent(`[limfphoto] Đặt lịch chụp — ${name.trim()}`);
        const body = encodeURIComponent(formatted);
        window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
        setStatus({ type: "success", text: t.booking.mailtoOpened });
      } else {
        setStatus({ type: "error", text: t.booking.errorGeneric });
      }
    } catch {
      setStatus({ type: "error", text: t.booking.errorGeneric });
    } finally {
      setSubmitting(false);
    }
  };

  const handleZaloSubmit = async () => {
    setStatus(null);
    if (!name.trim() || !phone.trim()) {
      setStatus({ type: "error", text: t.booking.missingRequired });
      return;
    }

    const formatted = buildBookingText();
    setLastFormatted(formatted);

    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Trình duyệt chặn clipboard sẽ dùng hộp copy bên dưới
    }

    const zaloLink = getZaloLink(profile);
    window.open(zaloLink, "_blank", "noopener,noreferrer");
    setStatus({ type: "success", text: t.booking.zaloSuccess });
  };

  const handleCopyAgain = async () => {
    if (!lastFormatted) return;
    try {
      await navigator.clipboard.writeText(lastFormatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  const inputClass =
    "mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-taupe/60 focus:border-amber-accent focus:outline-none transition";

  return (
    <form onSubmit={handleEmailSubmit} className="border border-ink/15 bg-paper p-6 sm:p-8">
      <h3 className="font-serif text-2xl text-ink">{t.booking.formTitle}</h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.booking.nameLabel}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.booking.namePlaceholder}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.booking.phoneLabel}</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.booking.phonePlaceholder}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.booking.emailLabel}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.booking.emailPlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.booking.serviceLabel}</label>
          <select value={service} onChange={(e) => setService(e.target.value)} className={inputClass}>
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.booking.dateLabel}</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.booking.locationLabel}</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={t.booking.locationPlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="text-[11px] uppercase tracking-[0.16em] text-taupe">{t.booking.messageLabel}</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.booking.messagePlaceholder}
          className={inputClass}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="flex flex-1 items-center justify-center gap-2 bg-espresso px-5 py-3.5 text-xs uppercase tracking-[0.16em] text-paper transition hover:bg-amber-accent disabled:opacity-60"
        >
          <Mail size={15} />
          <span>{submitting ? t.booking.sending : t.booking.submitEmail}</span>
        </button>

        <button
          type="button"
          onClick={handleZaloSubmit}
          className="flex flex-1 items-center justify-center gap-2 border border-ink bg-sand/40 px-5 py-3.5 text-xs uppercase tracking-[0.16em] text-ink transition hover:bg-espresso hover:text-paper"
        >
          <MessageCircle size={15} />
          <span>{t.booking.submitZalo}</span>
        </button>
      </div>

      {status && (
        <div
          className={`mt-5 border p-4 text-sm leading-relaxed ${
            status.type === "success"
              ? "border-amber-accent/40 bg-sand/50 text-ink"
              : "border-red-800/30 bg-red-50/70 text-red-900"
          }`}
        >
          <p>{status.text}</p>
          {status.type === "success" && lastFormatted && (
            <button
              type="button"
              onClick={handleCopyAgain}
              className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-amber-accent hover:underline"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? t.booking.copied : t.booking.copyMessage}</span>
            </button>
          )}
        </div>
      )}
    </form>
  );
}