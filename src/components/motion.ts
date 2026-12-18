import { stagger } from "framer-motion";

export const containerVariants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: stagger(0.05, { startDelay: 0.04 }),
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export const animateIn = {
  variants: containerVariants,
  initial: "hidden",
  animate: "show",
};

export const whileInView = {
  variants: containerVariants,
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: "some" as const },
};
