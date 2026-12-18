"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { CardOverlay } from "./CardOverlay";
import { Icon } from "./Icons";
import { ExternalLink, InternalArrowLink } from "./Link";
import { itemVariants } from "./motion";
import { Tag } from "./Tag";

function ProjectStars({ repoUrl }: { repoUrl: string }) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const repo = repoUrl.split("/")[4];
    fetch(`https://api.github.com/repos/bElkhatabi7/${repo}`)
      .then((response) => response.json())
      .then((data) => {
        const { stargazers_count } = data;
        setStars(stargazers_count);
      })
      .catch((error) => console.error(error));
  }, [repoUrl]);

  if (!stars) return null;

  return (
    <a
      className="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300"
      href={repoUrl}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${stars} stars on GitHub (opens in a new tab)`}
    >
      <Icon use="star" className="mr-1 h-3 w-3" />
      <span>{Number(stars).toLocaleString("en", { useGrouping: true })}</span>
    </a>
  );
}

export function Projects() {
  return (
    <div>
      <ul className="group/list">
        {projects.map((project, index) => (
          <motion.li key={index} className="mb-12" variants={itemVariants}>
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <CardOverlay />
              <div className="z-10 sm:order-2 sm:col-span-6">
                <h3>
                  <ExternalLink title={project.title} url={project.link} fill />
                </h3>
                <p className="mt-2 text-sm leading-normal">{project.desc}</p>
                {project.github && <ProjectStars repoUrl={project.github} />}
                {project.download && (
                  <a
                    className="relative mt-2 inline-flex items-center text-sm font-medium text-slate-300"
                    href={project.download}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Over 100,000 installs on Visual Studio Code Marketplace (opens in a new tab)"
                  >
                    <Icon use="download" className="mr-1 h-4 w-4" />
                    <span>100k+ Installs</span>
                  </a>
                )}
                {project.tech && (
                  <ul
                    className="mt-2 flex flex-wrap"
                    aria-label="Technologies used:"
                  >
                    {project.tech.map((tech, techIndex) => (
                      <li className="mr-1.5 mt-2" key={techIndex}>
                        <Tag text={tech} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <Image
                className="aspect-video object-cover rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1"
                src={project.image}
                alt={project.alt}
                width={200}
                height={48}
              />
            </div>
          </motion.li>
        ))}
      </ul>
      <motion.div className="mt-12" variants={itemVariants}>
        <InternalArrowLink
          title="View Full Project Archive"
          url="/archive"
          className="font-semibold text-slate-200"
        />
      </motion.div>
    </div>
  );
}
