import { defineType, defineField } from "sanity";

export const service = defineType({
  name: "service",
  title: "Hạng mục chụp",
  type: "document",
  fields: [
    defineField({ name: "order", title: "Thứ tự hiển thị", type: "number", initialValue: 1 }),
    defineField({ name: "title", title: "Tên hạng mục (Tiếng Việt)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "titleEn", title: "Tên hạng mục (Tiếng Anh)", type: "string" }),
    defineField({ name: "subtitle", title: "Mô tả 1 dòng (Tiếng Việt)", type: "string" }),
    defineField({ name: "subtitleEn", title: "Mô tả 1 dòng (Tiếng Anh)", type: "string" }),
    defineField({ name: "coverImage", title: "Ảnh đại diện (tỷ lệ dọc 4:5)", type: "image", options: { hotspot: true } }),
    defineField({ name: "priceNote", title: "Mức giá tham khảo (Tiếng Việt)", type: "string" }),
    defineField({ name: "priceNoteEn", title: "Mức giá tham khảo (Tiếng Anh)", type: "string" }),
    defineField({ name: "description", title: "Chi tiết hạng mục (Tiếng Việt)", type: "text", rows: 4 }),
    defineField({ name: "descriptionEn", title: "Chi tiết hạng mục (Tiếng Anh)", type: "text", rows: 4 }),
    defineField({ name: "deliverables", title: "Sản phẩm bàn giao (Tiếng Việt)", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "deliverablesEn", title: "Sản phẩm bàn giao (Tiếng Anh)", type: "array", of: [{ type: "string" }] }),
  ],
});