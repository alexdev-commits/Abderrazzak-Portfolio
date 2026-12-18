"use client";

import { motion } from "framer-motion";
import { itemVariants } from "./motion";

const linkClass = "font-medium text-slate-200";

const korokColors = [
  "group-hover/korok:text-red-400",
  "group-hover/korok:text-orange-400",
  "group-hover/korok:text-yellow-400",
  "group-hover/korok:text-lime-400",
  "group-hover/korok:text-green-400",
  "group-hover/korok:text-teal-400",
  "group-hover/korok:text-cyan-400",
  "group-hover/korok:text-sky-400",
  "group-hover/korok:text-blue-400",
  "group-hover/korok:text-indigo-400",
  "group-hover/korok:text-violet-400",
];

const korokDelays = [
  "delay-[50ms]",
  "delay-[75ms]",
  "delay-[100ms]",
  "delay-[125ms]",
  "delay-[150ms]",
  "delay-[175ms]",
  "delay-[200ms]",
  "delay-[225ms]",
  "delay-[250ms]",
  "delay-[275ms]",
  "delay-[300ms]",
];

export function About() {
  return (
    <div>
      <motion.p className="mb-4" variants={itemVariants}>
        Hi there! I&apos;m Abderrazzak, and I like building things. I&apos;m a
        frontend engineer with expertise in crafting accessible, pixel-perfect
        user interfaces. I take pride in creating thoughtful, inclusive
        products and have a sharp eye for the little details that separate a
        good product from an exceptional one. I enjoy working most at the
        intersection of design and engineering, where great user experience
        meets clean, scalable code.
      </motion.p>
      <motion.p className="mb-4" variants={itemVariants}>
        Currently, I&apos;m a Senior Frontend Engineer at{" "}
        <a
          className={linkClass}
          href="https://www.klaviyo.com/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Klaviyo (opens in a new tab)"
        >
          Klaviyo
        </a>
        , where I work on our design system and help build new products, like{" "}
        <a
          className={linkClass}
          href="https://www.klaviyo.com/composer"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Klaviyo (opens in a new tab)"
        >
          Composer
        </a>
        . I lead engineering efforts across our component library and frontend
        platform, partnering closely with designers and engineers to ensure
        accessibility is built into the foundation of everything we ship.
      </motion.p>
      <motion.p variants={itemVariants}>
        In my spare time, you can usually find me climbing, playing tennis,
        hanging out with my wife and two cats, or running around Hyrule
        searching for{" "}
        <span className="group/korok inline-flex lg:cursor-[url('/images/koroks/Elma.png'),_pointer] lg:font-medium lg:text-slate-200">
          <span className="sr-only">Korok seeds</span>
          {"Korok seeds".split("").map((char, index) => (
            <span
              key={index}
              className={`${korokColors[index]} transition duration-75 group-hover/korok:-translate-y-px ${korokDelays[index]}`}
              aria-hidden="true"
            >
              {char === " " ? "\u00a0" : char}
            </span>
          ))}
        </span>
        .
      </motion.p>
    </div>
  );
}
