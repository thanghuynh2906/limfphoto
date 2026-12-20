import type { GalleryImage, MediaImage } from "./media";

export type { GalleryImage, MediaImage };

export interface SiteSettings {
  heroTitle?: string;
  heroTitleEn?: string;
  heroSubtitle?: string;
  heroSubtitleEn?: string;
  heroImage?: MediaImage;
}

export interface Profile {
  displayName?: string;
  tagline?: string;
  taglineEn?: string;
  avatar?: MediaImage;
  shortBio?: string;
  shortBioEn?: string;
  fullBio?: string;
  fullBioEn?: string;
  location?: string;
  locationEn?: string;
  workingHours?: string;
  workingHoursEn?: string;
  email?: string;
  phone?: string;
  zaloUrl?: string;
  messengerUrl?: string;
  instagramMain?: string;
  instagramSecondary?: string;
}

export interface ServiceItem {
  _id: string;
  title: string;
  titleEn?: string;
  subtitle?: string;
  subtitleEn?: string;
  coverImage?: MediaImage;
  priceNote?: string;
  priceNoteEn?: string;
  description?: string;
  descriptionEn?: string;
  deliverables?: string[];
  deliverablesEn?: string[];
}

export interface ProjectItem {
  _id: string;
  title: string;
  titleEn?: string;
  slug: string;
  category: string;
  year?: string;
  location?: string;
  locationEn?: string;
  story?: string;
  storyEn?: string;
  coverImage?: MediaImage;
  gallery?: GalleryImage[];
}