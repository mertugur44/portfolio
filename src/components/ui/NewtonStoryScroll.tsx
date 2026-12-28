"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type {
  AboutContent,
  HeroContent,
  ProjectsIntroContent,
} from "@/lib/data";

interface NewtonStoryScrollProps {
  hero: HeroContent;
  about: AboutContent;
  projectsIntro: ProjectsIntroContent;
}

const APPLE_PORTAL_ORIGIN = "39% 46%";
const PRISM_PORTAL_ORIGIN = "41% 31%";

const emptySubscribe = () => () => {};

const GLASS_CARD_CLASS =
  "w-full max-w-lg rounded-2xl border border-white/15 bg-neutral-950/55 p-6 text-left shadow-xl backdrop-blur-md md:p-8";

const CARD_POSITION_CLASS =
  "flex h-full w-full items-center justify-center px-6 sm:px-10 lg:absolute lg:inset-y-0 lg:left-[54%] lg:right-[6%] lg:w-auto lg:px-0";

export function NewtonStoryScroll({
  hero,
  about,
  projectsIntro,
}: NewtonStoryScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = isMounted && Boolean(prefersReducedMotion);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Sahne 1 (0% – 33%): Açılış metni Sahne 2 gelmeden tamamen kaybolur (ghosting yok)
  const scene1TextOpacity = useTransform(scrollYProgress, [0, 0.19, 0.26], [1, 1, 0]);
  const scene1TextY = useTransform(scrollYProgress, [0, 0.26], [0, -24]);
  const scene1PointerEvents = useTransform(scrollYProgress, (value) =>
    value < 0.25 ? "auto" : "none",
  );

  // Sahne 2 (25% – 40% arası hızlı, net dairesel portal geçişi)
  const scene2Radius = useTransform(scrollYProgress, [0.25, 0.4], [0, 130]);
  const scene2ClipPath = useMotionTemplate`circle(${scene2Radius}% at ${APPLE_PORTAL_ORIGIN})`;
  const scene2FadeOpacity = useTransform(scrollYProgress, [0.25, 0.39], [0, 1]);
  const scene2RingScale = useTransform(scrollYProgress, [0.25, 0.4], [0.06, 2.25]);
  const scene2RingOpacity = useTransform(
    scrollYProgress,
    [0.24, 0.28, 0.37, 0.41],
    [0, 0.85, 0.38, 0],
  );
  const scene2TextOpacity = useTransform(
    scrollYProgress,
    [0.39, 0.45, 0.57, 0.62],
    [0, 1, 1, 0],
  );
  const scene2TextY = useTransform(scrollYProgress, [0.39, 0.45, 0.62], [20, 0, -18]);

  // Sahne 3 (63% – 77% arası hızlı, net dairesel portal geçişi; çift pozlama yok)
  const scene3Radius = useTransform(scrollYProgress, [0.63, 0.77], [0, 135]);
  const scene3ClipPath = useMotionTemplate`circle(${scene3Radius}% at ${PRISM_PORTAL_ORIGIN})`;
  const scene3FadeOpacity = useTransform(scrollYProgress, [0.63, 0.77], [0, 1]);
  const scene3RingScale = useTransform(scrollYProgress, [0.63, 0.77], [0.06, 2.35]);
  const scene3RingOpacity = useTransform(
    scrollYProgress,
    [0.62, 0.66, 0.74, 0.78],
    [0, 0.85, 0.38, 0],
  );
  const scene3TextOpacity = useTransform(
    scrollYProgress,
    [0.77, 0.84, 1],
    [0, 1, 1],
  );
  const scene3TextY = useTransform(scrollYProgress, [0.77, 0.84], [20, 0]);
  const scene3PointerEvents = useTransform(scrollYProgress, (value) =>
    value > 0.76 ? "auto" : "none",
  );

  return (
    <section
      ref={containerRef}
      id="ust"
      className="relative h-[330vh] w-full bg-void"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-void">
        {/* SAHNE 1: Doğal, canlı renklerle tam ekran illüstrasyon */}
        <div className="absolute inset-0 transform-gpu">
          <Image
            src="/images/newton-scene-1.jpeg"
            alt="Elma ağacının altında defterine not alan Isaac Newton"
            fill
            preload
            decoding="async"
            quality={100}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Sahne 1 cam kart: Newton ile sağ kenar arasında ortalı */}
        <motion.div
          style={{
            opacity: scene1TextOpacity,
            y: reduceMotion ? 0 : scene1TextY,
            pointerEvents: scene1PointerEvents,
          }}
          className="absolute inset-0 z-10 transform-gpu will-change-[transform,opacity]"
        >
          <div className={CARD_POSITION_CLASS}>
            <div className={`${GLASS_CARD_CLASS} space-y-5`}>
              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-parchment sm:text-5xl lg:text-6xl">
                <span className="block">Merhaba,</span>{" "}
                <span className="block">ben Mert.</span>
              </h1>
              <p className="text-base leading-relaxed text-parchment/90 sm:text-lg">
                {hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={hero.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-apple px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:bg-apple-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-apple"
                >
                  <span>{hero.primaryCta.label}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                  >
                    <path
                      d="M8 3v10m0 0-4-4m4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>

                <a
                  href={hero.secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                  >
                    <path
                      d="M5 11 11 5m0 0H6m5 0v5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SAHNE 2: Elmanın düşüşü (hızlı ve net clip-path portal; azaltılmış harekette yumuşak opacity geçişi) */}
        <motion.div
          style={{
            clipPath: reduceMotion ? "none" : scene2ClipPath,
            opacity: reduceMotion ? scene2FadeOpacity : 1,
          }}
          className="absolute inset-0 z-20 transform-gpu will-change-[clip-path,opacity]"
        >
          <Image
            src="/images/newton-scene-2.jpeg"
            alt="Ağaçtan düşen elmaya şaşkınlıkla bakan Isaac Newton"
            fill
            loading="eager"
            decoding="async"
            quality={100}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Sahne 2 ince portal ışık halkası */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: reduceMotion ? 1 : scene2RingScale,
            opacity: reduceMotion ? 0 : scene2RingOpacity,
            left: "39%",
            top: "46%",
          }}
          className="pointer-events-none absolute z-30 h-[85vmax] w-[85vmax] -translate-x-1/2 -translate-y-1/2 transform-gpu rounded-full border border-gold/70 shadow-[0_0_24px_rgba(212,163,89,0.35)] will-change-[transform,opacity]"
        />

        {/* Sahne 2 cam kart: Hakkımda */}
        <motion.div
          style={{
            opacity: scene2TextOpacity,
            y: reduceMotion ? 0 : scene2TextY,
          }}
          className="pointer-events-none absolute inset-0 z-30 transform-gpu will-change-[transform,opacity]"
        >
          <div className={CARD_POSITION_CLASS}>
            <div className={`${GLASS_CARD_CLASS} space-y-5`}>
              <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-parchment sm:text-5xl">
                {about.heading}
              </h2>
              <p className="text-base leading-relaxed text-parchment/90 sm:text-lg">
                {about.summary}
              </p>

              <dl className="flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-4">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="space-y-0.5">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-parchment">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>

        {/* SAHNE 3: Atölyede prizma ve teleskop (hızlı ve net ikinci portal; azaltılmış harekette yumuşak opacity geçişi) */}
        <motion.div
          style={{
            clipPath: reduceMotion ? "none" : scene3ClipPath,
            opacity: reduceMotion ? scene3FadeOpacity : 1,
          }}
          className="absolute inset-0 z-40 transform-gpu will-change-[clip-path,opacity]"
        >
          <Image
            src="/images/newton-scene-3.jpeg"
            alt="Atölyesinde prizmayla ışığı kıran Isaac Newton ve teleskopu"
            fill
            loading="eager"
            decoding="async"
            quality={100}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-void to-transparent"
          />
        </motion.div>

        {/* Sahne 3 ince portal ışık halkası */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: reduceMotion ? 1 : scene3RingScale,
            opacity: reduceMotion ? 0 : scene3RingOpacity,
            left: "41%",
            top: "31%",
          }}
          className="pointer-events-none absolute z-50 h-[85vmax] w-[85vmax] -translate-x-1/2 -translate-y-1/2 transform-gpu rounded-full border border-parchment/65 shadow-[0_0_24px_rgba(242,237,226,0.3)] will-change-[transform,opacity]"
        />

        {/* Sahne 3 cam kart: Üretim / Projeler geçişi */}
        <motion.div
          style={{
            opacity: scene3TextOpacity,
            y: reduceMotion ? 0 : scene3TextY,
            pointerEvents: scene3PointerEvents,
          }}
          className="absolute inset-0 z-50 transform-gpu will-change-[transform,opacity]"
        >
          <div className={CARD_POSITION_CLASS}>
            <div className={`${GLASS_CARD_CLASS} space-y-5`}>
              <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-parchment sm:text-5xl">
                {projectsIntro.heading}
              </h2>
              <p className="text-base leading-relaxed text-parchment/90 sm:text-lg">
                {projectsIntro.description}
              </p>
              <div className="pt-1">
                <Link
                  href="#projeler"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-white/5 px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:border-gold hover:bg-white/10 hover:text-gold"
                >
                  <span>Projeleri Gör</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                  >
                    <path
                      d="M8 3v10m0 0-4-4m4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
