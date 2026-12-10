import { MetadataRoute } from "next";
import {
  SITE_URL,
  LEGAL_PATHS,
  LOCALES,
  SERVICE_IDS,
  SERVICE_PATHS,
} from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    // Pages d'accueil FR/EN
    {
      url: `${SITE_URL}/fr`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // Pages services FR/EN
    ...SERVICE_IDS.flatMap((id) =>
      LOCALES.map((locale) => ({
        url: `${SITE_URL}/${locale}${SERVICE_PATHS[id][locale]}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ),
    // Mentions légales
    {
      url: `${SITE_URL}/fr${LEGAL_PATHS.fr}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/en${LEGAL_PATHS.en}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
