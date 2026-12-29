"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

type TempleBackdropProps = {
  photo: StaticImageData;
  /** Crop and blur of the photo. */
  photoClassName: string;
  /** Layer between the photo and the text, dark or light like the section. */
  shadeClassName: string;
  /** Set it for the photo that is visible on load. */
  isFirstView?: boolean;
};

/**
 * Veiled photo of a temple behind a section, which must be `relative`. It
 * leaves slower than the page on scroll. The footer credits every photo.
 */
export function TempleBackdrop({ photo, photoClassName, shadeClassName, isFirstView = false }: TempleBackdropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 motion-reduce:transform-none!">
        <Image
          src={photo}
          alt=""
          fill
          loading={isFirstView ? "eager" : "lazy"}
          fetchPriority={isFirstView ? "high" : "auto"}
          sizes="(orientation: portrait) 200vw, 100vw"
          className={`object-cover ${photoClassName} ${isFirstView ? "motion-safe:animate-settle" : ""}`}
        />
      </motion.div>
      <div className={`absolute inset-0 ${shadeClassName}`} />
    </div>
  );
}
