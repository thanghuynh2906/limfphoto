import type { DemoImage } from "./media";
import type { Profile, ProjectItem, ServiceItem, SiteSettings } from "./types";

const DEMO_URLS = {
  hero: "/demo/hero.png",
  couple: "/demo/couple.png",
  prewedding: "/demo/prewedding.png",
  portrait: "/demo/portrait.png",
  lifestyle: "/demo/lifestyle.png",
} as const;

function demoAsset(name: keyof typeof DEMO_URLS, caption?: string, captionEn?: string): DemoImage {
  return { url: DEMO_URLS[name], _key: `${name}-demo`, caption, captionEn };
}

export function getDemoSettings(): SiteSettings {
  return {
    heroTitle: "Lưu giữ những khoảnh khắc chân thật nhất",
    heroTitleEn: "Preserving the most honest, unhurried moments",
    heroSubtitle: "Nhiếp ảnh kể chuyện tại Đà Lạt & toàn quốc — Cặp đôi, Ảnh cưới tự nhiên, Chân dung và Không gian mang hơi thở điện ảnh chậm rãi.",
    heroSubtitleEn: "Storytelling photography based in Da Lat & across Vietnam — Intimate couples, natural pre-weddings, portraits, and atmospheric spaces.",
    heroImage: demoAsset("hero"),
  };
}

export function getDemoProfile(): Profile {
  return {
    displayName: "limfphoto",
    tagline: "Nhiếp ảnh kể chuyện — Ánh sáng tự nhiên, cảm xúc gần gũi và những câu chuyện đời thường.",
    taglineEn: "Storytelling Photography — Natural light, quiet intimacy, and honest everyday stories.",
    avatar: demoAsset("portrait"),
    location: "Đà Lạt & Toàn quốc",
    locationEn: "Da Lat & Nationwide",
    workingHours: "08:00 – 21:00 hằng ngày",
    workingHoursEn: "08:00 – 21:00 daily",
    shortBio: "Mình đứng sau @limf.photo và @cametory. Mình yêu những buổi chiều nắng xiên qua ô cửa gỗ, tiếng gió trên đồi thông và những khoảnh khắc hai người quên mất ống kính đang ở đó.",
    shortBioEn: "I'm the photographer behind @limf.photo and @cametory. Drawn to warm afternoon light through wooden windows, pine-scented hills, and quiet moments when you forget the camera is there.",
    fullBio: "Xin chào, mình là limfphoto.\n\nHai tài khoản @limf.photo và @cametory đại diện cho hai mảnh ghép mình theo đuổi trong nhiếp ảnh: một bên là sự kết nối gần gũi giữa con người với nhau, một bên là nhịp sống chậm rãi của không gian, ánh sáng và những chi tiết đời thường.\n\nDù là buổi chụp cặp đôi tại nhà, một chuyến đi nhỏ giữa rừng thông Đà Lạt hay bộ ảnh cho quán cà phê của bạn, mình luôn ưu tiên sự thoải mái, ánh sáng thực và màu ảnh ấm áp bền vững theo thời gian.",
    fullBioEn: "Hello, I'm limfphoto.\n\nMy two visual journals — @limf.photo and @cametory — reflect the two halves of my craft: intimate human connection on one side, and the quiet rhythm of spaces, light, and everyday details on the other.\n\nWhether we are shooting an at-home couple session, wandering through Da Lat's pine hills for a pre-wedding, or documenting a craft coffee shop, I prioritize ease, natural light, and warm film-inspired tones that age gracefully.",
    email: "booking@limfphoto.vn",
    phone: "09xx xxx xxx",
    zaloUrl: "https://zalo.me/",
    messengerUrl: "",
    instagramMain: "https://www.instagram.com/limf.photo/",
    instagramSecondary: "https://www.instagram.com/cametory/",
  };
}

export function getDemoServices(): ServiceItem[] {
  return [
    {
      _id: "demo-couple",
      title: "Cặp đôi & Đời thường",
      titleEn: "Couple & Intimate",
      subtitle: "Bộ ảnh cặp đôi tại nhà, dạo phố hoặc ngoại cảnh, ưu tiên tương tác và cảm xúc thật.",
      subtitleEn: "Unhurried at-home, street, or outdoor sessions focused on genuine connection.",
      coverImage: demoAsset("couple"),
      priceNote: "Từ 3.500.000đ / buổi",
      priceNoteEn: "From 3,500,000 VND / session",
      description: "Dành cho các cặp đôi muốn lưu lại một ngày bình thường thật đẹp bên nhau mà không cần diễn hay tạo dáng gò bó.",
      descriptionEn: "Designed for couples who want to document an ordinary, meaningful afternoon together without stiff posing.",
      deliverables: [
        "Thời lượng chụp 2 – 3 giờ tại 1–2 bối cảnh",
        "Toàn bộ ảnh gốc chọn lọc để xem và lưu giữ",
        "35 – 50 ảnh chỉnh màu điện ảnh chất lượng cao",
        "Bàn giao trực tuyến trong 5 – 7 ngày",
      ],
      deliverablesEn: [
        "2 – 3 hours of shooting across 1–2 locations",
        "Full curated set of original selects",
        "35 – 50 finely color-graded high-resolution images",
        "Online gallery delivery within 5 – 7 days",
      ],
    },
    {
      _id: "demo-prewedding",
      title: "Ảnh cưới & Pre-wedding",
      titleEn: "Pre-wedding & Elopement",
      subtitle: "Ảnh cưới phong cách tự nhiên giữa rừng thông, đồi cỏ và ánh nắng hoàng hôn.",
      subtitleEn: "Cinematic, free-spirited wedding stories set among pine forests and golden hills.",
      coverImage: demoAsset("prewedding"),
      priceNote: "Từ 8.500.000đ / ngày",
      priceNoteEn: "From 8,500,000 VND / day",
      description: "Một chuyến đi nhẹ nhàng đúng nghĩa, tập trung vào câu chuyện tình yêu của riêng hai bạn thay vì những khung hình rập khuôn.",
      descriptionEn: "A relaxed visual journey tailored around the two of you, capturing raw emotion over rehearsed templates.",
      deliverables: [
        "Tư vấn lộ trình, trang phục và khung giờ ánh sáng đẹp nhất",
        "Thời lượng chụp nửa ngày hoặc trọn ngày tại Đà Lạt / ngoại tỉnh",
        "80 – 120 ảnh chỉnh màu chi tiết & hỗ trợ tư vấn in photobook",
        "Gửi trước 10 ảnh xem trước trong 48 giờ",
      ],
      deliverablesEn: [
        "Location scouting, wardrobe palette, and light timing consultation",
        "Half-day or full-day coverage in Da Lat or nationwide",
        "80 – 120 finely graded images + photobook print guidance",
        "10 sneak-peek frames delivered within 48 hours",
      ],
    },
    {
      _id: "demo-portrait",
      title: "Chân dung & Tạp chí",
      titleEn: "Portrait & Editorial",
      subtitle: "Chân dung cá nhân kể chuyện, tập trung vào ánh sáng, bối cảnh và thần thái riêng.",
      subtitleEn: "Story-driven personal portraits focused on natural light, space, and quiet presence.",
      coverImage: demoAsset("portrait"),
      priceNote: "Từ 2.500.000đ / buổi",
      priceNoteEn: "From 2,500,000 VND / session",
      description: "Phù hợp cho bộ ảnh kỷ niệm tuổi trẻ, chân dung thương hiệu cá nhân hoặc lookbook mang hơi hướng tạp chí.",
      descriptionEn: "Ideal for personal milestones, creative brand portraits, or warm editorial lookbooks.",
      deliverables: [
        "Trao đổi moodboard và chọn góc sáng phù hợp gương mặt",
        "Thời lượng chụp 1,5 – 2 giờ",
        "25 – 35 ảnh hậu kỳ tỉ mỉ",
      ],
      deliverablesEn: [
        "Moodboard planning and lighting direction",
        "1.5 – 2 hours shooting session",
        "25 – 35 carefully retouched & graded portraits",
      ],
    },
    {
      _id: "demo-lifestyle",
      title: "Không gian, Đời sống & F&B",
      titleEn: "Space, Lifestyle & F&B",
      subtitle: "Hình ảnh không gian quán cà phê, homestay và sản phẩm thủ công theo phong cách đời sống.",
      subtitleEn: "Warm, atmospheric storytelling for cafes, homestays, and artisanal F&B brands.",
      coverImage: demoAsset("lifestyle"),
      priceNote: "Báo giá theo khối lượng thực tế",
      priceNoteEn: "Custom quote by project scope",
      description: "Giúp thương hiệu kể câu chuyện không gian và sản phẩm bằng chất ảnh ấm áp, có chiều sâu như @cametory.",
      descriptionEn: "Crafted in the signature warm documentary style of @cametory to elevate your brand space and products.",
      deliverables: [
        "Khảo sát ánh sáng thực tế tại quán / homestay",
        "Chụp kết hợp không gian, góc chi tiết và sản phẩm có yếu tố con người",
        "Bàn giao ảnh tối ưu cho cả Instagram, Website và in ấn thực đơn",
      ],
      deliverablesEn: [
        "On-site natural light scouting for cafes & stays",
        "Cohesive mix of architecture, details, products, and human warmth",
        "Files optimized for Instagram, website, and print menus",
      ],
    },
  ];
}

export function getDemoProjects(): ProjectItem[] {
  return [
    {
      _id: "demo-p1",
      title: "Nắng chiều bên ô cửa gỗ",
      titleEn: "Afternoon Sun by the Wooden Window",
      slug: "nang-chieu-ben-o-cua-go",
      category: "couple",
      year: "2026",
      location: "Đà Lạt",
      locationEn: "Da Lat",
      story: "Một buổi chiều chậm rãi trong căn nhà gỗ nhỏ, khi ánh nắng cuối ngày lùa qua rèm vải thô và hai người chỉ đơn giản trò chuyện bên tách trà ấm.",
      storyEn: "A slow afternoon inside a timber house, where late sunlight slips through linen curtains and two people simply talk over warm tea.",
      coverImage: demoAsset("couple"),
      gallery: [
        demoAsset("couple", "Ánh nắng xiên qua khung cửa gỗ lúc 4 giờ chiều", "Late sunlight streaming through the wooden window at 4 PM"),
        demoAsset("hero", "Dạo bước đón hoàng hôn trên triền đồi thông", "Walking toward golden hour along the pine ridge"),
        demoAsset("portrait", "Khoảnh khắc tĩnh lặng bên cửa sổ", "A quiet pause beside the window"),
        demoAsset("lifestyle", "Góc bàn gỗ và ánh đèn vàng cuối ngày", "Weathered wood table and warm lantern glow at dusk"),
      ],
    },
    {
      _id: "demo-p2",
      title: "Dưới tán thông chiều",
      titleEn: "Beneath the Evening Pines",
      slug: "duoi-tan-thong-chieu",
      category: "prewedding",
      year: "2026",
      location: "Đồi cỏ Đà Lạt",
      locationEn: "Da Lat Pine Hills",
      story: "Không kịch bản cầu kỳ — chỉ có váy trắng nhẹ, áo linen và ánh nắng mật ong xuyên qua rừng thông.",
      storyEn: "No rigid script — just a light white dress, relaxed linen, and honeyed sunlight filtering through the pine forest.",
      coverImage: demoAsset("prewedding"),
      gallery: [
        demoAsset("prewedding", "Bước đi giữa nắng chiều rừng thông", "Walking hand in hand through golden pine light"),
        demoAsset("hero", "Hoàng hôn phủ vàng sườn đồi", "Sunset washing gold across the hillside"),
        demoAsset("couple", "Khoảnh khắc gần gũi trong nhà gỗ", "Quiet warmth inside the wooden cabin"),
      ],
    },
    {
      _id: "demo-p3",
      title: "Một buổi chiều tĩnh lặng",
      titleEn: "A Quiet Afternoon",
      slug: "mot-buoi-chieu-tinh-lang",
      category: "portrait",
      year: "2026",
      location: "Đà Lạt",
      locationEn: "Da Lat",
      story: "Bộ ảnh chân dung tập trung vào sự dịu dàng của ánh sáng tự nhiên và những khoảng lặng bên tách cà phê ấm.",
      storyEn: "An editorial portrait series centered on gentle window light and stillness beside a warm cup of coffee.",
      coverImage: demoAsset("portrait"),
      gallery: [
        demoAsset("portrait", "Ánh sáng tự nhiên bên khung cửa cũ", "Natural light by the vintage wooden frame"),
        demoAsset("lifestyle", "Chi tiết bàn gỗ và ánh đèn", "Wooden table textures and warm lantern light"),
      ],
    },
    {
      _id: "demo-p4",
      title: "Góc quán gỗ & Cold Brew",
      titleEn: "Timber Cafe & Cold Brew",
      slug: "goc-quan-go-cold-brew",
      category: "lifestyle",
      year: "2026",
      location: "Lâm Đồng",
      locationEn: "Lam Dong",
      story: "Ghi lại nhịp thở buổi sớm của một góc quán nhỏ giữa vườn cây sương mù, nơi mùi cà phê hòa cùng hơi ẩm cao nguyên.",
      storyEn: "Documenting the early morning breath of a small garden cafe in the misty highlands, where cold brew meets cool mountain air.",
      coverImage: demoAsset("lifestyle"),
      gallery: [
        demoAsset("lifestyle", "Chai cold brew và đèn dầu trong buổi sáng nhiều sương", "Amber cold brew bottle and lantern in the misty morning"),
        demoAsset("portrait", "Không gian bên khung cửa nhìn ra vườn", "Inside looking out toward the garden"),
        demoAsset("hero", "Ánh nắng sớm trên triền đồi xung quanh", "Soft sun across the surrounding pine hills"),
      ],
    },
  ];
}