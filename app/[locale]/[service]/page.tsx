import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/sections/ServicePage/ServicePage";
import { getServicePages } from "@/lib/servicePages";
import type { Locale } from "@/lib/i18n";
import {
  SITE_URL,
  SERVICE_IDS,
  SERVICE_PATHS,
  isLocale,
  serviceIdFromSlug,
  buildAlternates,
  buildOpenGraph,
  OG_IMAGES,
  type ServiceId,
} from "@/lib/site";

type Params = Promise<{ locale: string; service: string }>;

// Seuls les slugs de la langue sont générés : /fr/creation-site-internet existe,
// /fr/website-design renvoie une 404 (pas de doublon entre langues).
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) return [];
  const locale = params.locale;
  return SERVICE_IDS.map((id) => ({
    service: SERVICE_PATHS[id][locale].slice(1),
  }));
}
export const dynamicParams = false;

async function resolveService(
  params: Params,
): Promise<{ locale: Locale; id: ServiceId }> {
  const { locale, service } = await params;
  if (!isLocale(locale)) notFound();
  const id = serviceIdFromSlug(locale, service);
  if (!id) notFound();
  return { locale, id };
}

function pageUrl(locale: Locale, id: ServiceId) {
  return `${SITE_URL}/${locale}${SERVICE_PATHS[id][locale]}`;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, id } = await resolveService(params);
  const page = getServicePages(locale).pages[id];

  return {
    // Titre complet sans le nom : Google affiche déjà le nom du site au-dessus.
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: buildAlternates(locale, SERVICE_PATHS[id]),
    openGraph: buildOpenGraph(locale, {
      title: page.metaTitle,
      description: page.metaDescription,
      url: pageUrl(locale, id),
    }),
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [OG_IMAGES[locale]],
    },
  };
}

// Fil d'Ariane + service proposé, reliés à l'activité décrite dans le layout.
function buildJsonLd(locale: Locale, id: ServiceId) {
  const { common, pages } = getServicePages(locale);
  const page = pages[id];
  const url = pageUrl(locale, id);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: common.breadcrumbHome,
            item: `${SITE_URL}/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.name,
            item: url,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: page.name,
        description: page.metaDescription,
        url,
        inLanguage: locale,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: {
          "@type": "Country",
          name: locale === "fr" ? "Suisse" : "Switzerland",
        },
        offers: {
          "@type": "Offer",
          url,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: page.minPrice,
            priceCurrency: "CHF",
          },
        },
      },
    ],
  };
}

export default async function ServiceRoute({ params }: { params: Params }) {
  const { locale, id } = await resolveService(params);
  // "<" échappé pour qu'aucun contenu ne puisse fermer la balise <script>.
  const jsonLd = JSON.stringify(buildJsonLd(locale, id)).replace(
    /</g,
    "\\u003c",
  );

  return (
    <>
      <ServicePage locale={locale} id={id} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </>
  );
}
