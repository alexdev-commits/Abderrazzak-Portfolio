"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { oldSites } from "@/data/portfolio";
import { Icon } from "./Icons";

export function Tardis() {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setContainer} className="absolute bottom-0 right-0">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button className="hover:-text-teal-300 inline-flex items-center px-2 py-4 font-medium text-slate-400 hover:-translate-y-2">
            <span className="sr-only">Click to time travel</span>
            <Image
              src="/images/tardis/rotate.gif"
              alt="Spinning Tardis from Doctor Who"
              width={100}
              height={86}
            />
          </button>
        </Dialog.Trigger>
        <Dialog.Portal container={container}>
          <Dialog.Overlay className="DialogOverlay portal fixed left-0 top-0 z-40 h-screen w-screen bg-slate-900/10 backdrop-blur transition">
            <div className="portal-inner">
              <div />
              <div />
              <div />
              <div />
              <div />
            </div>
          </Dialog.Overlay>
          <Dialog.Content className="DialogContent fixed left-1/2 top-1/2 z-40 flex h-full w-full -translate-x-1/2 -translate-y-1/2 justify-center rounded sm:items-center">
            <Dialog.Close asChild className="absolute right-0 top-0">
              <button
                className="p-4 hover:text-slate-200 focus-visible:text-slate-200"
                aria-label="Close"
              >
                <Icon use="close" className="h-7 w-7" />
              </button>
            </Dialog.Close>
            <div style={{ perspective: "400px" }}>
              <div className="star-wars-skew">
                <Dialog.Title className="mx-auto mb-12 max-w-xs text-center text-2xl font-semibold leading-tight tracking-tight text-slate-700 sm:text-3xl lg:max-w-md lg:text-4xl">
                  Looking for a different site? Go back in time...
                </Dialog.Title>
                <div className="flex justify-center">
                  <ul
                    className="inline-grid grid-cols-1 gap-2 md:grid-cols-2"
                    aria-label="Previous iterations of AbderrazzakElkhatabi.com"
                  >
                    {oldSites.map((site, index) => (
                      <li key={index}>
                        <a
                          className="group relative block transition-all"
                          href={site.url}
                          aria-label={`AbderrazzakElkhatabi.com ${site.label}`}
                        >
                          <Image
                            className="mx-auto rounded border-2 border-zinc-900/30 drop-shadow-md group-hover:drop-shadow-xl"
                            src={site.image}
                            alt={`Screenshot of AbderrazzakElkhatabi.com ${site.label}`}
                            width={180}
                            height={48}
                          />
                          <div className="absolute left-0 top-0 hidden h-full w-full items-center justify-center rounded border-4 border-teal-400/0 bg-zinc-900/30 align-middle opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:flex">
                            <h3 className="not-sr-only text-xl font-semibold text-white">
                              {site.title}
                            </h3>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <a
              className="absolute inset-x-0 bottom-0 z-40 block p-8 text-center text-xs text-slate-500 underline hover:text-slate-200 focus-visible:text-slate-200 sm:left-auto md:p-4"
              href="https://codepen.io/jasesmith/pen/qqgvZe"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Credit: A Portal to Tomorrow by @jasesmith (opens CodePen in a new tab)"
            >
              A Portal to Tomorrow by @jasesmith
            </a>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
