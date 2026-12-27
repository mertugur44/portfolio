"use client";

import { useRef, type ReactNode } from "react";
import { easeIn, motion, useScroll, useTransform } from "motion/react";

interface HeroScrollSceneProps {
  children: ReactNode;
}

export function HeroScrollScene({ children }: HeroScrollSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Arka plan katmanlarında hafif parallax derinliği
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const canopyY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const trunkY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const figureY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  // Belirgin kırmızı elma: daldan kopuş, yerçekimi ivmesiyle düşüş, hafif dönüş ve sönümlenme
  const appleY = useTransform(scrollYProgress, [0, 0.85], [0, 440], {
    ease: easeIn,
  });
  const appleX = useTransform(scrollYProgress, [0, 0.85], [0, -10]);
  const appleRotate = useTransform(scrollYProgress, [0, 0.85], [0, 28], {
    ease: easeIn,
  });
  const appleOpacity = useTransform(
    scrollYProgress,
    [0, 0.58, 0.86],
    [1, 1, 0],
  );
  const guideOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      id="ust"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pt-16"
    >
      {/* Arka plan atmosfer katmanı */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 72% 48%, rgba(212, 163, 89, 0.085) 0%, rgba(17, 19, 26, 0.35) 55%, rgba(9, 10, 13, 1) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              "linear-gradient(to top, #090a0d 10%, rgba(9, 10, 13, 0) 100%)",
          }}
        />
      </div>

      {/* Katmanlı ağaç, elmalar ve oturan figür illüstrasyonu */}
      <div
        aria-hidden="true"
        data-scene-layer="hero-illustration"
        className="pointer-events-none absolute inset-0 flex items-end justify-end overflow-hidden opacity-60 lg:opacity-95"
      >
        <svg
          viewBox="0 0 1200 820"
          preserveAspectRatio="xMaxYMax slice"
          className="h-full w-full max-w-[1440px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="canopyGlow" cx="62%" cy="32%" r="42%">
              <stop offset="0%" stopColor="#d4a359" stopOpacity="0.14" />
              <stop offset="65%" stopColor="#171a24" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#090a0d" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heroAppleGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c93b2b" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#c93b2b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="trunkShade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#11131a" />
              <stop offset="55%" stopColor="#1a1d27" />
              <stop offset="100%" stopColor="#0f1117" />
            </linearGradient>
          </defs>

          {/* İnce gökyüzü yörünge yayları */}
          <motion.g style={{ y: orbitY }}>
            <circle
              cx="870"
              cy="240"
              r="330"
              stroke="#d4a359"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
            <circle
              cx="870"
              cy="240"
              r="235"
              stroke="#f2ede2"
              strokeOpacity="0.06"
              strokeDasharray="4 8"
              strokeWidth="1"
            />
          </motion.g>

          {/* Zemin çizgisi / hafif tepe */}
          <path
            d="M0 742C240 722 460 726 700 738C890 748 1040 726 1200 730V820H0V742Z"
            fill="#11131a"
            fillOpacity="0.88"
          />
          <path
            d="M0 742C240 722 460 726 700 738C890 748 1040 726 1200 730"
            stroke="#f2ede2"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {/* Taç arka ışık halkası ve yaprak/taç silüet katmanları */}
          <motion.g data-scene-layer="canopy" style={{ y: canopyY }}>
            <ellipse cx="835" cy="245" rx="330" ry="215" fill="url(#canopyGlow)" />
            <path
              d="M520 265C525 180 615 118 710 124C752 72 842 46 922 72C1004 54 1104 94 1142 178C1186 218 1192 296 1138 346C1068 408 948 398 866 378C764 412 630 402 562 346C532 322 518 296 520 265Z"
              fill="#0e1017"
            />
            <path
              d="M578 258C592 188 672 138 758 148C812 102 908 92 982 132C1056 126 1126 184 1132 256C1074 338 958 358 848 338C748 370 634 336 578 258Z"
              fill="#141722"
              fillOpacity="0.9"
            />
            <path
              d="M640 242C662 186 736 154 812 168C868 138 952 142 1012 184C1062 204 1078 256 1036 296C964 336 842 332 752 312C686 306 632 280 640 242Z"
              fill="#181c28"
              fillOpacity="0.7"
            />
          </motion.g>

          {/* Gövde ve dallar */}
          <motion.g data-scene-layer="trunk" style={{ y: trunkY }}>
            <path
              d="M846 738C858 646 868 552 864 456C862 402 850 356 826 302C802 252 754 224 680 202C744 210 792 228 830 262C854 226 894 196 958 182C906 206 878 238 866 286C892 268 948 254 1016 254C960 272 918 294 892 334C914 398 920 492 924 584C928 654 940 706 966 742L808 742C826 736 840 732 846 738Z"
              fill="url(#trunkShade)"
            />
            <path
              d="M862 440C838 386 792 346 706 322C654 308 612 292 586 276C626 284 672 294 720 306C792 324 844 358 872 414"
              stroke="#1f2330"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M884 416C926 368 982 338 1044 322"
              stroke="#1b1f2b"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Dallardaki sade elmalar (geri planda düşük kontrastlı) */}
          <motion.g data-scene-layer="apples-ambient" style={{ y: canopyY }}>
            <circle cx="960" cy="214" r="6" fill="#5e241f" fillOpacity="0.65" />
            <circle cx="1018" cy="264" r="5.5" fill="#5e241f" fillOpacity="0.55" />
            <circle cx="772" cy="186" r="5" fill="#6b2922" fillOpacity="0.6" />
            <circle cx="888" cy="202" r="5.5" fill="#6e2b24" fillOpacity="0.55" />
            <circle cx="1054" cy="302" r="5" fill="#54201c" fillOpacity="0.5" />
            <circle cx="654" cy="252" r="5.5" fill="#6e2b24" fillOpacity="0.55" />
          </motion.g>

          {/* Düşüş yönünü gösteren ince dikey kılavuz çizgisi */}
          <motion.line
            x1="722"
            y1="364"
            x2="722"
            y2="540"
            stroke="#c93b2b"
            strokeOpacity="0.28"
            strokeDasharray="3 7"
            strokeWidth="1"
            style={{ opacity: guideOpacity }}
          />

          {/* Scroll ile yerçekimi altında düşen tek belirgin kırmızı elma */}
          <motion.g
            data-motion-target="falling-apple"
            style={{
              x: appleX,
              y: appleY,
              rotate: appleRotate,
              opacity: appleOpacity,
              transformBox: "fill-box",
              transformOrigin: "50% 50%",
            }}
          >
            <circle cx="722" cy="346" r="34" fill="url(#heroAppleGlow)" />
            <path
              d="M722 332C722 325 725 321 728 318"
              stroke="#d4a359"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M724 324C731 320 737 322 738 327C732 330 726 329 724 324Z"
              fill="#46593d"
              fillOpacity="0.9"
            />
            <path
              d="M722 333C716 330 708 334 708 344C708 354 715 362 722 360C729 362 736 354 736 344C736 334 728 330 722 333Z"
              fill="#c93b2b"
            />
            <ellipse
              cx="716"
              cy="342"
              rx="2.6"
              ry="4.2"
              transform="rotate(-18 716 342)"
              fill="#f2ede2"
              fillOpacity="0.35"
            />
          </motion.g>

          {/* Ağacın altında oturan figür / portre katmanı */}
          <motion.g data-scene-layer="figure" style={{ y: figureY }}>
            <ellipse
              cx="766"
              cy="734"
              rx="92"
              ry="14"
              fill="#090a0d"
              fillOpacity="0.7"
            />
            <path
              d="M794 726C806 694 812 652 798 622C788 602 768 594 748 602C734 614 724 646 720 676C698 688 678 706 668 726C692 736 742 738 794 726Z"
              fill="#171a24"
              stroke="#d4a359"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <circle
              cx="762"
              cy="572"
              r="22"
              fill="#171a24"
              stroke="#f2ede2"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <path
              d="M708 674L738 666L744 680L712 688L708 674Z"
              fill="#232836"
              stroke="#d4a359"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <path
              d="M668 538V528H678M834 528H844V538"
              stroke="#d4a359"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </motion.g>
        </svg>
      </div>

      {/* Ön plan metin okunabilirliğini koruyan yumuşak sol perde */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full max-w-2xl"
        style={{
          background:
            "linear-gradient(90deg, rgba(9, 10, 13, 0.92) 0%, rgba(9, 10, 13, 0.72) 55%, rgba(9, 10, 13, 0) 100%)",
        }}
      />

      {children}
    </section>
  );
}
