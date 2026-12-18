import type { Metadata, Viewport } from "next";
import "bootswatch/dist/lux/bootstrap.min.css";

import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  SITE_URL,
  LOCALES,
  DEFAULT_LOCALE,
  CONTACT,
  SAME_AS,
  OG_IMAGES,
  isLocale,
  buildAlternates,
  buildOpenGraph,
} from "@/lib/site";

// Seules les langues connues existent : /fr et /en sont générées au build,
// toute autre valeur (ex. /favicon.ico, /wp-login.php) renvoie une 404.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#1f2039",
};

function resolveLocale(value: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const { seo } = getDictionary(locale);
  const url = `${SITE_URL}/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: seo.title,
      template: "%s | Christophe Tesconi",
    },
    description: seo.description,
    authors: [{ name: "Christophe Tesconi", url: SITE_URL }],
    creator: "Christophe Tesconi",
    publisher: "Christophe Tesconi",
    alternates: buildAlternates(locale, { fr: "", en: "" }),
    openGraph: buildOpenGraph(locale, {
      title: seo.title,
      description: seo.description,
      url,
    }),
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [OG_IMAGES[locale]],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicon_512x512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.json",
  };
}

// Données structurées : un seul graphe cohérent (site, personne, activité)
// au lieu de blocs dispersés et contradictoires dans les composants.
function buildJsonLd(locale: Locale) {
  const { seo } = getDictionary(locale);
  const fr = locale === "fr";
  const personId = `${SITE_URL}/#person`;
  const businessId = `${SITE_URL}/#business`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Christophe Tesconi",
        inLanguage: ["fr", "en"],
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Christophe Tesconi",
        url: SITE_URL,
        image: `${SITE_URL}/christophe2.jpeg`,
        jobTitle: seo.jobTitle,
        email: `mailto:${CONTACT.email}`,
        telephone: CONTACT.phone,
        knowsLanguage: ["fr", "en"],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Symfony",
          "PHP",
          "Supabase",
          "Python",
          "React Native",
          "OpenAI API",
          "Neo4j",
          "FastAPI",
          fr ? "Sites web multilingues" : "Multilingual websites",
          fr ? "Référencement naturel (SEO)" : "Search engine optimisation (SEO)",
          fr ? "Automatisation et intelligence artificielle" : "Automation and artificial intelligence",
          fr ? "Assistants IA sur documents" : "AI document assistants",
        ],
        worksFor: { "@id": businessId },
        sameAs: SAME_AS,
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: fr
          ? "Christophe Tesconi – Développeur web freelance"
          : "Christophe Tesconi – Freelance web developer",
        url: `${SITE_URL}/${locale}`,
        description: seo.description,
        image: `${SITE_URL}${OG_IMAGES[locale]}`,
        logo: `${SITE_URL}/monlogo.png`,
        email: CONTACT.email,
        telephone: CONTACT.phone,
        currenciesAccepted: "CHF, EUR",
        // Ville et pays seulement : l'adresse est un domicile, travail 100 % à distance.
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ferney-Voltaire",
          addressCountry: "FR",
        },
        areaServed: [
          { "@type": "Country", name: fr ? "Suisse" : "Switzerland" },
          { "@type": "City", name: fr ? "Genève" : "Geneva" },
          { "@type": "City", name: "Lausanne" },
        ],
        founder: { "@id": personId },
        sameAs: SAME_AS,
      },
    ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const locale = resolveLocale((await params).locale);
  // "<" échappé pour qu'aucun contenu ne puisse fermer la balise <script>.
  const jsonLd = JSON.stringify(buildJsonLd(locale)).replace(/</g, "\\u003c");

  return (
    <html lang={locale} suppressHydrationWarning data-scroll-behavior="smooth">
      <body suppressHydrationWarning style={{ margin: 0, padding: 0 }}>
        <div>
          <header>
            <Navbar />
          </header>
          <main>{children}</main>
          <Footer />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd }}
          />
        </div>
      </body>
    </html>
  );
}
