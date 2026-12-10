"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import LinkedText from "@/components/shared/LinkedText/LinkedText";
import styles from "./ServiceCard.module.css";

interface Service {
  title: string;
  icon: string;
  description: string[];
  linkLabel: string;
}

interface ServiceCardProps {
  service: Service;
  href: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function ServiceCard({
  service,
  href,
  isOpen,
  onToggle,
}: ServiceCardProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (el) {
      if (isOpen) {
        el.style.maxHeight = el.scrollHeight + "px";
      } else {
        el.style.maxHeight = "0px";
      }
    }
  }, [isOpen]);

  return (
    <article className={styles.card}>

      <header className={styles.cardHeader} onClick={onToggle}>
        <button
          className={styles.toggleBtn}
          aria-expanded={isOpen}
          aria-label={`Toggle ${service.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
        >
          <span className={styles.toggleIcon}>{isOpen ? "−" : "+"}</span>
        </button>
        {/* <span className={styles.icon} aria-hidden="true">
          {service.icon}
        </span> */}
        <h3 className={styles.cardTitle}>
          {service.title}
        </h3>
      </header>

      <div className={styles.cardContent} ref={contentRef}>
        <div className={styles.contentInner}>
          <ul className={styles.description}>
            {service.description.map((item, i) => (
              <li key={i}>
                <LinkedText text={item} />
              </li>
            ))}
          </ul>
          <Link href={href} className={styles.learnMore}>
            {service.linkLabel} →
          </Link>
        </div>
      </div>
    </article>
  );
}
