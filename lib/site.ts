// lib/site.ts
// Source unique des données SEO du site (domaine, langues, chemins localisés).

import type { Locale } from "@/lib/i18n";

// Domaine officiel : la version www est celle servie par Vercel.
export const SITE_URL = "https://www.christophetesconidev.com";

export const LOCALES: Locale[] = ["fr", "en"];
export const DEFAULT_LOCALE: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (LOCALES as string[]).includes(value);
}

// Chaque page existe dans les deux langues, avec un slug propre à chacune.
export const LEGAL_PATHS: Record<Locale, string> = {
  fr: "/mentions-legales",
  en: "/legal-notice",
};

// Pages services : une page par besoin client, avec un slug par langue.
export type ServiceId = "websites" | "apps" | "automation";

export const SERVICE_PATHS: Record<ServiceId, Record<Locale, string>> = {
  websites: { fr: "/creation-site-internet", en: "/website-design" },
  apps: { fr: "/application-web-sur-mesure", en: "/custom-web-application" },
  automation: { fr: "/automatisation-ia-pme", en: "/ai-automation" },
};

export const SERVICE_IDS = Object.keys(SERVICE_PATHS) as ServiceId[];

// Retrouve la page service à partir de son slug dans une langue donnée.
export function serviceIdFromSlug(
  locale: Locale,
  slug: string,
): ServiceId | undefined {
  return SERVICE_IDS.find((id) => SERVICE_PATHS[id][locale] === `/${slug}`);
}

// Toutes les pages dont le slug change selon la langue.
const TRANSLATED_PATHS: Record<Locale, string>[] = [
  LEGAL_PATHS,
  ...Object.values(SERVICE_PATHS),
];

// Chemin équivalent dans l'autre langue (ex. /fr/mentions-legales -> /en/legal-notice).
export function switchLocalePath(
  pathname: string,
  from: Locale,
  to: Locale,
): string {
  const rest = pathname.replace(new RegExp(`^/${from}(?=/|$)`), "");
  const translated = TRANSLATED_PATHS.find((paths) => paths[from] === rest);
  if (translated) return `/${to}${translated[to]}`;
  return `/${to}${rest === "/" ? "" : rest}`;
}

// Balises canonical + hreflang pour une page dont on connaît le chemin par langue.
// Le chemin vide ("") désigne l'accueil de la langue.
export function buildAlternates(locale: Locale, paths: Record<Locale, string>) {
  return {
    canonical: `${SITE_URL}/${locale}${paths[locale]}`,
    languages: {
      fr: `${SITE_URL}/fr${paths.fr}`,
      en: `${SITE_URL}/en${paths.en}`,
      "x-default": `${SITE_URL}/${DEFAULT_LOCALE}${paths[DEFAULT_LOCALE]}`,
    },
  };
}

// Image de partage (LinkedIn, WhatsApp, etc.) : une par langue, 1200 × 630.
export const OG_IMAGES: Record<Locale, string> = {
  fr: "/og-image-fr.jpg",
  en: "/og-image-en.jpg",
};

// Open Graph commun (partage LinkedIn, WhatsApp, etc.), adapté à chaque page.
export function buildOpenGraph(
  locale: Locale,
  page: { title: string; description: string; url: string },
) {
  return {
    type: "website" as const,
    siteName: "Christophe Tesconi",
    locale: locale === "fr" ? "fr_FR" : "en_US",
    alternateLocale: locale === "fr" ? ["en_US"] : ["fr_FR"],
    title: page.title,
    description: page.description,
    url: page.url,
    images: [
      {
        url: OG_IMAGES[locale],
        width: 1200,
        height: 630,
        alt: page.title,
      },
    ],
  };
}

export const CONTACT = {
  email: "contact@christophetesconidev.com",
  phone: "+33786599327",
};

export const SAME_AS = [
  "https://www.malt.fr/profile/christophetesconi",
  "https://www.linkedin.com/in/christophe-tesconi/",
  "https://github.com/ChristopheTesconi",
];
