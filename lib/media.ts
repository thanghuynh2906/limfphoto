import { urlFor } from "@/sanity/lib/image";

export type SanityImage = Parameters<typeof urlFor>[0];
export type DemoImage = { url: string; _key?: string; caption?: string; captionEn?: string };
export type MediaImage = SanityImage | DemoImage;
export type GalleryImage = (SanityImage & { _key?: string; caption?: string; captionEn?: string }) | DemoImage;

export function getMediaUrl(source: MediaImage | null | undefined, width = 1200, quality = 85): string {
  if (!source) return "";
  if (typeof source === "object" && "url" in source && typeof source.url === "string") {
    return source.url;
  }
  return urlFor(source as SanityImage).width(width).auto("format").quality(quality).url();
}