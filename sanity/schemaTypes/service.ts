import { defineType, defineField } from "sanity";

export const service = defineType({
  name: "service",
  title: "Hạng mục chụp",
  type: "document",
  fields: [
    defineField({ name: "order", title: "Thứ tự hiển thị", type: "number", initialValue: 1 }),
    defineField({ name: "title", title: "Tên hạng mục", type: "string", validation: (r) => r.required() }),
    defineField({ name: "subtitle", title: "Mô tả 1 dòng", type: "string" }),
    defineField({ name: "coverImage", title: "Ảnh đại diện (tỷ lệ dọc 4:5)", type: "image", options: { hotspot: true } }),
    defineField({ name: "priceNote", title: "Mức giá tham khảo", type: "string" }),
    defineField({ name: "description", title: "Chi tiết hạng mục", type: "text", rows: 4 }),
    defineField({ name: "deliverables", title: "Sản phẩm bàn giao", type: "array", of: [{ type: "string" }] }),
  ],
});