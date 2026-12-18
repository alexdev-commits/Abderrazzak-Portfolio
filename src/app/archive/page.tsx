import type { Metadata } from "next";
import NextLink from "next/link";
import { Icon } from "@/components/Icons";
import { ExternalLink } from "@/components/Link";
import { Spotlight } from "@/components/Spotlight";
import { Tag } from "@/components/Tag";
import { archiveProjects } from "@/data/archive";

export const metadata: Metadata = {
  title: "Archive",
};

export default function ArchivePage() {
  return (
    <Spotlight>
      <div className="lg:py-24">
        <NextLink
          href="/"
          className="group mb-2 inline-flex items-center font-semibold leading-tight text-teal-300"
        >
          <Icon
            use="arrow-internal"
            className="mr-1 h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-2"
          />
          Abderrazzak Elkhatabi
        </NextLink>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          All Projects
        </h1>
        <table
          id="content"
          className="mt-12 w-full border-collapse text-left"
        >
          <thead className="sticky top-0 z-10 border-b border-slate-300/10 bg-slate-900/75 px-6 py-5 backdrop-blur">
            <tr>
              <th className="py-4 pr-8 text-sm font-semibold text-slate-200">
                Year
              </th>
              <th className="py-4 pr-8 text-sm font-semibold text-slate-200">
                Project
              </th>
              <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 lg:table-cell">
                Made at
              </th>
              <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 lg:table-cell">
                Built with
              </th>
              <th className="hidden py-4 pr-8 text-sm font-semibold text-slate-200 sm:table-cell">
                Link
              </th>
            </tr>
          </thead>
          <tbody>
            {archiveProjects.map((project, index) => {
              const links =
                project.links && project.links.length > 1
                  ? project.links.filter((link) => link.title !== "GitHub")
                  : project.links;

              return (
                <tr
                  key={index}
                  className="border-b border-slate-300/10 last:border-none"
                >
                  <td className="py-4 pr-4 align-top text-sm">
                    <div className="translate-y-px">
                      {new Date(project.date).getFullYear()}
                    </div>
                  </td>
                  <td className="py-4 pr-4 align-top font-semibold leading-snug text-slate-200">
                    <div>
                      <div className="block sm:hidden">
                        {links?.length ? (
                          <ExternalLink
                            title={project.title}
                            url={links[0].url}
                            className="sm:hidden"
                          />
                        ) : (
                          <span>{project.title}</span>
                        )}
                      </div>
                      <div className="hidden sm:block">{project.title}</div>
                    </div>
                  </td>
                  <td className="hidden py-4 pr-4 align-top text-sm lg:table-cell">
                    <div className="translate-y-px whitespace-nowrap">
                      {project.madeAt}
                    </div>
                  </td>
                  <td className="hidden py-4 pr-4 align-top lg:table-cell">
                    <ul className="flex -translate-y-1.5 flex-wrap">
                      {project.builtWith.map((tech, techIndex) => (
                        <li className="my-1 mr-1.5" key={techIndex}>
                          <Tag text={tech} />
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="hidden py-4 align-top sm:table-cell">
                    {links?.length ? (
                      <ul className="translate-y-1">
                        {links.map((link, linkIndex) => (
                          <li className="mb-1 flex items-center" key={linkIndex}>
                            {link.title === "GitHub" ? (
                              <a
                                className="flex items-center text-sm text-slate-400"
                                href={link.url}
                                target="_blank"
                                rel="noreferrer noopener"
                                aria-label="GitHub (opens in a new tab)"
                              >
                                <span>GitHub</span>
                                <Icon
                                  use="github"
                                  className="ml-1.5 h-3.5 w-3.5 shrink-0"
                                />
                              </a>
                            ) : (
                              <ExternalLink
                                title={link.title}
                                url={link.url}
                                className="text-sm text-slate-400"
                                small
                              />
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Spotlight>
  );
}
