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

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập họ tên và số điện thoại/Zalo." },
        { status: 400 }
      );
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return NextResponse.json(
        { ok: false, error: "Chưa cấu hình WEB3FORMS_ACCESS_KEY trên hệ thống." },
        { status: 500 }
      );
    }

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[limfphoto] Đặt lịch chụp mới từ ${name}`,
        from_name: "limfphoto Website",
        replyto: body.email?.trim() || undefined,
        "Họ và tên": name,
        "Số điện thoại / Zalo": phone,
        "Email khách hàng": body.email?.trim() || "Không cung cấp",
        "Hạng mục chụp": body.service?.trim() || "Chưa chọn",
        "Ngày dự kiến": body.date?.trim() || "Linh hoạt",
        "Địa điểm dự kiến": body.location?.trim() || "Chưa xác định",
        "Ghi chú / Mong muốn": body.message?.trim() || "Không có ghi chú thêm",
      }),
    });

    const data = (await res.json()) as { success?: boolean; message?: string };
    if (!res.ok || !data.success) {
      return NextResponse.json(
        { ok: false, error: data.message || "Không thể gửi email lúc này." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Lỗi kết nối máy chủ." },
      { status: 500 }
    );
  }
}