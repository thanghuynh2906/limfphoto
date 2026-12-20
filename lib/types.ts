import type { GalleryImage, MediaImage } from "./media";

export type { GalleryImage, MediaImage };

export interface SiteSettings {
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: MediaImage;
}

export interface Profile {
  displayName?: string;
  tagline?: string;
  avatar?: MediaImage;
  shortBio?: string;
  fullBio?: string;
  location?: string;
  email?: string;
  phone?: string;
  zaloUrl?: string;
  instagramMain?: string;
  instagramSecondary?: string;
}

export interface ServiceItem {
  _id: string;
  title: string;
  subtitle?: string;
  coverImage?: MediaImage;
  priceNote?: string;
  description?: string;
  deliverables?: string[];
}

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  year?: string;
  location?: string;
  story?: string;
  coverImage?: MediaImage;
  gallery?: GalleryImage[];
}

export const CATEGORY_LABELS: Record<string, string> = {
  couple: "Couple & Intimate",
  prewedding: "Pre-wedding & Elopement",
  portrait: "Portrait & Editorial",
  lifestyle: "Space, Lifestyle & F&B",
};