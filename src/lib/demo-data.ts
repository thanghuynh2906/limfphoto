import fs from "node:fs";
import path from "node:path";
import type { DemoImage } from "./media";
import type { Profile, ProjectItem, ServiceItem, SiteSettings } from "@/sanity/lib/queries";

function demoAsset(name: string, caption?: string): DemoImage {
  const dir = path.join(process.cwd(), "public", "demo");
  for (const ext of ["jpg", "jpeg", "png", "webp", "svg"]) {
    if (fs.existsSync(path.join(dir, `${name}.${ext}`))) {
      return { url: `/demo/${name}.${ext}`, _key: `${name}-${ext}`, caption };
    }
  }
  return { url: `/demo/${name}.svg`, _key: `${name}-fallback`, caption };
}

export function getDemoSettings(): SiteSettings {
  return {
    heroTitle: "Lưu giữ những khoảnh khắc chân thật nhất",
    heroSubtitle: "Nhiếp ảnh kể chuyện tại Đà Lạt & toàn quốc — Couple, Pre-wedding, Chân dung và Không gian mang hơi thở điện ảnh chậm rãi.",
    heroImage: demoAsset("hero"),
  };
}

export function getDemoProfile(): Profile {
  return {
    displayName: "limfphoto",
    tagline: "Storytelling Photography — Ánh sáng tự nhiên, cảm xúc gần gũi và những câu chuyện đời thường.",
    avatar: demoAsset("portrait"),
    location: "Đà Lạt & Toàn quốc",
    shortBio: "Mình đứng sau @limf.photo và @cametory. Mình yêu những buổi chiều nắng xiên qua ô cửa gỗ, tiếng gió trên đồi thông và những khoảnh khắc hai người quên mất ống kính đang ở đó.",
    fullBio: "Xin chào, mình là limfphoto.\n\nHai tài khoản @limf.photo và @cametory đại diện cho hai mảnh ghép mình theo đuổi trong nhiếp ảnh: một bên là sự kết nối gần gũi giữa con người với nhau, một bên là nhịp sống chậm rãi của không gian, ánh sáng và những chi tiết đời thường.\n\nDù là buổi chụp cặp đôi tại nhà, một chuyến đi nhỏ giữa rừng thông Đà Lạt hay bộ ảnh cho quán cà phê của bạn, mình luôn ưu tiên sự thoải mái, ánh sáng thực và màu ảnh ấm áp bền vững theo thời gian.",
    email: "booking@limfphoto.vn",
    phone: "09xx xxx xxx",
    zaloUrl: "https://zalo.me/",
    instagramMain: "https://www.instagram.com/limf.photo/",
    instagramSecondary: "https://www.instagram.com/cametory/",
  };
}

export function getDemoServices(): ServiceItem[] {
  return [
    {
      _id: "demo-couple",
      title: "Couple & Intimate",
      subtitle: "Bộ ảnh cặp đôi đời thường tại nhà, dạo phố hoặc ngoại cảnh, ưu tiên tương tác thật.",
      coverImage: demoAsset("couple"),
      priceNote: "Từ 3.500.000đ / buổi",
      description: "Dành cho các cặp đôi muốn lưu lại một ngày bình thường thật đẹp bên nhau mà không cần diễn hay tạo dáng gò bó.",
      deliverables: [
        "Thời lượng chụp 2 – 3 giờ tại 1–2 bối cảnh",
        "Toàn bộ ảnh gốc chọn lọc để xem và lưu giữ",
        "35 – 50 ảnh chỉnh màu điện ảnh chất lượng cao",
        "Bàn giao online trong 5 – 7 ngày",
      ],
    },
    {
      _id: "demo-prewedding",
      title: "Pre-wedding & Elopement",
      subtitle: "Ảnh cưới phong cách tự nhiên giữa rừng thông, đồi cỏ và ánh nắng hoàng hôn.",
      coverImage: demoAsset("prewedding"),
      priceNote: "Từ 8.500.000đ / ngày",
      description: "Một chuyến đi nhẹ nhàng đúng nghĩa, tập trung vào câu chuyện tình yêu của riêng hai bạn thay vì những khung hình rập khuôn.",
      deliverables: [
        "Tư vấn lộ trình, trang phục và khung giờ ánh sáng đẹp nhất",
        "Thời lượng chụp nửa ngày hoặc trọn ngày tại Đà Lạt / ngoại tỉnh",
        "80 – 120 ảnh chỉnh màu chi tiết + hỗ trợ tư vấn in photobook",
        "Gửi trước 10 ảnh preview trong 48 giờ",
      ],
    },
    {
      _id: "demo-portrait",
      title: "Portrait & Editorial",
      subtitle: "Chân dung cá nhân kể chuyện, tập trung vào ánh sáng, bối cảnh và thần thái riêng.",
      coverImage: demoAsset("portrait"),
      priceNote: "Từ 2.500.000đ / buổi",
      description: "Phù hợp cho bộ ảnh kỷ niệm tuổi trẻ, chân dung thương hiệu cá nhân hoặc lookbook mang hơi hướng tạp chí.",
      deliverables: [
        "Trao đổi moodboard và chọn góc sáng phù hợp gương mặt",
        "Thời lượng chụp 1.5 – 2 giờ",
        "25 – 35 ảnh hậu kỳ tỉ mỉ",
      ],
    },
    {
      _id: "demo-lifestyle",
      title: "Space, Lifestyle & F&B",
      subtitle: "Hình ảnh không gian quán cà phê, homestay và sản phẩm thủ công theo phong cách đời sống.",
      coverImage: demoAsset("lifestyle"),
      priceNote: "Báo giá theo khối lượng thực tế",
      description: "Giúp thương hiệu kể câu chuyện không gian và sản phẩm bằng chất ảnh ấm áp, có chiều sâu như @cametory.",
      deliverables: [
        "Khảo sát ánh sáng thực tế tại quán / homestay",
        "Chụp kết hợp không gian, góc chi tiết và sản phẩm có yếu tố con người",
        "Bàn giao file tối ưu cho cả Instagram, Website và in ấn menu",
      ],
    },
  ];
}

export function getDemoProjects(): ProjectItem[] {
  return [
    {
      _id: "demo-p1",
      title: "Nắng chiều bên ô cửa gỗ",
      slug: "nang-chieu-ben-o-cua-go",
      category: "couple",
      year: "2026",
      location: "Đà Lạt",
      story: "Một buổi chiều chậm rãi trong căn nhà gỗ nhỏ, khi ánh nắng cuối ngày lùa qua rèm vải thô và hai người chỉ đơn giản trò chuyện bên tách trà ấm.",
      coverImage: demoAsset("couple"),
      gallery: [
        demoAsset("couple", "Ánh nắng xiên qua khung cửa gỗ lúc 4 giờ chiều"),
        demoAsset("hero", "Dạo bước đón hoàng hôn trên triền đồi thông"),
        demoAsset("portrait", "Khoảnh khắc tĩnh lặng bên cửa sổ"),
        demoAsset("lifestyle", "Góc bàn gỗ và ánh đèn vàng cuối ngày"),
      ],
    },
    {
      _id: "demo-p2",
      title: "Dưới tán thông chiều",
      slug: "duoi-tan-thong-chieu",
      category: "prewedding",
      year: "2026",
      location: "Đồi cỏ Đà Lạt",
      story: "Không kịch bản cầu kỳ — chỉ có váy trắng nhẹ, áo linen và ánh nắng mật ong xuyên qua rừng thông.",
      coverImage: demoAsset("prewedding"),
      gallery: [
        demoAsset("prewedding", "Bước đi giữa nắng chiều rừng thông"),
        demoAsset("hero", "Hoàng hôn phủ vàng sườn đồi"),
        demoAsset("couple", "Khoảnh khắc gần gũi trong nhà gỗ"),
      ],
    },
    {
      _id: "demo-p3",
      title: "Một buổi chiều tĩnh lặng",
      slug: "mot-buoi-chieu-tinh-lang",
      category: "portrait",
      year: "2026",
      location: "Đà Lạt",
      story: "Bộ ảnh chân dung tập trung vào sự dịu dàng của ánh sáng tự nhiên và những khoảng lặng bên tách cà phê ấm.",
      coverImage: demoAsset("portrait"),
      gallery: [
        demoAsset("portrait", "Ánh sáng tự nhiên bên khung cửa cũ"),
        demoAsset("lifestyle", "Chi tiết bàn gỗ và ánh đèn"),
      ],
    },
    {
      _id: "demo-p4",
      title: "Góc quán gỗ & Cold Brew",
      slug: "goc-quan-go-cold-brew",
      category: "lifestyle",
      year: "2026",
      location: "Lâm Đồng",
      story: "Ghi lại nhịp thở buổi sớm của một góc quán nhỏ giữa vườn cây sương mù, nơi mùi cà phê hòa cùng hơi ẩm cao nguyên.",
      coverImage: demoAsset("lifestyle"),
      gallery: [
        demoAsset("lifestyle", "Chai cold brew và đèn dầu trong buổi sáng nhiều sương"),
        demoAsset("portrait", "Không gian bên khung cửa nhìn ra vườn"),
        demoAsset("hero", "Ánh nắng sớm trên triền đồi xung quanh"),
      ],
    },
  ];
}