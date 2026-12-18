"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { About } from "./About";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { Projects } from "./Projects";
import { Sidebar } from "./Sidebar";
import { Tardis } from "./Tardis";
import { Writing } from "./Writing";
import { animateIn, itemVariants, whileInView } from "./motion";

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

function subscribeToDesktopQuery(callback: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

export function HomePage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    () => window.matchMedia(DESKTOP_MEDIA_QUERY).matches,
    () => false,
  );
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const nav = document.querySelector(".nav");
    if (!nav || window.innerWidth < 1024) return;
    const activeClass = "active";
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const active = nav.querySelector(`a[href].${activeClass}`);
            active?.classList.remove(activeClass);
            const next = nav.querySelector(
              `a[href="#${entry.target.id}"]`,
            );
            next?.classList.add(activeClass);
          }
        });
      },
      { rootMargin: "0% 0% -70% 0%", threshold: 0 },
    );
    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });
  }, []);

  const sections = [
    { heading: "About", label: "About me", component: <About /> },
    { heading: "Experience", label: "Work experience", component: <Experience /> },
    { heading: "Projects", label: "Selected projects", component: <Projects /> },
    {
      heading: "Writing",
      label: "Blog posts",
      component: <Writing />,
      hideFromNav: true,
    },
  ];

  const device = isMounted ? (isDesktop ? "desktop" : "mobile") : null;
  const animateMobile = device === "mobile" && !prefersReducedMotion;
  const animateDesktop = device === "desktop" && !prefersReducedMotion;

  return (
    <motion.div
      className="lg:flex lg:justify-between lg:gap-4"
      style={device === null ? { opacity: 0 } : undefined}
      {...(animateMobile ? animateIn : {})}
    >
      <Sidebar sections={sections} orchestrate={animateDesktop} />
      <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
        <motion.div {...(animateDesktop ? whileInView : {})}>
          {sections.map((section, index) => (
            <section
              key={section.heading}
              id={section.heading.toLowerCase()}
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
              aria-label={section.label}
              ref={(element) => {
                sectionRefs.current[index] = element;
              }}
            >
              <div
                className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0"
                {...(animateMobile ? { variants: itemVariants } : {})}
              >
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
                  {section.heading}
                </h2>
              </div>
              {section.component}
            </section>
          ))}
          <Footer />
        </motion.div>
      </main>
      <Tardis />
    </motion.div>
  );
}
