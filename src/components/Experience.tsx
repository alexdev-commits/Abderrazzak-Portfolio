"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";
import { CardOverlay } from "./CardOverlay";
import { Icon } from "./Icons";
import { ExternalLink } from "./Link";
import { itemVariants } from "./motion";
import { Tag } from "./Tag";

export function Experience() {
  return (
    <div>
      <ol className="group/list">
        {experiences.map((experience, index) => (
          <motion.li
            key={index}
            className="mb-12"
            variants={itemVariants}
          >
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <CardOverlay />
              <header
                className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2"
                aria-label={experience.date
                  .replace("—", "to")
                  .replace("Dec", "December")}
              >
                {experience.date || ""}
              </header>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200">
                  {experience.positions.map((position, positionIndex) =>
                    positionIndex === 0 ? (
                      <div key={positionIndex}>
                        <ExternalLink
                          title={`${position} · ${experience.company.name}`}
                          label={`${position} at ${experience.company.name}`}
                          url={experience.company.link}
                          fill
                        />
                      </div>
                    ) : (
                      <div
                        key={positionIndex}
                        className="text-slate-500"
                        aria-hidden="true"
                      >
                        {position}
                      </div>
                    ),
                  )}
                </h3>
                <p className="mt-2 text-sm leading-normal">{experience.desc}</p>
                {experience.links && (
                  <ul
                    className="mt-2 flex flex-wrap"
                    aria-label="Related links"
                  >
                    {experience.links.map((link, linkIndex) => (
                      <li className="mr-4" key={linkIndex}>
                        <a
                          className="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300"
                          href={link.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`${link.title} (opens in a new tab)`}
                        >
                          <Icon use="link" className="mr-1 h-3 w-3" />
                          <span>{link.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                {experience.tech && (
                  <ul
                    className="mt-2 flex flex-wrap"
                    aria-label="Technologies used"
                  >
                    {experience.tech.map((tech, techIndex) => (
                      <li className="mr-1.5 mt-2" key={techIndex}>
                        <Tag text={tech} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <motion.div className="mt-12" variants={itemVariants}>
        <ExternalLink
          title="View Full Résumé"
          url="/resume.pdf"
          className="font-semibold text-slate-200"
        />
      </motion.div>
    </div>
  );
}
