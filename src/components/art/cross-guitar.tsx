"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CROSS_GUITAR } from "./guitar-paths";

/** Guitar from the back of the card, drawn upwards by the scroll until the cross appears. */
export function CrossGuitar({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "end 75%"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);

  return (
    <div ref={ref} className={className}>
      <motion.svg
        data-reveal
        aria-hidden="true"
        viewBox="60 40 286 440"
        style={{ clipPath }}
        className="h-auto w-full fill-ink motion-reduce:[clip-path:none]!"
      >
        <circle cx="228.4" cy="292.4" r="38.7" className="fill-none stroke-gold-dark" strokeWidth="1.8" />
        {CROSS_GUITAR.map((d) => (
          <path key={d} d={d} />
        ))}
      </motion.svg>
    </div>
  );
}
