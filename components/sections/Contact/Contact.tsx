// components/sections/Contact/Contact.tsx
"use client";

import { useState, FormEvent } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { CONTACT_LIMITS } from "@/lib/contact/validateContact";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsMounted } from "@/hooks/useIsMounted";
import {
  ANIMATION_DURATION,
  ANIMATION_EASING,
  TRANSLATE_Y,
  STAGGER_DELAY,
  VIEWPORT_CONFIG,
} from "@/lib/animations";
import styles from "./Contact.module.css";

export default function Contact() {
  const pathname = usePathname();
  const currentLocale = (pathname?.split("/")[1] || "fr") as Locale;
  const t = getDictionary(currentLocale);
  const reducedMotion = useReducedMotion();
  const isMounted = useIsMounted();
  const shouldAnimate = isMounted && !reducedMotion;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message:
      currentLocale === "fr"
        ? "Bonjour, je souhaite discuter d'un projet de [site vitrine / site pro / application]. Pouvez-vous me recontacter ?"
        : "Hello, I would like to discuss a project for [showcase site / pro site / application]. Can you contact me back?",
  });

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [honeypot, setHoneypot] = useState("");

  if (!t || !t.contact) {
    return null;
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Le champ piège est vérifié par le serveur.
        body: JSON.stringify({ ...formData, website: honeypot }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          message:
            currentLocale === "fr"
              ? "Bonjour, je souhaite discuter d'un projet de [site vitrine / site pro / application]. Pouvez-vous me recontacter ?"
              : "Hello, I would like to discuss a project for [showcase site / pro site / application]. Can you contact me back?",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 5000);
  };

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "33786599327";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    currentLocale === "fr"
      ? "Bonjour, je souhaite discuter d'un projet web."
      : "Hello, I would like to discuss a web project.",
  )}`;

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

  const fadeFromLeft = shouldAnimate
    ? {
        initial: { opacity: 0, x: -20 },
        whileInView: { opacity: 1, x: 0 },
        viewport: VIEWPORT_CONFIG,
        transition: {
          duration: ANIMATION_DURATION,
          ease: ANIMATION_EASING,
          delay: 0,
        },
      }
    : {};

  const fadeFromRight = shouldAnimate
    ? {
        initial: { opacity: 0, x: 20 },
        whileInView: { opacity: 1, x: 0 },
        viewport: VIEWPORT_CONFIG,
        transition: {
          duration: ANIMATION_DURATION,
          ease: ANIMATION_EASING,
          delay: 0.15,
        },
      }
    : {};

  return (
    <>
      <section id="contact" className={styles.contact}>
        <motion.div
          key={shouldAnimate ? "header-a" : "header-s"}
          className={styles.header}
          {...fadeUp(0)}
        >
          <h2>{t.contact.title}</h2>
          <p className={styles.subtitle}>
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className={styles.contactContainer}>
          <motion.div
            key={shouldAnimate ? "form-a" : "form-s"}
            className={styles.formContainer}
            {...fadeFromLeft}
          >
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className={styles.formGroup}>
                <label htmlFor="name">{t.contact.form.name}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder={t.contact.form.namePlaceholder}
                  required
                  disabled={status === "sending"}
                  maxLength={CONTACT_LIMITS.name}
                  autoComplete="name"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">{t.contact.form.email}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder={t.contact.form.emailPlaceholder}
                  required
                  disabled={status === "sending"}
                  maxLength={CONTACT_LIMITS.email}
                  autoComplete="email"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">{t.contact.form.message}</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder={t.contact.form.messagePlaceholder}
                  rows={6}
                  maxLength={CONTACT_LIMITS.message}
                  required
                  disabled={status === "sending"}
                />
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status === "sending"}
              >
                {status === "sending"
                  ? t.contact.form.sending
                  : t.contact.form.submit}
              </button>

              {status === "success" && (
                <p className={styles.successMessage}>
                  {t.contact.form.success}
                </p>
              )}
              {status === "error" && (
                <p className={styles.errorMessage}>{t.contact.form.error}</p>
              )}
            </form>
          </motion.div>

          <motion.div
            key={shouldAnimate ? "alt-a" : "alt-s"}
            className={styles.alternativesContainer}
            {...fadeFromRight}
          >
            <h3>{t.contact.alternatives.title}</h3>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.altCard}
              aria-label={t.contact.alternatives.whatsapp.cta}
            >
              <div className={styles.altIcon}></div>
              <div className={styles.altContent}>
                <h4>
                  {t.contact.alternatives.whatsapp.title}{" "}
                  <i className="bi bi-whatsapp" aria-hidden="true"></i>
                </h4>
                <p className={styles.altSubtitle}>
                  {t.contact.alternatives.whatsapp.subtitle}
                </p>
                <span className={styles.altCta}>
                  {t.contact.alternatives.whatsapp.cta} →
                </span>
              </div>
            </a>

            <a
              href="mailto:contact@christophetesconidev.com"
              className={styles.altCard}
              aria-label={t.contact.alternatives.email.cta}
            >
              <div className={styles.altIcon}></div>
              <div className={styles.altContent}>
                <h4>
                  {t.contact.alternatives.email.title}{" "}
                  <i className="bi bi-envelope"></i>
                </h4>
                <p className={styles.altEmail}>
                  {t.contact.alternatives.email.address}
                </p>
                <span className={styles.altCta}>
                  {t.contact.alternatives.email.cta} →
                </span>
              </div>
            </a>
          </motion.div>
        </div>

        <div className={styles.trustBadges}>
          {[
            t.contact.trust.response,
            t.contact.trust.quote,
            t.contact.trust.location,
          ].map((badge, index) => (
            <motion.div
              key={shouldAnimate ? `badge-a-${index}` : `badge-s-${index}`}
              className={styles.badge}
              {...fadeUp(STAGGER_DELAY * index)}
            >
              <span
                className={index === 2 ? styles.badgeIcon : styles.badgeIcon2}
              ></span>
              <span>{badge}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
