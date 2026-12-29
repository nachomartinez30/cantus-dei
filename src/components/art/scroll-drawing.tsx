"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";

/** Line drawing whose strokes, all with `pathLength={1}`, are drawn as the page scrolls. */
export function ScrollDrawing({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "start 55%"] });

  return (
    <motion.div
      ref={ref}
      data-drawing
      className={className}
      style={{ "--drawn": scrollYProgress } as React.ComponentProps<typeof motion.div>["style"]}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full"
      >
        {children}
      </svg>
    </motion.div>
  );
}
