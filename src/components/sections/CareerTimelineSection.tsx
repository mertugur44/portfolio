"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { CAREER_MILESTONES } from "@/lib/data";

// 4 durakta duraklayan (plateau) kamera zamanlaması:
// Stop 1: 0%-18%, Stop 2: 27%-46%, Stop 3: 55%-74%, Stop 4: 83%-100%
const PANORAMA_INPUT_RANGE = [0, 0.18, 0.27, 0.46, 0.55, 0.74, 0.83, 1];

const STOP_RANGES: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, 0, 0.18, 0.225],
  [0.225, 0.27, 0.46, 0.505],
  [0.505, 0.55, 0.74, 0.785],
  [0.785, 0.83, 1, 1],
];

const SCROLL_SPRING_CONFIG = {
  stiffness: 210,
  damping: 32,
  mass: 0.25,
  restDelta: 0.0005,
} as const;

const LABEL_ALIGN_CLASSES = [
  "text-left",
  "text-center",
  "text-center",
  "text-right",
] as const;

export function CareerTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxTravelPx, setMaxTravelPx] = useState<number>(0);

  const updateTravel = useCallback(() => {
    const frame = frameRef.current;
    const track = trackRef.current;
    if (!frame || !track) {
      return;
    }

    const frameWidth = frame.getBoundingClientRect().width;
    const trackWidth = track.getBoundingClientRect().width;
    if (frameWidth <= 0 || trackWidth <= 0) {
      return;
    }

    const nextTravel = Math.max(0, Math.round(trackWidth - frameWidth));
    setMaxTravelPx((prev) => (prev === nextTravel ? prev : nextTravel));
  }, []);

  useEffect(() => {
    updateTravel();
    const observer = new ResizeObserver(updateTravel);
    if (frameRef.current) {
      observer.observe(frameRef.current);
    }
    if (trackRef.current) {
      observer.observe(trackRef.current);
    }

    return () => observer.disconnect();
  }, [updateTravel]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING_CONFIG);

  const stop0 = 0;
  const stop1 = -(maxTravelPx / 3);
  const stop2 = -((maxTravelPx * 2) / 3);
  const stop3 = -maxTravelPx;

  const panX = useTransform(smoothProgress, PANORAMA_INPUT_RANGE, [
    stop0,
    stop0,
    stop1,
    stop1,
    stop2,
    stop2,
    stop3,
    stop3,
  ]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  // Tek aktif durak kartı (örtüşme/hayalet metin olmadan)
  const stop0Opacity = useTransform(smoothProgress, [...STOP_RANGES[0]], [1, 1, 1, 0]);
  const stop1Opacity = useTransform(smoothProgress, [...STOP_RANGES[1]], [0, 1, 1, 0]);
  const stop2Opacity = useTransform(smoothProgress, [...STOP_RANGES[2]], [0, 1, 1, 0]);
  const stop3Opacity = useTransform(smoothProgress, [...STOP_RANGES[3]], [0, 1, 1, 1]);
  const stopOpacities = [stop0Opacity, stop1Opacity, stop2Opacity, stop3Opacity];

  const stop0Y = useTransform(smoothProgress, [...STOP_RANGES[0]], [0, 0, 0, -12]);
  const stop1Y = useTransform(smoothProgress, [...STOP_RANGES[1]], [14, 0, 0, -12]);
  const stop2Y = useTransform(smoothProgress, [...STOP_RANGES[2]], [14, 0, 0, -12]);
  const stop3Y = useTransform(smoothProgress, [...STOP_RANGES[3]], [14, 0, 0, 0]);
  const stopYs = [stop0Y, stop1Y, stop2Y, stop3Y];

  const stop0Events = useTransform(smoothProgress, (v) =>
    v <= 0.22 ? "auto" : "none",
  );
  const stop1Events = useTransform(smoothProgress, (v) =>
    v >= 0.23 && v <= 0.5 ? "auto" : "none",
  );
  const stop2Events = useTransform(smoothProgress, (v) =>
    v >= 0.51 && v <= 0.78 ? "auto" : "none",
  );
  const stop3Events = useTransform(smoothProgress, (v) =>
    v >= 0.79 ? "auto" : "none",
  );
  const stopPointerEvents = [stop0Events, stop1Events, stop2Events, stop3Events];

  const dot0Opacity = useTransform(smoothProgress, [0, 0.18, 0.27], [1, 1, 0.5]);
  const dot1Opacity = useTransform(smoothProgress, [0.18, 0.27, 0.46, 0.55], [0.45, 1, 1, 0.5]);
  const dot2Opacity = useTransform(smoothProgress, [0.46, 0.55, 0.74, 0.83], [0.45, 1, 1, 0.5]);
  const dot3Opacity = useTransform(smoothProgress, [0.74, 0.83, 1], [0.45, 1, 1]);
  const dotOpacities = [dot0Opacity, dot1Opacity, dot2Opacity, dot3Opacity];

  const dot0Scale = useTransform(smoothProgress, [0, 0.18, 0.27], [1.28, 1.28, 0.9]);
  const dot1Scale = useTransform(smoothProgress, [0.18, 0.27, 0.46, 0.55], [0.9, 1.28, 1.28, 0.9]);
  const dot2Scale = useTransform(smoothProgress, [0.46, 0.55, 0.74, 0.83], [0.9, 1.28, 1.28, 0.9]);
  const dot3Scale = useTransform(smoothProgress, [0.74, 0.83, 1], [0.9, 1.28, 1.28]);
  const dotScales = [dot0Scale, dot1Scale, dot2Scale, dot3Scale];

  return (
    <section
      ref={sectionRef}
      id="deneyimler"
      className="relative h-[342vh] w-full bg-[#f2ede2] text-void"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center bg-[#f2ede2] px-2 pt-24 pb-10 sm:px-3">
        <div
          ref={frameRef}
          className="relative h-full w-full overflow-hidden rounded-[24px] bg-neutral-950 shadow-xl"
        >
          {/* Yatay kayan panoramik illüstrasyon rayı: ışık huzmesi boyunca 4 duraklı kamera hareketi */}
          <motion.div
            ref={trackRef}
            style={{ x: panX }}
            className="relative h-full w-[135%] min-w-[calc((100dvh-8.5rem)*2.333)] max-w-none transform-gpu will-change-transform"
          >
            <Image
              src="/images/career-panorama.jpeg"
              alt="Pencere ışığından prizmaya ve gökkuşağı tayfına uzanan kariyer panoraması"
              fill
              loading="eager"
              decoding="async"
              quality={100}
              sizes="(max-width: 768px) 220vw, 135vw"
              onLoad={updateTravel}
              className="h-full w-full object-cover object-[0%_88%]"
            />
          </motion.div>

          {/* Alt metin ve zaman çizgisi okunurluğu için koyu geçiş katmanı */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[56%] bg-gradient-to-t from-neutral-950/90 via-neutral-950/45 to-transparent"
          />

          {/* Çerçeve içi alt üçte birlik alan: Aktif cam kart + parlayan ilerleme çubuğu */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 pb-6 sm:px-8 sm:pb-8 lg:px-10">
            <div className="flex w-full flex-col gap-5 sm:gap-6">
              {/* Aktif durak cam kartı */}
              <div className="relative min-h-[150px] sm:min-h-[168px]">
                {CAREER_MILESTONES.map((milestone, index) => (
                  <motion.article
                    key={milestone.id}
                    style={{
                      opacity: stopOpacities[index],
                      y: stopYs[index],
                      pointerEvents: stopPointerEvents[index],
                    }}
                    className="absolute bottom-0 left-0 w-full max-w-md transform-gpu rounded-2xl border border-white/15 bg-neutral-950/60 p-5 text-parchment shadow-xl backdrop-blur-md will-change-[transform,opacity]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-serif text-xs text-gold sm:text-sm">
                          {milestone.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px w-5 bg-parchment/35"
                        />
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                          {milestone.label}
                        </span>
                        {milestone.badge ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-apple/60 bg-apple/30 px-2.5 py-0.5 text-[11px] font-medium text-parchment">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-apple"
                            />
                            {milestone.badge}
                          </span>
                        ) : null}
                      </div>

                      <h2 className="font-serif text-xl font-medium leading-snug tracking-tight text-parchment sm:text-2xl">
                        {milestone.title}
                      </h2>

                      {milestone.period ? (
                        <p className="text-xs font-medium text-gold sm:text-sm">
                          {milestone.period}
                        </p>
                      ) : null}

                      {milestone.description ? (
                        <p className="text-sm leading-relaxed text-parchment/90">
                          {milestone.description}
                        </p>
                      ) : null}

                      {milestone.isOpenSlot ? (
                        <div className="pt-1.5">
                          <Link
                            href="#iletisim"
                            className="inline-flex items-center gap-2 rounded-full bg-apple px-5 py-2 text-xs font-medium text-parchment shadow-lg transition-colors hover:bg-apple-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-apple sm:text-sm"
                          >
                            <span>İletişime Geç</span>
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
                      ) : null}
                    </div>
                  </motion.article>
                ))}
              </div>

              {/* Yatay parlayan ilerleme çubuğu + 4 etiketli nokta */}
              <div className="space-y-3">
                <div className="relative h-0.5 w-full rounded-full bg-white/25">
                  <motion.div
                    aria-hidden="true"
                    style={{ scaleX: progressScaleX, transformOrigin: "left" }}
                    className="absolute inset-0 transform-gpu rounded-full bg-gradient-to-r from-apple via-gold to-parchment shadow-[0_0_16px_rgba(212,163,89,0.9)] will-change-transform"
                  />

                  <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between">
                    {CAREER_MILESTONES.map((milestone, index) => (
                      <motion.span
                        key={milestone.id}
                        aria-hidden="true"
                        style={{
                          opacity: dotOpacities[index],
                          scale: dotScales[index],
                        }}
                        className={`h-3 w-3 transform-gpu rounded-full border-2 border-neutral-950 shadow-[0_0_12px_rgba(212,163,89,0.85)] will-change-transform ${
                          milestone.isOpenSlot ? "bg-apple" : "bg-gold"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <ol className="grid grid-cols-4 gap-2 text-[10px] font-medium uppercase tracking-[0.14em] sm:text-[11px]">
                  {CAREER_MILESTONES.map((milestone, index) => (
                    <motion.li
                      key={milestone.id}
                      style={{ opacity: dotOpacities[index] }}
                      className={`truncate text-parchment [text-shadow:0_1px_8px_rgba(0,0,0,0.85)] ${LABEL_ALIGN_CLASSES[index]}`}
                    >
                      {milestone.label}
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
