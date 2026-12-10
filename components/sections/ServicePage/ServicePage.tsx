// components/sections/ServicePage/ServicePage.tsx
// Gabarit commun aux 3 pages services, alimenté par locales/services/*.json.
// Composant serveur : tout le texte est dans le HTML livré à Google.
import Link from "next/link";
import LinkedText from "@/components/shared/LinkedText/LinkedText";
import PricingCard from "@/components/sections/Pricing/Pricingcard/PricingCard";
import { getDictionary, type Locale } from "@/lib/i18n";
import { getServicePages, type ServiceBlock } from "@/lib/servicePages";
import { SERVICE_IDS, SERVICE_PATHS, type ServiceId } from "@/lib/site";
import styles from "./ServicePage.module.css";

interface ServicePageProps {
  locale: Locale;
  id: ServiceId;
}

// Guillemets selon la langue de la citation.
function quote(text: string, lang: string) {
  return lang === "fr" ? `« ${text} »` : `“${text}”`;
}

function Block({ block, locale }: { block: ServiceBlock; locale: Locale }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <LinkedText text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className={styles.subTitle}>{block.text}</h3>;
    case "list":
      return (
        <ul className={styles.list}>
          {block.items.map((item, i) => (
            <li key={i}>
              <LinkedText text={item} />
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className={styles.steps}>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    case "labeled":
      return (
        <p>
          <strong>{block.label}</strong>
          {block.text && (
            <>
              {" "}
              <LinkedText text={block.text} />
            </>
          )}
        </p>
      );
    case "link":
      return (
        <p>
          <a
            href={block.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.textLink}
          >
            {block.label}
          </a>
        </p>
      );
    case "homeLink":
      return (
        <p>
          <Link href={`/${locale}#${block.hash}`} className={styles.textLink}>
            {block.label}
          </Link>
        </p>
      );
    case "pricing": {
      // Prix repris des cartes de l'accueil : une seule source de vérité.
      const { pricing } = getDictionary(locale);
      return (
        <div className={styles.pricingGrid}>
          {pricing.packages.slice(0, 2).map((pkg) => (
            <PricingCard
              key={pkg.name}
              package={pkg}
              recommendedLabel={pricing.recommendedLabel}
            />
          ))}
        </div>
      );
    }
    case "review":
      return (
        <figure className={styles.review}>
          <blockquote lang={block.lang}>
            <p>{quote(block.text, block.lang)}</p>
          </blockquote>
          {block.translation && (
            <p className={styles.translation}>
              {quote(block.translation, locale)}
            </p>
          )}
          <figcaption>
            {block.author}
            <span className={styles.reviewSource}>{block.source}</span>
          </figcaption>
        </figure>
      );
  }
}

export default function ServicePage({ locale, id }: ServicePageProps) {
  const { common, pages } = getServicePages(locale);
  const page = pages[id];
  const otherIds = SERVICE_IDS.filter((other) => other !== id);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav aria-label={common.breadcrumbLabel} className={styles.breadcrumb}>
          <ol>
            <li>
              <Link href={`/${locale}`}>{common.breadcrumbHome}</Link>
            </li>
            <li aria-current="page">{page.name}</li>
          </ol>
        </nav>

        <header className={styles.header}>
          <h1 className={styles.title}>{page.h1}</h1>
          <p className={styles.intro}>
            <LinkedText text={page.intro} />
          </p>
        </header>

        {page.sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2>{section.title}</h2>
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} locale={locale} />
            ))}
          </section>
        ))}

        <section className={styles.section}>
          <h2>{common.faqTitle}</h2>
          {page.faq.map((item) => (
            <div key={item.q} className={styles.faqItem}>
              <h3>{item.q}</h3>
              <p>
                <LinkedText text={item.a} />
              </p>
            </div>
          ))}
        </section>

        <section className={styles.cta}>
          <p className={styles.ctaTitle}>{page.cta.title}</p>
          <Link href={`/${locale}#contact`} className={styles.ctaButton}>
            {page.cta.button}
          </Link>
        </section>

        <nav aria-labelledby="other-services" className={styles.otherServices}>
          <h2 id="other-services">{common.otherServicesTitle}</h2>
          <ul>
            {otherIds.map((other) => (
              <li key={other}>
                <Link href={`/${locale}${SERVICE_PATHS[other][locale]}`}>
                  {pages[other].name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
