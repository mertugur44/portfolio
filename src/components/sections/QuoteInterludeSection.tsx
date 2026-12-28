"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";

const emptySubscribe = () => () => {};

export function QuoteInterludeSection() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = isMounted && Boolean(prefersReducedMotion);

  return (
    <section
      aria-label="Isaac Newton alıntısı"
      className="relative overflow-hidden border-y border-[#c8a97e]/14 bg-[#120e0b] px-6 py-28 text-[#f5efe4] sm:py-36 md:py-44"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(212, 163, 89, 0.08), transparent 72%)",
      }}
    >
      <motion.figure
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: reduceMotion ? 0.01 : 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <span
          aria-hidden="true"
          className="mb-5 font-canvas-body text-4xl leading-none text-[#c8a97e]/65 select-none sm:text-5xl"
        >
          “
        </span>

        <blockquote className="font-canvas-body text-2xl font-normal italic leading-[1.45] tracking-[0.01em] text-[#f3ead8] sm:text-3xl md:text-[2.15rem]">
          Eğer diğerlerinden daha uzağı görebildiysem, bu devlerin omuzlarında
          durduğum içindir.
        </blockquote>

        <div
          aria-hidden="true"
          className="my-7 flex w-36 items-center gap-3 text-[#c8a97e]/45"
        >
          <span className="h-px flex-1 bg-[#c8a97e]/30" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#c8a97e]/60" />
          <span className="h-px flex-1 bg-[#c8a97e]/30" />
        </div>

        <figcaption className="flex flex-col items-center gap-1">
          <span className="font-signature text-3xl font-normal tracking-wide text-[#d4a359] sm:text-4xl">
            Isaac Newton
          </span>
          <span className="font-canvas-title text-[10px] font-medium uppercase tracking-[0.28em] text-[#a79782]">
            1675
          </span>
        </figcaption>
      </motion.figure>
    </section>
  );
}
