"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function PrismBackdrop() {
  const backdropRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: backdropRef,
    offset: ["start end", "end start"],
  });

  const prismY = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  const prismRotate = useTransform(scrollYProgress, [0, 1], [-3, 4]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [-6, 10]);

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{ y: prismY, rotate: prismRotate, transformOrigin: "50% 22%" }}
        className="h-full w-full"
      >
        <svg
          viewBox="0 0 1440 1200"
          preserveAspectRatio="xMidYMin slice"
          className="h-full w-full opacity-60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Gelen beyaz/parşömen ışık demeti */}
          <line
            x1="0"
            y1="260"
            x2="650"
            y2="205"
            stroke="#f2ede2"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          {/* Prizma üçgeni */}
          <polygon
            points="720,90 615,275 825,275"
            stroke="#d4a359"
            strokeOpacity="0.24"
            strokeWidth="1.2"
            fill="#d4a359"
            fillOpacity="0.025"
          />
          {/* Prizmadan kırılan optik/tayf ışınları */}
          <line
            x1="774"
            y1="190"
            x2="1440"
            y2="132"
            stroke="#c93b2b"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <line
            x1="780"
            y1="202"
            x2="1440"
            y2="232"
            stroke="#d4a359"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <line
            x1="788"
            y1="214"
            x2="1440"
            y2="348"
            stroke="#f2ede2"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <line
            x1="794"
            y1="226"
            x2="1440"
            y2="465"
            stroke="#6e9bb8"
            strokeOpacity="0.11"
            strokeWidth="1"
          />
          {/* İnce eksen artıları */}
          <path
            d="M720 40V320M540 275H900"
            stroke="#f2ede2"
            strokeOpacity="0.06"
            strokeWidth="1"
          />

          {/* Yörünge yayları (ayrı hafif dönüş) */}
          <motion.g
            style={{
              rotate: orbitRotate,
              transformBox: "fill-box",
              transformOrigin: "center",
            }}
          >
            <ellipse
              cx="1180"
              cy="720"
              rx="460"
              ry="220"
              transform="rotate(-18 1180 720)"
              stroke="#d4a359"
              strokeOpacity="0.09"
              strokeDasharray="4 10"
            />
            <ellipse
              cx="240"
              cy="960"
              rx="380"
              ry="170"
              transform="rotate(14 240 960)"
              stroke="#f2ede2"
              strokeOpacity="0.07"
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
