import { client } from "./client";
import type { GalleryImage, MediaImage } from "@/lib/media";
import { getDemoProfile, getDemoProjects, getDemoServices, getDemoSettings } from "@/lib/demo-data";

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

export async function getSiteData(): Promise<{ settings: SiteSettings; profile: Profile }> {
  try {
    const [settings, profile] = await Promise.all([
      client.fetch(`*[_type == "siteSettings"][0]`),
      client.fetch(`*[_type == "profile"][0]`),
    ]);
    return {
      settings: settings || getDemoSettings(),
      profile: profile || getDemoProfile(),
    };
  } catch {
    return { settings: getDemoSettings(), profile: getDemoProfile() };
  }
}

export async function getFeaturedProjects(): Promise<ProjectItem[]> {
  try {
    const data = await client.fetch(
      `*[_type == "project" && featured == true] | order(_createdAt desc)[0...6] {
        _id, title, "slug": slug.current, category, year, location, coverImage
      }`
    );
    return data?.length ? data : getDemoProjects();
  } catch {
    return getDemoProjects();
  }
}

export async function getAllProjects(): Promise<ProjectItem[]> {
  try {
    const data = await client.fetch(
      `*[_type == "project"] | order(_createdAt desc) {
        _id, title, "slug": slug.current, category, year, location, coverImage
      }`
    );
    return data?.length ? data : getDemoProjects();
  } catch {
    return getDemoProjects();
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  try {
    const data = await client.fetch(
      `*[_type == "project" && slug.current == $slug][0] {
        _id, title, "slug": slug.current, category, year, location, story, coverImage, gallery
      }`,
      { slug }
    );
    if (data) return data;
  } catch {
    // Fallback to demo below
  }
  return getDemoProjects().find((p) => p.slug === slug) || null;
}

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const data = await client.fetch(
      `*[_type == "service"] | order(order asc) {
        _id, title, subtitle, coverImage, priceNote, description, deliverables
      }`
    );
    return data?.length ? data : getDemoServices();
  } catch {
    return getDemoServices();
  }
}