// lib/servicePages.ts
// Contenu des pages services (un fichier par langue dans locales/services/).
import frServices from "@/locales/services/fr.services.json";
import enServices from "@/locales/services/en.services.json";
import type { Locale } from "@/lib/i18n";
import type { ServiceId } from "@/lib/site";

// Briques de contenu d'une section : le gabarit sait afficher chacune.
export type ServiceBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "labeled"; label: string; text?: string }
  | { type: "link"; label: string; href: string }
  | { type: "homeLink"; label: string; hash: string }
  | { type: "pricing" }
  | {
      type: "review";
      text: string;
      lang: string;
      translation?: string;
      author: string;
      source: string;
    };

export interface ServiceSection {
  title: string;
  blocks: ServiceBlock[];
}

export interface ServicePageContent {
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  minPrice: number;
  sections: ServiceSection[];
  faq: { q: string; a: string }[];
  cta: { title: string; button: string };
}

export interface ServicePagesDictionary {
  common: {
    breadcrumbLabel: string;
    breadcrumbHome: string;
    faqTitle: string;
    otherServicesTitle: string;
  };
  pages: Record<ServiceId, ServicePageContent>;
}

const dictionaries: Record<Locale, ServicePagesDictionary> = {
  fr: frServices as ServicePagesDictionary,
  en: enServices as ServicePagesDictionary,
};

export function getServicePages(locale: Locale): ServicePagesDictionary {
  return dictionaries[locale];
}
