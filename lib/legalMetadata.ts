// lib/legalMetadata.ts
import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  SITE_URL,
  LEGAL_PATHS,
  isLocale,
  buildAlternates,
  buildOpenGraph,
} from "@/lib/site";

// Métadonnées partagées par /fr/mentions-legales et /en/legal-notice.
export async function legalMetadata(
  params: Promise<{ locale: string }>,
  fallback: Locale,
): Promise<Metadata> {
  const raw = (await params).locale;
  const locale = isLocale(raw) ? raw : fallback;
  const { seo } = getDictionary(locale);

  return {
    title: seo.legalTitle,
    description: seo.legalDescription,
    alternates: buildAlternates(locale, LEGAL_PATHS),
    openGraph: buildOpenGraph(locale, {
      title: `${seo.legalTitle} | Christophe Tesconi`,
      description: seo.legalDescription,
      url: `${SITE_URL}/${locale}${LEGAL_PATHS[locale]}`,
    }),
  };
}
