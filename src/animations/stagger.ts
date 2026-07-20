import type { Variants } from "framer-motion";

export const stagger = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
} satisfies Variants;
