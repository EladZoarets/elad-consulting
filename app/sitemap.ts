import { MetadataRoute } from "next";
import { publicRoutes } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.flatMap((route) => {
    const languages = {
      he: `${SITE_URL}/he${route.path}`,
      en: `${SITE_URL}/en${route.path}`,
      "x-default": `${SITE_URL}/he${route.path}`,
    };
    const lastModified = new Date(`${route.lastModified}T00:00:00.000Z`);
    return [
      {
        url: `${SITE_URL}/he${route.path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: route.priority,
        alternates: { languages },
      },
      {
        url: `${SITE_URL}/en${route.path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: Math.max(0.5, route.priority - 0.1),
        alternates: { languages },
      },
    ];
  });
}
