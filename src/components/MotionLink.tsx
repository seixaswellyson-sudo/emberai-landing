import type { ComponentProps } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Button link that answers the pointer with a spring (stiffness 150, damping 12). */
export function MotionLink(props: ComponentProps<typeof motion.a>) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      whileHover={reduce ? undefined : { y: -2 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 1 }}
      {...props}
    />
  );
}
