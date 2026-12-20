import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Cài đặt Trang chủ",
  type: "document",
  fields: [
    defineField({
      name: "heroTitle",
      title: "Tiêu đề Hero",
      type: "string",
      initialValue: "Lưu giữ những khoảnh khắc chân thật nhất",
    }),
    defineField({ name: "heroSubtitle", title: "Mô tả ngắn Hero", type: "text", rows: 2 }),
    defineField({ name: "heroImage", title: "Ảnh bìa lớn (Hero)", type: "image", options: { hotspot: true } }),
  ],
});