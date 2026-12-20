import { NextResponse } from "next/server";

interface BookingPayload {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  date?: string;
  location?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as BookingPayload;
    const name = body.name?.trim() || "";
    const phone = body.phone?.trim() || "";
    const email = body.email?.trim() || "";
    const service = body.service?.trim() || "";
    const date = body.date?.trim() || "";
    const location = body.location?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !phone) {
      return NextResponse.json({ ok: false, error: "MISSING_FIELDS" }, { status: 400 });
    }

    const summaryText = [
      `Khách hàng: ${name}`,
      `SĐT / Zalo: ${phone}`,
      email ? `Email: ${email}` : null,
      `Hạng mục chụp: ${service || "Chưa chọn"}`,
      date ? `Ngày dự kiến: ${date}` : null,
      location ? `Địa điểm: ${location}` : null,
      message ? `Ghi chú / Ý tưởng:\n${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3Key) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[limfphoto] Yêu cầu đặt lịch mới từ ${name}`,
          from_name: "limfphoto Website",
          replyto: email || undefined,
          message: summaryText,
        }),
      });
      if (res.ok) {
        return NextResponse.json({ ok: true, mode: "email" });
      }
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.BOOKING_TO_EMAIL;
    if (resendKey && toEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.BOOKING_FROM_EMAIL || "limfphoto <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email || undefined,
          subject: `[limfphoto] Đặt lịch chụp mới: ${name} (${service || "Tư vấn"})`,
          text: summaryText,
        }),
      });
      if (res.ok) {
        return NextResponse.json({ ok: true, mode: "email" });
      }
    }

    return NextResponse.json({ ok: true, mode: "mailto" });
  } catch {
    return NextResponse.json({ ok: false, error: "SERVER_ERROR" }, { status: 500 });
  }
}