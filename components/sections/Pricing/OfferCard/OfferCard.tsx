// components/sections/Pricing/OfferCard/OfferCard.tsx
import styles from "./OfferCard.module.css";

interface OfferCardProps {
  name: string;
  tagline?: string;
  priceNote?: string;
  price: string;
  period?: string;
  subline: string;
  highlight?: string;
  features: string[];
}

// Carte d'une offre hors forfaits : Maintenance, Automatisation & suivi.
export default function OfferCard({
  name,
  tagline,
  priceNote,
  price,
  period,
  subline,
  highlight,
  features,
}: OfferCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{name}</h3>
        {tagline && <p className={styles.tagline}>{tagline}</p>}
        <div className={styles.pricing}>
          {priceNote && <span className={styles.priceNote}>{priceNote}</span>}
          <span className={styles.price}>{price}</span>
          {period && <span className={styles.period}>{period}</span>}
        </div>
        <p className={styles.subline}>
          {subline}
          {highlight && (
            <>
              {" "}
              <span className={styles.highlight}>({highlight})</span>
            </>
          )}
        </p>
      </div>
      <ul className={styles.features}>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}
