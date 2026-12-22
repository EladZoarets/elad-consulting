import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const searchAgents = [
  "OAI-SearchBot",
  "Googlebot",
  "Bingbot",
  "PerplexityBot",
  "Claude-SearchBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      ...searchAgents.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
