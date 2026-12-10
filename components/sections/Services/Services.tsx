// components/sections/Services/Services.tsx
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SERVICE_PATHS, type ServiceId } from "@/lib/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsMounted } from "@/hooks/useIsMounted";
import {
  ANIMATION_DURATION,
  ANIMATION_EASING,
  TRANSLATE_Y,
  STAGGER_DELAY,
  VIEWPORT_CONFIG,
} from "@/lib/animations";
import ServiceCard from "./ServiceCard/ServiceCard";
import styles from "./Services.module.css";

interface Service {
  title: string;
  icon: string;
  description: string[];
  page: string;
  linkLabel: string;
}

export default function Services() {
  const pathname = usePathname();
  const currentLocale = (pathname?.split("/")[1] || "fr") as Locale;
  const t = getDictionary(currentLocale);
  const reducedMotion = useReducedMotion();
  const isMounted = useIsMounted();
  const shouldAnimate = isMounted && !reducedMotion;

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!t || !t.services) {
    return null;
  }

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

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

  return (
    <>
      <section id="services" className={styles.services}>
        <motion.h2
          key={shouldAnimate ? "h2-a" : "h2-s"}
          {...fadeUp(0)}
        >
          {t.services.title}
        </motion.h2>

        <div className={styles.servicesContainer}>
          {t.services.services.map((service: Service, index: number) => (
            <motion.div
              key={shouldAnimate ? `svc-a-${index}` : `svc-s-${index}`}
              {...fadeUp(STAGGER_DELAY * index)}
            >
              <ServiceCard
                service={service}
                href={`/${currentLocale}${SERVICE_PATHS[service.page as ServiceId][currentLocale]}`}
                isOpen={openIndex === index}
                onToggle={() => toggle(index)}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          key={shouldAnimate ? "cta-a" : "cta-s"}
          {...fadeUp(STAGGER_DELAY * t.services.services.length)}
        >
          <button onClick={scrollToContact} className={styles.cta}>
            {t.services.cta}
          </button>
        </motion.div>
      </section>
    </>
  );
}
