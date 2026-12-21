import type { MotionProps } from "framer-motion";

export const editorialReveal: Pick<MotionProps, "initial" | "whileInView" | "viewport" | "variants"> = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.12 },
  variants: {
    hidden: { opacity: 0, y: 18 },
    visible: (index = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: Math.min(index * 0.06, 0.18),
      },
    }),
  },
};
