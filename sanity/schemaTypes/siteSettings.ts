import { defineType, defineField } from "sanity";
import AiTranslateInput from "../components/AiTranslateInput";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Cài đặt Trang chủ & Chân trang",
  type: "document",
  groups: [
    { name: "hero", title: "Trang chủ (Hero)", default: true },
    { name: "typography", title: "Font chữ" },
    { name: "footer", title: "Chân trang (Footer)" },
  ],
  fields: [
    defineField({
      name: "heroTitle",
      title: "Tiêu đề Hero (Tiếng Việt)",
      type: "string",
      group: "hero",
      initialValue: "Lưu giữ những khoảnh khắc chân thật nhất",
    }),
    defineField({
      name: "heroTitleEn",
      title: "Tiêu đề Hero (Tiếng Anh)",
      type: "string",
      group: "hero",
      components: { input: (p) => AiTranslateInput({ ...p, sourceField: "heroTitle" }) },
    }),
    defineField({ name: "heroSubtitle", title: "Mô tả ngắn Hero (Tiếng Việt)", type: "text", rows: 2, group: "hero" }),
    defineField({
      name: "heroSubtitleEn",
      title: "Mô tả ngắn Hero (Tiếng Anh)",
      type: "text",
      rows: 2,
      group: "hero",
      components: { input: (p) => AiTranslateInput({ ...p, sourceField: "heroSubtitle", multiline: true, rows: 2 }) },
    }),
    defineField({ name: "heroImage", title: "Ảnh bìa lớn (Hero)", type: "image", options: { hotspot: true }, group: "hero" }),

    defineField({
      name: "fontStyle",
      title: "Phong cách font chữ toàn trang",
      type: "string",
      group: "typography",
      initialValue: "editorial",
      options: {
        list: [
          { title: "Tạp chí nghệ thuật (Playfair Display + Be Vietnam Pro)", value: "editorial" },
          { title: "Tối giản hiện đại (Be Vietnam Pro toàn trang)", value: "modern" },
          { title: "Cổ điển ấm áp (Lora + Be Vietnam Pro)", value: "classic" },
        ],
        layout: "radio",
      },
    }),

    defineField({
      name: "footerLayout",
      title: "Bố cục chân trang",
      type: "string",
      group: "footer",
      initialValue: "three-col",
      options: {
        list: [
          { title: "3 cột tiêu chuẩn (Thương hiệu · Khám phá · Kết nối)", value: "three-col" },
          { title: "2 cột gọn gàng (Thương hiệu & Mô tả · Liên kết nhanh)", value: "two-col" },
          { title: "Căn giữa tối giản (Photobook)", value: "centered" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "footerTheme",
      title: "Màu sắc chân trang (chọn nhanh)",
      type: "string",
      group: "footer",
      initialValue: "espresso",
      options: {
        list: [
          { title: "Nâu Espresso tối (#1A1715)", value: "espresso" },
          { title: "Cát ấm trung tính (#EAE3D7)", value: "sand" },
          { title: "Giấy kem sáng (#F5F1EA)", value: "paper" },
          { title: "Xanh rêu rừng thông (#1F2A24)", value: "forest" },
          { title: "Nâu đất ấm (#3A2E28)", value: "earth" },
        ],
      },
    }),
    defineField({ name: "footerBgColor", title: "Mã màu nền tùy chỉnh (VD: #2B241F)", type: "string", group: "footer" }),
    defineField({ name: "footerTextColor", title: "Mã màu chữ tùy chỉnh (VD: #F5F1EA)", type: "string", group: "footer" }),
    defineField({ name: "footerBrandName", title: "Tên hiển thị ở chân trang", type: "string", group: "footer", initialValue: "limfphoto" }),
    defineField({ name: "footerDescription", title: "Mô tả ngắn ở chân trang (Tiếng Việt)", type: "text", rows: 2, group: "footer" }),
    defineField({
      name: "footerDescriptionEn",
      title: "Mô tả ngắn ở chân trang (Tiếng Anh)",
      type: "text",
      rows: 2,
      group: "footer",
      components: { input: (p) => AiTranslateInput({ ...p, sourceField: "footerDescription", multiline: true, rows: 2 }) },
    }),
    defineField({ name: "footerAddress", title: "Địa chỉ / Khu vực hiển thị thêm (Tiếng Việt)", type: "string", group: "footer" }),
    defineField({
      name: "footerAddressEn",
      title: "Địa chỉ / Khu vực hiển thị thêm (Tiếng Anh)",
      type: "string",
      group: "footer",
      components: { input: (p) => AiTranslateInput({ ...p, sourceField: "footerAddress" }) },
    }),
    defineField({ name: "footerExploreTitle", title: "Tiêu đề cột Khám phá (Tiếng Việt)", type: "string", group: "footer", initialValue: "Khám phá" }),
    defineField({
      name: "footerExploreTitleEn",
      title: "Tiêu đề cột Khám phá (Tiếng Anh)",
      type: "string",
      group: "footer",
      initialValue: "Explore",
      components: { input: (p) => AiTranslateInput({ ...p, sourceField: "footerExploreTitle" }) },
    }),
    defineField({ name: "footerConnectTitle", title: "Tiêu đề cột Kết nối (Tiếng Việt)", type: "string", group: "footer", initialValue: "Kết nối" }),
    defineField({
      name: "footerConnectTitleEn",
      title: "Tiêu đề cột Kết nối (Tiếng Anh)",
      type: "string",
      group: "footer",
      initialValue: "Connect",
      components: { input: (p) => AiTranslateInput({ ...p, sourceField: "footerConnectTitle" }) },
    }),
    defineField({ name: "footerShowInstagramMain", title: "Hiển thị @limf.photo", type: "boolean", group: "footer", initialValue: true }),
    defineField({ name: "footerShowInstagramSecondary", title: "Hiển thị @cametory", type: "boolean", group: "footer", initialValue: true }),
    defineField({ name: "footerShowEmail", title: "Hiển thị Email", type: "boolean", group: "footer", initialValue: true }),
    defineField({ name: "footerShowZalo", title: "Hiển thị Zalo / SĐT", type: "boolean", group: "footer", initialValue: true }),
    defineField({ name: "footerShowMessenger", title: "Hiển thị Facebook / Messenger", type: "boolean", group: "footer", initialValue: true }),
    defineField({
      name: "footerExtraLinks",
      title: "Liên kết bổ sung ở chân trang (Facebook, TikTok, Threads...)",
      type: "array",
      group: "footer",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Tên hiển thị (VD: Facebook · limfphoto)", type: "string" },
            { name: "url", title: "Đường dẫn (https://...)", type: "url" },
          ],
        },
      ],
    }),
    defineField({
      name: "footerCopyright",
      title: "Dòng bản quyền dưới cùng",
      type: "string",
      group: "footer",
      initialValue: "© 2026 limfphoto. All rights reserved.",
    }),
  ],
});