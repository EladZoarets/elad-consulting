import { MetadataRoute } from "next";
import { getSite } from "@/lib/site-copy";

const site = "https://elad-consulting.com";

const paths = [
  "",
  "/talks",
  ...getSite("he").talks.map((talk) => `/talks/${talk.slug}`),
  "/workshops",
  "/advisory",
  "/programs",
  "/perspectives",
  "/about",
  "/organizers",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-11");
  return paths.flatMap((path, index) => {
    const languages = {
      he: `${site}/he${path}`,
      en: `${site}/en${path}`,
      "x-default": `${site}/he${path}`,
    };
    return [
      {
        url: `${site}/he${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: index === 0 ? 1 : 0.8,
        alternates: { languages },
      },
      {
        url: `${site}/en${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: index === 0 ? 0.9 : 0.7,
        alternates: { languages },
      },
    ];
  });
}
