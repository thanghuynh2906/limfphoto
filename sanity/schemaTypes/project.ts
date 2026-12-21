import { defineType, defineField, type StringInputProps } from "sanity";
import AiTranslateInput from "../components/AiTranslateInput";

export const PROJECT_CATEGORIES = [
  { title: "Cặp đôi & Đời thường (Couple)", value: "couple" },
  { title: "Ảnh cưới & Pre-wedding", value: "prewedding" },
  { title: "Chân dung & Tạp chí (Portrait)", value: "portrait" },
  { title: "Không gian, Đời sống & F&B", value: "lifestyle" },
];

export const project = defineType({
  name: "project",
  title: "Dự án đã chụp",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Tên bộ ảnh (Tiếng Việt)", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "titleEn",
      title: "Tên bộ ảnh (Tiếng Anh)",
      type: "string",
      components: { input: (p: StringInputProps) => AiTranslateInput({ ...p, sourceField: "title" }) },
    }),
    defineField({ name: "slug", title: "Đường dẫn (Slug)", type: "slug", options: { source: "title", maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: "featured", title: "Hiển thị ở Trang chủ", type: "boolean", initialValue: true }),
    defineField({ name: "category", title: "Thể loại", type: "string", options: { list: PROJECT_CATEGORIES }, validation: (r) => r.required() }),
    defineField({ name: "year", title: "Năm chụp", type: "string", initialValue: "2026" }),
    defineField({ name: "location", title: "Địa điểm (Tiếng Việt)", type: "string" }),
    defineField({
      name: "locationEn",
      title: "Địa điểm (Tiếng Anh)",
      type: "string",
      components: { input: (p: StringInputProps) => AiTranslateInput({ ...p, sourceField: "location" }) },
    }),
    defineField({ name: "coverImage", title: "Ảnh bìa dự án", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "story", title: "Câu chuyện / Mô tả bộ ảnh (Tiếng Việt)", type: "text", rows: 4 }),
    defineField({
      name: "storyEn",
      title: "Câu chuyện / Mô tả bộ ảnh (Tiếng Anh)",
      type: "text",
      rows: 4,
      components: { input: (p: StringInputProps) => AiTranslateInput({ ...p, sourceField: "story", multiline: true, rows: 4 }) },
    }),
    defineField({
      name: "gallery",
      title: "Danh sách ảnh trong dự án (kéo thả nhiều ảnh)",
      type: "array",
      of: [{
        type: "image",
        options: { hotspot: true },
        fields: [
          { name: "caption", type: "string", title: "Chú thích (Tiếng Việt)" },
          {
            name: "captionEn",
            type: "string",
            title: "Chú thích (Tiếng Anh)",
            components: { input: (p: StringInputProps) => AiTranslateInput({ ...p, sourceField: "caption" }) },
          },
        ],
      }],
      options: { layout: "grid" },
    }),
  ],
});