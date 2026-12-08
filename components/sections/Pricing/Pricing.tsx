// components/sections/Pricing/Pricing.tsx
"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsMounted } from "@/hooks/useIsMounted";
import {
  ANIMATION_DURATION,
  ANIMATION_EASING,
  TRANSLATE_Y,
  STAGGER_DELAY,
  VIEWPORT_CONFIG,
} from "@/lib/animations";
import PricingCard from "./Pricingcard/PricingCard";
import styles from "./Pricing.module.css";

interface Package {
  name: string;
  price: string;
  priceNote: string;
  recommended?: boolean;
  installment?: string;
  features: string[];
}

interface Maintenance {
  name: string;
  price: string;
  period: string;
  annualPrice: string;
  annualSaving: string;
  features: string[];
}

export default function Pricing() {
  const pathname = usePathname();
  const currentLocale = (pathname?.split("/")[1] || "fr") as Locale;
  const t = getDictionary(currentLocale);
  const reducedMotion = useReducedMotion();
  const isMounted = useIsMounted();
  const shouldAnimate = isMounted && !reducedMotion;

  if (!t || !t.pricing) {
    return null;
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fadeUp = (delay: number) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: TRANSLATE_Y },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT_CONFIG,
          transition: {
            duration: ANIMATION_DURATION,
            ease: ANIMATION_EASING,
            delay,
          },
        }
      : {};

  const maintenance: Maintenance | undefined = t.pricing.maintenance;

  return (
    <>
      <section id="tarifs" className={styles.pricing}>
        <motion.h2
          key={shouldAnimate ? "h2-a" : "h2-s"}
          {...fadeUp(0)}
        >
          {t.pricing.title}
        </motion.h2>

        <div className={styles.packagesContainer}>
          {t.pricing.packages.map((pkg: Package, index: number) => (
            <motion.div
              key={shouldAnimate ? `pkg-a-${index}` : `pkg-s-${index}`}
              {...fadeUp(STAGGER_DELAY * index)}
            >
              <PricingCard
                package={pkg}
                recommendedLabel={t.pricing.recommendedLabel}
              />
            </motion.div>
          ))}
        </div>

        {maintenance && (
          <motion.div
            key={shouldAnimate ? "maint-a" : "maint-s"}
            className={styles.maintenanceContainer}
            {...fadeUp(STAGGER_DELAY * t.pricing.packages.length)}
          >
            <div className={styles.maintenanceCard}>
              <div className={styles.maintenanceHeader}>
                <h3 className={styles.maintenanceName}>{maintenance.name}</h3>
                <div className={styles.maintenancePricing}>
                  <span className={styles.maintenancePrice}>
                    {maintenance.price}
                  </span>
                  <span className={styles.maintenancePeriod}>
                    {maintenance.period}
                  </span>
                </div>
                <p className={styles.maintenanceAnnual}>
                  {maintenance.annualPrice}{" "}
                  <span className={styles.maintenanceSaving}>
                    ({maintenance.annualSaving})
                  </span>
                </p>
              </div>
              <ul className={styles.maintenanceFeatures}>
                {maintenance.features.map((feature: string, index: number) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}

        <motion.ul
          key={shouldAnimate ? "notes-a" : "notes-s"}
          className={styles.notes}
          {...fadeUp(STAGGER_DELAY * (t.pricing.packages.length + 1))}
        >
          {t.pricing.notes.map((note: string, index: number) => (
            <li key={index}>{note}</li>
          ))}
        </motion.ul>

        <motion.div
          key={shouldAnimate ? "cta-a" : "cta-s"}
          {...fadeUp(STAGGER_DELAY * (t.pricing.packages.length + 2))}
        >
          <button onClick={scrollToContact} className={styles.cta}>
            {t.pricing.cta}
          </button>
        </motion.div>
      </section>
    </>
  );
}
