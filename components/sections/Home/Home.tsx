"use client";

import { Fragment, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsMounted } from "@/hooks/useIsMounted";
import {
  ANIMATION_DURATION,
  ANIMATION_EASING,
  TRANSLATE_Y,
} from "@/lib/animations";
import TypingText from "../Animations/TypingText";
import { getHighlightRange } from "./titleHighlight";
import styles from "./Home.module.css";

const WORD_STAGGER = 0.06;

export default function Home() {
  const pathname = usePathname();
  const currentLocale = (pathname?.split("/")[1] || "fr") as Locale;
  const texts = getDictionary(currentLocale);
  const reducedMotion = useReducedMotion();
  const isMounted = useIsMounted();
  const shouldAnimate = isMounted && !reducedMotion;

  const titleWords = texts.titleFreelance.split(" ");
  const highlightRange = getHighlightRange(titleWords, texts.titleHighlight);
  const titleDuration = titleWords.length * WORD_STAGGER + ANIMATION_DURATION;

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentLocale]);

  const fadeUp = (delay: number) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: TRANSLATE_Y },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: ANIMATION_DURATION,
            ease: ANIMATION_EASING,
            delay,
          },
        }
      : {};

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section id="home" className={styles.freelance}>
        <div
          className={styles.freelanceText}
          key={shouldAnimate ? "animated" : "static"}
        >
          <h1 className={styles.mainTitle}>
            {titleWords.map((word, index) => {
              const isHighlight =
                highlightRange !== null &&
                index >= highlightRange.start &&
                index < highlightRange.end;
              const className = isHighlight
                ? `${styles.titleWord} ${styles.titleHighlight}`
                : styles.titleWord;
              return (
                <Fragment key={index}>
                  {shouldAnimate ? (
                    <motion.span
                      className={className}
                      initial={{ opacity: 0, y: TRANSLATE_Y }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: ANIMATION_DURATION,
                        ease: ANIMATION_EASING,
                        delay: WORD_STAGGER * index,
                      }}
                    >
                      {word}
                    </motion.span>
                  ) : (
                    <span className={className}>{word}</span>
                  )}
                  {index < titleWords.length - 1 && " "}
                </Fragment>
              );
            })}
          </h1>

          <TypingText
            text={texts.introSignature}
            delay={shouldAnimate ? titleDuration * 0.6 : 0}
            reducedMotion={!shouldAnimate}
          />

          <motion.p
            key={shouldAnimate ? "p-animated" : "p-static"}
            {...fadeUp(titleDuration * 0.7)}
          >
            {texts.introText}
          </motion.p>

          <motion.div
            key={shouldAnimate ? "cta-animated" : "cta-static"}
            {...fadeUp(titleDuration * 0.85)}
          >
            <button
              onClick={scrollToContact}
              className={styles.cta}
              aria-label={
                currentLocale === "fr"
                  ? "Contactez-moi pour votre projet web"
                  : "Contact me for your web project"
              }
            >
              {texts.contactCTA}
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
