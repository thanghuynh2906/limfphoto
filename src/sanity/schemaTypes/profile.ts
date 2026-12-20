import { defineType, defineField } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Thông tin cá nhân",
  type: "document",
  fields: [
    defineField({ name: "displayName", title: "Tên / Nghệ danh", type: "string", initialValue: "limfphoto" }),
    defineField({ name: "tagline", title: "Câu định vị ngắn", type: "string" }),
    defineField({ name: "avatar", title: "Ảnh chân dung photographer", type: "image", options: { hotspot: true } }),
    defineField({ name: "shortBio", title: "Giới thiệu ngắn (Trang chủ)", type: "text", rows: 3 }),
    defineField({ name: "fullBio", title: "Câu chuyện làm nghề (Trang Giới thiệu)", type: "text", rows: 8 }),
    defineField({ name: "location", title: "Khu vực hoạt động", type: "string", initialValue: "Đà Lạt & Toàn quốc" }),
    defineField({ name: "email", title: "Email liên hệ", type: "string" }),
    defineField({ name: "phone", title: "Số điện thoại / Zalo", type: "string" }),
    defineField({ name: "zaloUrl", title: "Link Zalo (https://zalo.me/...)", type: "url" }),
    defineField({
      name: "instagramMain",
      title: "Link Instagram @limf.photo",
      type: "url",
      initialValue: "https://www.instagram.com/limf.photo/",
    }),
    defineField({
      name: "instagramSecondary",
      title: "Link Instagram @cametory",
      type: "url",
      initialValue: "https://www.instagram.com/cametory/",
    }),
  ],
});