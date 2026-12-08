// components/sections/Projects/Projects.tsx
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { getProjectsTitle, type Locale } from "@/lib/i18n";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsMounted } from "@/hooks/useIsMounted";
import {
  ANIMATION_DURATION,
  ANIMATION_EASING,
  TRANSLATE_Y,
  STAGGER_DELAY,
  VIEWPORT_CONFIG,
} from "@/lib/animations";
import ProjectCard from "./ProjectCard/ProjectCard";
import { getProjects } from "./projectsData";
import styles from "./Projects.module.css";

export default function Projects() {
  const pathname = usePathname();
  const currentLocale = (pathname?.split("/")[1] || "fr") as Locale;
  const projectsTitle = getProjectsTitle(currentLocale);
  const reducedMotion = useReducedMotion();
  const isMounted = useIsMounted();
  const shouldAnimate = isMounted && !reducedMotion;

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const projects = getProjects(currentLocale);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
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
      <section id="mesprojets" className={styles.projects}>
        <motion.h2
          key={shouldAnimate ? "h2-a" : "h2-s"}
          {...fadeUp(0)}
        >
          {projectsTitle}
        </motion.h2>

        <div className={styles.projectsContainer}>
          {projects.map((project, index) => (
            <motion.div
              key={shouldAnimate ? `proj-a-${index}` : `proj-s-${index}`}
              {...fadeUp(STAGGER_DELAY * index)}
            >
              <ProjectCard
                project={project}
                isOpen={openIndex === index}
                onToggle={() => toggle(index)}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
