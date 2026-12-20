import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Cài đặt Trang chủ",
  type: "document",
  fields: [
    defineField({ name: "heroTitle", title: "Tiêu đề Hero (Tiếng Việt)", type: "string", initialValue: "Lưu giữ những khoảnh khắc chân thật nhất" }),
    defineField({ name: "heroTitleEn", title: "Tiêu đề Hero (Tiếng Anh - không bắt buộc)", type: "string" }),
    defineField({ name: "heroSubtitle", title: "Mô tả ngắn Hero (Tiếng Việt)", type: "text", rows: 2 }),
    defineField({ name: "heroSubtitleEn", title: "Mô tả ngắn Hero (Tiếng Anh - không bắt buộc)", type: "text", rows: 2 }),
    defineField({ name: "heroImage", title: "Ảnh bìa lớn (Hero)", type: "image", options: { hotspot: true } }),
  ],
});