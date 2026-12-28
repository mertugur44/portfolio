"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

export interface SpectrumProjectItem {
  id: string;
  title: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string | null;
  stack: string[];
  stars?: number;
  isArchiveLink?: boolean;
}

interface SpectrumZone {
  id: string;
  accentHex: string;
  canvasWash: string;
  compactWash: string;
  range: readonly [number, number];
}

// Doygun, sıcak 17. yy prizma ışığı bölgeleri (kızıl, kehribar, altın, zümrüt, safir, menekşe):
// Üst sıra: Kızıl (sol) · Kehribar (orta) · Altın (sağ)
// Alt sıra: Zümrüt (sol) · Safir (orta) · Menekşe (sağ)
const PRISM_ZONES: readonly SpectrumZone[] = [
  {
    id: "crimson",
    accentHex: "#b91c2c",
    canvasWash:
      "radial-gradient(ellipse 50% 56% at 17% 34%, rgba(214, 34, 48, 0.52) 0%, rgba(232, 68, 72, 0.34) 34%, rgba(244, 122, 118, 0.14) 64%, transparent 94%)",
    compactWash:
      "radial-gradient(ellipse 76% 72% at 50% 50%, rgba(214, 34, 48, 0.36) 0%, rgba(232, 68, 72, 0.17) 48%, transparent 84%)",
    range: [0.08, 0.2],
  },
  {
    id: "amber",
    accentHex: "#cf540c",
    canvasWash:
      "radial-gradient(ellipse 50% 56% at 50% 34%, rgba(236, 102, 16, 0.50) 0%, rgba(248, 138, 44, 0.32) 34%, rgba(253, 180, 96, 0.14) 64%, transparent 94%)",
    compactWash:
      "radial-gradient(ellipse 76% 72% at 50% 50%, rgba(236, 102, 16, 0.34) 0%, rgba(248, 138, 44, 0.16) 48%, transparent 84%)",
    range: [0.21, 0.33],
  },
  {
    id: "gold",
    accentHex: "#ae7906",
    canvasWash:
      "radial-gradient(ellipse 50% 56% at 83% 34%, rgba(228, 174, 8, 0.54) 0%, rgba(244, 202, 42, 0.35) 34%, rgba(252, 228, 110, 0.15) 64%, transparent 94%)",
    compactWash:
      "radial-gradient(ellipse 76% 72% at 50% 50%, rgba(228, 174, 8, 0.38) 0%, rgba(244, 202, 42, 0.18) 48%, transparent 84%)",
    range: [0.34, 0.46],
  },
  {
    id: "emerald",
    accentHex: "#137a40",
    canvasWash:
      "radial-gradient(ellipse 50% 56% at 17% 76%, rgba(18, 160, 78, 0.48) 0%, rgba(54, 192, 110, 0.30) 34%, rgba(116, 220, 156, 0.13) 64%, transparent 94%)",
    compactWash:
      "radial-gradient(ellipse 76% 72% at 50% 50%, rgba(18, 160, 78, 0.32) 0%, rgba(54, 192, 110, 0.15) 48%, transparent 84%)",
    range: [0.47, 0.59],
  },
  {
    id: "sapphire",
    accentHex: "#1b52c2",
    canvasWash:
      "radial-gradient(ellipse 50% 56% at 50% 76%, rgba(30, 102, 232, 0.48) 0%, rgba(74, 140, 246, 0.30) 34%, rgba(132, 182, 252, 0.13) 64%, transparent 94%)",
    compactWash:
      "radial-gradient(ellipse 76% 72% at 50% 50%, rgba(30, 102, 232, 0.32) 0%, rgba(74, 140, 246, 0.15) 48%, transparent 84%)",
    range: [0.6, 0.72],
  },
  {
    id: "violet",
    accentHex: "#6928be",
    canvasWash:
      "radial-gradient(ellipse 50% 56% at 83% 76%, rgba(128, 54, 226, 0.49) 0%, rgba(164, 102, 244, 0.31) 34%, rgba(198, 156, 252, 0.13) 64%, transparent 94%)",
    compactWash:
      "radial-gradient(ellipse 76% 72% at 50% 50%, rgba(128, 54, 226, 0.34) 0%, rgba(164, 102, 244, 0.16) 48%, transparent 84%)",
    range: [0.73, 0.85],
  },
];

// Daha çevik tepki ve erken uyku eşiği (gereksiz kuyruk RAF karelerini önler)
const SCROLL_SPRING_CONFIG = {
  stiffness: 260,
  damping: 34,
  mass: 0.18,
  restDelta: 0.002,
  restSpeed: 0.01,
} as const;

const emptySubscribe = () => () => {};

interface SpectrumZoneWashProps {
  zone: SpectrumZone;
  progress: MotionValue<number>;
}

function SpectrumZoneWash({ zone, progress }: SpectrumZoneWashProps) {
  const [start, end] = zone.range;
  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        opacity,
        backgroundImage: zone.canvasWash,
      }}
      className="pointer-events-none absolute inset-0 mix-blend-multiply transform-gpu will-change-[opacity]"
    />
  );
}

interface SpectrumProjectEntryProps {
  item: SpectrumProjectItem;
  zone: SpectrumZone;
  progress: MotionValue<number>;
  reduceMotion: boolean;
}

function SpectrumProjectEntry({
  item,
  zone,
  progress,
  reduceMotion,
}: SpectrumProjectEntryProps) {
  const [start, end] = zone.range;

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const translateY = useTransform(progress, [start, end], [10, 0]);
  const pointerEvents = useTransform(progress, (v) =>
    v >= start + 0.03 ? "auto" : "none",
  );

  return (
    <motion.li
      style={{
        opacity,
        y: reduceMotion ? 0 : translateY,
        pointerEvents,
      }}
      className="relative flex w-full flex-col justify-center transform-gpu will-change-[opacity,transform]"
    >
      {/* Mobil/tablet yerel renk perdesi (normal alpha ile sıfır backdrop-readback maliyeti) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-2.5 lg:hidden"
        style={{ backgroundImage: zone.compactWash }}
      />

      <article className="group relative flex flex-col justify-between space-y-1 xl:space-y-1.5">
        {/* İnce mürekkep üst çizgisi ve doygun prizma renk işareti */}
        <div
          aria-hidden="true"
          className="relative h-[1.5px] w-full bg-[#1a0f08]/35"
        >
          <span
            className="absolute top-0 left-0 h-[3px] w-8 -translate-y-[0.75px] rounded-full transition-all duration-300 group-hover:w-14"
            style={{ backgroundColor: zone.accentHex }}
          />
        </div>

        {/* 17. yüzyıl zarif eğik serif (Cormorant Garamond bold italic) — orijinal depo yazımı */}
        <h3 className="pt-0.5 font-canvas-ornate text-[18px] font-bold italic leading-[1.14] tracking-[0.005em] text-[#1a0f08] sm:text-[19.5px] xl:text-[22px]">
          <a
            href={item.liveUrl ?? item.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-1.5 break-words decoration-[#1a0f08]/70 decoration-[1.5px] underline-offset-4 transition-colors hover:text-[#4e1607] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a0f08]"
          >
            <span>{item.title}</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-canvas-body text-xs font-bold not-italic text-[#2c1b10] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a0f08]"
            >
              ↗
            </span>
          </a>
        </h3>

        <p className="line-clamp-2 font-canvas-body text-[13.5px] font-semibold leading-[1.38] text-[#1f130b] sm:text-[14.5px] xl:line-clamp-3 xl:text-[15.5px]">
          {item.description}
        </p>

        <p className="pt-0.5 font-canvas-body text-[12px] font-bold italic tracking-[0.02em] text-[#2c1b10] xl:text-[13px]">
          {item.stack.join(" · ")}
          {item.liveUrl && item.githubUrl ? (
            <>
              {" · "}
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#4e1607]"
              >
                GitHub
              </a>
            </>
          ) : null}
        </p>
      </article>
    </motion.li>
  );
}

interface SpectrumProjectsCanvasProps {
  slots: SpectrumProjectItem[];
}

export function SpectrumProjectsCanvas({ slots }: SpectrumProjectsCanvasProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = isMounted && Boolean(prefersReducedMotion);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING_CONFIG);
  const progress = reduceMotion ? scrollYProgress : smoothProgress;

  // Karanlıktan aydınlığa geçiş (yalnızca GPU-birleştirilmiş opacity katmanları)
  const roomDimFull = useTransform(progress, [0.04, 0.5, 0.86], [0.78, 0.3, 0]);
  const roomDimCalm = useTransform(progress, [0.04, 0.84], [0.3, 0]);
  const canvasDimFull = useTransform(progress, [0.04, 0.5, 0.82], [0.6, 0.2, 0]);
  const canvasDimCalm = useTransform(progress, [0.04, 0.8], [0.22, 0]);
  const roomDimOpacity = reduceMotion ? roomDimCalm : roomDimFull;
  const canvasDimOpacity = reduceMotion ? canvasDimCalm : canvasDimFull;

  const headerOpacity = useTransform(progress, [0.04, 0.26], [0.2, 1]);

  // Donanım hızlandırmalı normal-alpha ışık parıltısı ve tarayan huzme (ağır mix-blend-screen kaldırıldı)
  const prismSweepOpacity = useTransform(
    progress,
    [0.04, 0.4, 0.88],
    [0, 0.38, 0.14],
  );
  const beamShift = useTransform(progress, [0.05, 0.85], ["-30%", "30%"]);
  const beamOpacity = useTransform(
    progress,
    [0.05, 0.2, 0.8, 0.94],
    [0, 0.42, 0.32, 0],
  );
  const spectrumRibbonScale = useTransform(progress, [0.08, 0.85], [0, 1]);

  const visibleSlots = slots.slice(0, 6);

  return (
    <section
      ref={sectionRef}
      id="projeler"
      className="relative h-[345vh] w-full scroll-mt-16 bg-[#1d150e] text-[#1a0f08]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#1d150e] [contain:layout_paint]">
        {/* Tek birleşik sahne ağacı: çift <Image> ve çift proje listesi DOM yükünü ortadan kaldırır */}
        <div className="relative h-full w-full">
          <div className="absolute inset-0 flex items-center justify-center px-4 pt-18 pb-10 sm:px-6 lg:inset-auto lg:top-1/2 lg:left-1/2 lg:block lg:aspect-[16/9] lg:w-[max(110vw,195.6vh)] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:p-0">
            <Image
              src="/images/projects-canvas-bg.jpeg"
              alt="Atölyedeki ahşap şövale üzerinde duran gerilmiş ressam tuvali"
              fill
              loading="eager"
              decoding="async"
              quality={100}
              sizes="100vw"
              className="object-cover object-center transform-gpu"
            />

            {/* Atölye sahnesini girişte loş tutan ve ışıklar yandıkça sıfırlanan karartma perdesi */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: roomDimOpacity }}
              className="pointer-events-none absolute inset-0 z-[5] bg-[#0a0705] transform-gpu will-change-[opacity]"
            />

            {!reduceMotion ? (
              <>
                {/* Sıcak atmosferik prizma parıltısı (normal alpha — sıfır tam ekran blend-readback maliyeti) */}
                <motion.div
                  aria-hidden="true"
                  style={{
                    opacity: prismSweepOpacity,
                    background:
                      "radial-gradient(ellipse 64% 54% at 50% 50%, rgba(255, 232, 178, 0.28) 0%, rgba(236, 146, 104, 0.12) 44%, transparent 72%)",
                  }}
                  className="pointer-events-none absolute inset-0 z-[6] hidden transform-gpu will-change-[opacity] lg:block"
                />

                {/* Scroll ile soldan sağa tuvali tarayan ince prizma ışık huzmesi (saf transform + opacity) */}
                <motion.div
                  aria-hidden="true"
                  style={{
                    x: beamShift,
                    opacity: beamOpacity,
                    background:
                      "linear-gradient(112deg, transparent 32%, rgba(255, 240, 198, 0.36) 46%, rgba(255, 176, 128, 0.22) 50%, rgba(160, 198, 255, 0.2) 54%, transparent 68%)",
                  }}
                  className="pointer-events-none absolute inset-y-0 -inset-x-[15%] z-[7] hidden transform-gpu will-change-[transform,opacity] lg:block"
                />
              </>
            ) : null}

            {/* Tuval yüzeyi: isolate + contain ile multiply harmanlaması 4MP sahne yerine yalnızca tuval kutusuna sınırlandırılır */}
            <div className="relative z-10 mx-auto my-auto flex h-[80%] w-full max-w-2xl flex-col overflow-hidden rounded-[4px] bg-[#f7f2e7]/94 px-5 py-4 shadow-xl isolate [contain:layout_paint] sm:px-8 sm:py-6 lg:absolute lg:top-[23.8%] lg:left-[27.6%] lg:m-0 lg:h-[54.6%] lg:w-[44.8%] lg:max-w-none lg:rounded-[2px] lg:bg-transparent lg:p-0 lg:shadow-none">
              {/* Masaüstü 6 doygun spektrum ışık bölgesi (izole grup içinde hafif harmanlama) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[2] hidden lg:block"
              >
                {PRISM_ZONES.map((zone) => (
                  <SpectrumZoneWash
                    key={zone.id}
                    zone={zone}
                    progress={progress}
                  />
                ))}
              </div>

              {/* Tuval üst başlığı + 17. yy dönem tipografili 3x2 proje ızgarası */}
              <div className="relative z-10 flex min-h-0 flex-1 flex-col lg:px-5 lg:pt-3.5 lg:pb-3.5 xl:px-9 xl:pt-5 xl:pb-5">
                <motion.header
                  style={{ opacity: headerOpacity }}
                  className="shrink-0 pb-2 text-center transform-gpu will-change-[opacity] sm:pb-3 lg:pb-2 xl:pb-3"
                >
                  <p className="font-canvas-title text-[11px] font-bold uppercase tracking-[0.28em] text-[#2c1b10] lg:text-[10.5px] xl:text-[11.5px]">
                    03 — PROJELER
                  </p>
                  <h2 className="mt-1 font-canvas-title text-2xl font-bold tracking-[0.05em] text-[#1a0f08] lg:mt-0.5 lg:text-xl xl:text-[1.72rem]">
                    Tayf &amp; Çalışmalar
                  </h2>
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-1.5 hidden w-28 items-center gap-2 text-[#2c1b10]/55 lg:flex"
                  >
                    <span className="h-px flex-1 bg-[#1a0f08]/35" />
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#2c1b10]/65" />
                    <span className="h-px flex-1 bg-[#1a0f08]/35" />
                  </div>
                </motion.header>

                <ul className="grid min-h-0 flex-1 grid-cols-1 items-center gap-x-6 gap-y-3 overflow-y-auto py-1 sm:grid-cols-2 sm:gap-y-4 lg:grid-cols-3 lg:grid-rows-2 lg:gap-x-5 lg:gap-y-2 lg:overflow-visible lg:py-0 xl:gap-x-8 xl:gap-y-3.5">
                  {visibleSlots.map((item, index) => (
                    <SpectrumProjectEntry
                      key={item.id}
                      item={item}
                      zone={PRISM_ZONES[index]}
                      progress={progress}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                </ul>
              </div>

              {/* Tuval karartması: izole tuvalin en üstünde tek GPU opacity katmanı */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: canvasDimOpacity }}
                className="pointer-events-none absolute inset-0 z-20 bg-[#0e0907] transform-gpu will-change-[opacity]"
              />
            </div>
          </div>
        </div>

        {/* Şövale rafının hemen altına sabitlenmiş sürekli prizma tayf ilerleme çizgisi */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-20 flex justify-center px-6 sm:bottom-4">
          <div className="w-48 sm:w-64">
            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#1a120b]/55 ring-1 ring-[#f5efe4]/15">
              <motion.div
                aria-hidden="true"
                style={{
                  scaleX: spectrumRibbonScale,
                  transformOrigin: "left",
                  background:
                    "linear-gradient(90deg, #b91c2c 0%, #cf540c 20%, #ae7906 40%, #137a40 60%, #1b52c2 80%, #6928be 100%)",
                }}
                className="h-full w-full transform-gpu will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
