import { client } from "./client";
import { getDemoProfile, getDemoProjects, getDemoServices, getDemoSettings } from "@/lib/demo-data";
import type { GalleryImage, MediaImage, Profile, ProjectItem, ServiceItem, SiteSettings } from "@/lib/types";

export type { GalleryImage, MediaImage, Profile, ProjectItem, ServiceItem, SiteSettings };

export async function getSiteData(): Promise<{ settings: SiteSettings; profile: Profile }> {
  const demoSettings = getDemoSettings();
  const demoProfile = getDemoProfile();
  try {
    const [settings, profile] = await Promise.all([
      client.fetch(`*[_type == "siteSettings"][0]`),
      client.fetch(`*[_type == "profile"][0]`),
    ]);
    return {
      settings: settings
        ? {
            ...demoSettings,
            ...settings,
            heroImage: settings.heroImage || demoSettings.heroImage,
            heroTitle: settings.heroTitle || demoSettings.heroTitle,
            heroSubtitle: settings.heroSubtitle || demoSettings.heroSubtitle,
          }
        : demoSettings,
      profile: profile
        ? {
            ...demoProfile,
            ...profile,
            avatar: profile.avatar || demoProfile.avatar,
          }
        : demoProfile,
    };
  } catch {
    return { settings: demoSettings, profile: demoProfile };
  }
}

export async function getFeaturedProjects(): Promise<ProjectItem[]> {
  try {
    const data = await client.fetch(
      `*[_type == "project" && featured == true] | order(_createdAt desc)[0...6] {
        _id, title, titleEn, "slug": slug.current, category, year, location, locationEn, coverImage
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
        _id, title, titleEn, "slug": slug.current, category, year, location, locationEn, coverImage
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
        _id, title, titleEn, "slug": slug.current, category, year, location, locationEn, story, storyEn, coverImage, gallery
      }`,
      { slug }
    );
    if (data) return data;
  } catch {
    // Fallback demo
  }
  return getDemoProjects().find((p) => p.slug === slug) || null;
}

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const data = await client.fetch(
      `*[_type == "service"] | order(order asc) {
        _id, title, titleEn, subtitle, subtitleEn, coverImage, priceNote, priceNoteEn, description, descriptionEn, deliverables, deliverablesEn
      }`
    );
    return data?.length ? data : getDemoServices();
  } catch {
    return getDemoServices();
  }
}