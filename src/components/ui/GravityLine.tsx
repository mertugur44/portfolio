"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface GravityLineProps {
  dropLabel: string;
}

export function GravityLine({ dropLabel }: GravityLineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "center 40%"],
  });

  const topLineScale = useTransform(scrollYProgress, [0, 0.55], [0, 1]);
  const dotScale = useTransform(scrollYProgress, [0.4, 0.72, 1], [0.4, 1.2, 1]);
  const dotOpacity = useTransform(scrollYProgress, [0.35, 0.65], [0.2, 1]);
  const ringScale = useTransform(scrollYProgress, [0.45, 0.9], [0.55, 1]);
  const ringOpacity = useTransform(scrollYProgress, [0.45, 0.85], [0, 1]);
  const labelOpacity = useTransform(scrollYProgress, [0.58, 0.92], [0, 1]);
  const labelY = useTransform(scrollYProgress, [0.58, 0.92], [10, 0]);
  const bottomLineScale = useTransform(scrollYProgress, [0.7, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      data-motion-target="gravity-line"
      className="flex flex-col items-center pb-16 pt-2 md:pb-24"
    >
      <div className="relative h-28 w-px overflow-hidden md:h-36">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-parchment/10"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: topLineScale, transformOrigin: "top" }}
          className="absolute inset-0 bg-gradient-to-b from-apple/80 via-apple/45 to-gold/70"
        />
      </div>

      <div className="relative my-3 flex items-center justify-center">
        <motion.span
          aria-hidden="true"
          style={{ scale: ringScale, opacity: ringOpacity }}
          className="absolute h-10 w-10 rounded-full border border-apple/35"
        />
        <motion.span
          aria-hidden="true"
          style={{ scale: ringScale, opacity: ringOpacity }}
          className="absolute h-16 w-16 rounded-full border border-gold/20"
        />
        <motion.span
          aria-hidden="true"
          style={{ scale: dotScale, opacity: dotOpacity }}
          className="relative h-3.5 w-3.5 rounded-full bg-apple shadow-[0_0_24px_rgba(201,59,43,0.75)]"
        />
      </div>

      <motion.p
        style={{ opacity: labelOpacity, y: labelY }}
        className="mt-4 font-serif text-sm italic tracking-wide text-gold"
      >
        “{dropLabel}”
      </motion.p>

      <div className="relative mt-4 h-12 w-px overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{ scaleY: bottomLineScale, transformOrigin: "top" }}
          className="absolute inset-0 bg-gradient-to-b from-gold/45 to-transparent"
        />
      </div>
    </div>
  );
}
