import type { MetadataRoute } from "next";
import { navigation } from "@/config/navigation";
import { siteUrl } from "@/config/site";

/** Suit la navigation : un projet ajouté au menu entre aussi dans le sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { navAbout, navProjects } = navigation;

  return [
    { url: siteUrl },
    ...[...navAbout.items, ...navProjects.items].map((item) => ({
      url: `${siteUrl}${item.href}`,
    })),
  ];
}
