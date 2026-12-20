import { defineType, defineField } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Thông tin cá nhân",
  type: "document",
  fields: [
    defineField({ name: "displayName", title: "Tên / Nghệ danh", type: "string", initialValue: "limfphoto" }),
    defineField({ name: "tagline", title: "Câu định vị ngắn (Tiếng Việt)", type: "string" }),
    defineField({ name: "taglineEn", title: "Câu định vị ngắn (Tiếng Anh)", type: "string" }),
    defineField({ name: "avatar", title: "Ảnh chân dung photographer", type: "image", options: { hotspot: true } }),
    defineField({ name: "shortBio", title: "Giới thiệu ngắn ở Trang chủ (Tiếng Việt)", type: "text", rows: 3 }),
    defineField({ name: "shortBioEn", title: "Giới thiệu ngắn ở Trang chủ (Tiếng Anh)", type: "text", rows: 3 }),
    defineField({ name: "fullBio", title: "Câu chuyện làm nghề (Tiếng Việt)", type: "text", rows: 8 }),
    defineField({ name: "fullBioEn", title: "Câu chuyện làm nghề (Tiếng Anh)", type: "text", rows: 8 }),
    defineField({ name: "location", title: "Khu vực hoạt động (Tiếng Việt)", type: "string", initialValue: "Đà Lạt & Toàn quốc" }),
    defineField({ name: "locationEn", title: "Khu vực hoạt động (Tiếng Anh)", type: "string", initialValue: "Da Lat & Nationwide" }),
    defineField({ name: "workingHours", title: "Thời gian phản hồi (Tiếng Việt)", type: "string", initialValue: "08:00 – 21:00 hằng ngày" }),
    defineField({ name: "workingHoursEn", title: "Thời gian phản hồi (Tiếng Anh)", type: "string", initialValue: "08:00 – 21:00 daily" }),
    defineField({ name: "email", title: "Email nhận lịch chụp", type: "string" }),
    defineField({ name: "phone", title: "Số điện thoại / Zalo", type: "string" }),
    defineField({ name: "zaloUrl", title: "Link Zalo (VD: https://zalo.me/09xxxxxxxx)", type: "url" }),
    defineField({ name: "messengerUrl", title: "Link Facebook / Messenger (không bắt buộc)", type: "url" }),
    defineField({ name: "instagramMain", title: "Link Instagram @limf.photo", type: "url", initialValue: "https://www.instagram.com/limf.photo/" }),
    defineField({ name: "instagramSecondary", title: "Link Instagram @cametory", type: "url", initialValue: "https://www.instagram.com/cametory/" }),
  ],
});