import type { Metadata } from "next";
import { Lora, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-lora",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  title: "limfphoto — Nhiếp ảnh kể chuyện | Storytelling Photography",
  description: "Couple, Pre-wedding, Chân dung và Không gian đời sống tại Đà Lạt & toàn quốc.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${lora.variable} ${beVietnam.variable}`}>
      <body className="bg-paper text-ink font-sans antialiased selection:bg-amber-accent selection:text-paper">
        {children}
      </body>
    </html>
  );
}