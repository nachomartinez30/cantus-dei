"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { NECK_EDGE, NECK_STRINGS, SILHOUETTE_BODY, SILHOUETTE_STRINGS } from "./guitar-paths";

/**
 * Guitar from the front of the card. It draws itself on load; on scroll the body
 * leaves faster than the strings. It only moves sideways because the strings
 * must keep touching the top edge.
 */
export function HeroGuitar({ className }: { className?: string }) {
  const { scrollY } = useScroll();
  const bodyX = useTransform(scrollY, [0, 700], [0, -110]);
  const stringsX = useTransform(scrollY, [0, 700], [0, -30]);

  return (
    <svg aria-hidden="true" viewBox="0 0 330 600" className={className}>
      <defs>
        <linearGradient id="hero-string" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="60" y2="300">
          <stop offset="0" stopColor="#f5ede2" />
          <stop offset="1" stopColor="#d3a257" />
        </linearGradient>
      </defs>
      <motion.g style={{ x: stringsX }} className="motion-reduce:transform-none!">
        {SILHOUETTE_STRINGS.map((d, index) => (
          <path
            key={d}
            d={`${NECK_STRINGS[index]}${d}`}
            fill={index > 2 ? "url(#hero-string)" : "#d3a257"}
            className="motion-safe:animate-draw-down"
            style={{ animationDelay: `${index * 90}ms` }}
          />
        ))}
      </motion.g>
      <motion.g style={{ x: bodyX }} className="motion-reduce:transform-none!">
        <g className="fill-gold motion-safe:animate-draw-down" style={{ animationDelay: "350ms" }}>
          {[NECK_EDGE, ...SILHOUETTE_BODY].map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </motion.g>
    </svg>
  );
}
