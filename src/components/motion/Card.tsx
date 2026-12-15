import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { motion } from "motion/react";
import { Card as BaseCard } from "@/components/ui/card";

export { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const MotionBase = motion.create(BaseCard);

/** The shadcn card, rising into view on scroll and lifting a little under the pointer. */
export const Card = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<typeof MotionBase>>(function Card(props, ref) {
  return (
    <MotionBase
      ref={ref}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 0.8, 0.3, 1] }}
      {...props}
    />
  );
});
