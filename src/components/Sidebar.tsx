"use client";

import NextLink from "next/link";
import { motion } from "framer-motion";
import { socials } from "@/data/portfolio";
import { Icon } from "./Icons";
import { containerVariants, itemVariants } from "./motion";

interface Section {
  heading: string;
  label: string;
  hideFromNav?: boolean;
}

interface SidebarProps {
  sections: readonly Section[];
  orchestrate?: boolean;
}

export function Sidebar({ sections, orchestrate = true }: SidebarProps) {
  return (
    <motion.header
      className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24"
      {...(orchestrate
        ? { variants: containerVariants, initial: "hidden" as const, animate: "show" as const }
        : {})}
    >
      <div>
        <motion.h1
          className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl"
          variants={itemVariants}
        >
          <NextLink href="/">Abderrazzak Elkhatabi</NextLink>
        </motion.h1>
        <motion.h2
          className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl"
          variants={itemVariants}
        >
          Frontend Engineer
        </motion.h2>
        <motion.p
          className="mt-4 max-w-xs leading-normal"
          variants={itemVariants}
        >
          I build accessible, pixel-perfect experiences for the web.
        </motion.p>
        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            {sections.map((section, index) =>
              section.hideFromNav ? null : (
                <motion.li
                  key={index}
                  {...(orchestrate ? { variants: itemVariants } : {})}
                >
                  <a
                    className={`group flex items-center py-3 ${
                      index === 0 ? "active" : ""
                    }`}
                    href={`#${section.heading.toLowerCase()}`}
                  >
                    <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none" />
                    <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                      {section.heading}
                    </span>
                  </a>
                </motion.li>
              ),
            )}
          </ul>
        </nav>
      </div>
      <ul
        className="ml-1 mt-8 flex items-center"
        aria-label="Social media"
      >
        {socials.map((social, index) => (
          <motion.li
            key={index}
            className="mr-5 shrink-0 text-xs"
            variants={itemVariants}
          >
            <a
              className="block"
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.title} (opens in a new tab)`}
              title={social.title}
            >
              <span className="sr-only">{social.title}</span>
              <Icon
                use={social.icon}
                className={
                  social.icon === ("twitter-x" as string)
                    ? "h-5 w-5"
                    : "h-6 w-6"
                }
              />
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.header>
  );
}
