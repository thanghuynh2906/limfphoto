import { defineType, defineField } from "sanity";

export const PROJECT_CATEGORIES = [
  { title: "Couple & Intimate", value: "couple" },
  { title: "Pre-wedding & Elopement", value: "prewedding" },
  { title: "Portrait & Editorial", value: "portrait" },
  { title: "Space, Lifestyle & F&B", value: "lifestyle" },
];

export const project = defineType({
  name: "project",
  title: "Dự án đã chụp",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Tên bộ ảnh / Dự án", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Đường dẫn (Slug)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "featured", title: "Hiển thị ở Trang chủ", type: "boolean", initialValue: true }),
    defineField({
      name: "category",
      title: "Thể loại",
      type: "string",
      options: { list: PROJECT_CATEGORIES },
      validation: (r) => r.required(),
    }),
    defineField({ name: "year", title: "Năm chụp", type: "string", initialValue: "2026" }),
    defineField({ name: "location", title: "Địa điểm", type: "string" }),
    defineField({ name: "coverImage", title: "Ảnh bìa dự án", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "story", title: "Câu chuyện / Mô tả bộ ảnh", type: "text", rows: 4 }),
    defineField({
      name: "gallery",
      title: "Danh sách ảnh trong dự án (kéo thả nhiều ảnh)",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "caption", type: "string", title: "Chú thích" }] }],
      options: { layout: "grid" },
    }),
  ],
});