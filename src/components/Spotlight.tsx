"use client";

import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";

const INITIAL_BACKGROUND = `radial-gradient(\n              600px circle at 0px 0px,\n              rgba(29, 78, 216, 0.15),\n              transparent 80%\n            )`;

export function Spotlight({ children }: { children: ReactNode }) {
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const { left, top } = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(\n              600px circle at ${x}px ${y}px,\n              rgba(29, 78, 216, 0.15),\n              transparent 80%\n            )`;
    }
  };

  return (
    <div
      className="__variable_20b187 group/spotlight relative"
      onMouseMove={handleMouseMove}
    >
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-30 transition duration-300 lg:absolute"
        style={{ background: INITIAL_BACKGROUND }}
      />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0">
        <a
          href="#content"
          className="absolute left-0 top-0 block -translate-x-full rounded bg-yellow-500 px-4 py-3 text-sm font-bold uppercase tracking-widest text-slate-900 focus-visible:translate-x-0 focus-visible:text-slate-900"
        >
          Skip to Content
        </a>
        {children}
      </div>
    </div>
  );
}
