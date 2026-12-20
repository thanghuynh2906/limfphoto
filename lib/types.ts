import type { GalleryImage, MediaImage } from "./media";

export type { GalleryImage, MediaImage };

export interface FooterLinkItem {
  _key?: string;
  label?: string;
  url?: string;
}

export interface SiteSettings {
  heroTitle?: string;
  heroTitleEn?: string;
  heroSubtitle?: string;
  heroSubtitleEn?: string;
  heroImage?: MediaImage;
  fontStyle?: "editorial" | "modern" | "classic";
  footerLayout?: "three-col" | "two-col" | "centered";
  footerTheme?: "espresso" | "sand" | "paper" | "forest" | "earth";
  footerBgColor?: string;
  footerTextColor?: string;
  footerBrandName?: string;
  footerDescription?: string;
  footerDescriptionEn?: string;
  footerAddress?: string;
  footerAddressEn?: string;
  footerExploreTitle?: string;
  footerExploreTitleEn?: string;
  footerConnectTitle?: string;
  footerConnectTitleEn?: string;
  footerShowInstagramMain?: boolean;
  footerShowInstagramSecondary?: boolean;
  footerShowEmail?: boolean;
  footerShowZalo?: boolean;
  footerShowMessenger?: boolean;
  footerExtraLinks?: FooterLinkItem[];
  footerCopyright?: string;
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