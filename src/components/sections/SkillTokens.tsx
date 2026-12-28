export interface SkillTokenTheme {
  shortLabel: string;
  accentHex: string;
  glowRgba: string;
  coreBg: string;
}

const DEFAULT_THEME: SkillTokenTheme = {
  shortLabel: "Tech",
  accentHex: "#d4a359",
  glowRgba: "rgba(212, 163, 89, 0.28)",
  coreBg: "#f5efe2",
};

export const SKILL_TOKEN_THEMES: Readonly<Record<string, SkillTokenTheme>> = {
  python: {
    shortLabel: "Python",
    accentHex: "#3776AB",
    glowRgba: "rgba(55, 118, 171, 0.34)",
    coreBg: "#eef5fb",
  },
  java: {
    shortLabel: "Java",
    accentHex: "#EA2D2E",
    glowRgba: "rgba(234, 45, 46, 0.32)",
    coreBg: "#fdf2f1",
  },
  sql: {
    shortLabel: "SQL",
    accentHex: "#00758F",
    glowRgba: "rgba(0, 117, 143, 0.32)",
    coreBg: "#ebf7fa",
  },
  plsql: {
    shortLabel: "PL/SQL",
    accentHex: "#D91C1C",
    glowRgba: "rgba(217, 28, 28, 0.32)",
    coreBg: "#fdf0f0",
  },
  javascript: {
    shortLabel: "JavaScript",
    accentHex: "#D9B800",
    glowRgba: "rgba(247, 223, 30, 0.35)",
    coreBg: "#fefce8",
  },
  typescript: {
    shortLabel: "TypeScript",
    accentHex: "#3178C6",
    glowRgba: "rgba(49, 120, 198, 0.34)",
    coreBg: "#edf4fc",
  },
  php: {
    shortLabel: "PHP",
    accentHex: "#777BB4",
    glowRgba: "rgba(119, 123, 180, 0.34)",
    coreBg: "#f2f2fa",
  },
  csharp: {
    shortLabel: "C#",
    accentHex: "#68217A",
    glowRgba: "rgba(104, 33, 122, 0.34)",
    coreBg: "#f7effa",
  },
  cpp: {
    shortLabel: "C++",
    accentHex: "#00599C",
    glowRgba: "rgba(0, 89, 156, 0.34)",
    coreBg: "#edf5fc",
  },
  nextjs: {
    shortLabel: "Next.js",
    accentHex: "#171717",
    glowRgba: "rgba(245, 239, 228, 0.28)",
    coreBg: "#f7f4ee",
  },
  tailwind: {
    shortLabel: "Tailwind",
    accentHex: "#06B6D4",
    glowRgba: "rgba(6, 182, 212, 0.32)",
    coreBg: "#ebfafc",
  },
  motion: {
    shortLabel: "Motion",
    accentHex: "#D9B800",
    glowRgba: "rgba(245, 217, 10, 0.32)",
    coreBg: "#fefce8",
  },
  playwright: {
    shortLabel: "Playwright",
    accentHex: "#2EAD33",
    glowRgba: "rgba(46, 173, 51, 0.32)",
    coreBg: "#eefaf0",
  },
  spring: {
    shortLabel: "Spring Boot",
    accentHex: "#5B9A36",
    glowRgba: "rgba(91, 154, 54, 0.32)",
    coreBg: "#f0f8ea",
  },
  ai: {
    shortLabel: "LLM / RAG",
    accentHex: "#7C3AED",
    glowRgba: "rgba(124, 58, 237, 0.32)",
    coreBg: "#f5f0fe",
  },
  react: {
    shortLabel: "React",
    accentHex: "#0E8FB3",
    glowRgba: "rgba(14, 143, 179, 0.32)",
    coreBg: "#eaf8fc",
  },
  docker: {
    shortLabel: "Docker",
    accentHex: "#1D63ED",
    glowRgba: "rgba(29, 99, 237, 0.32)",
    coreBg: "#ecf2fe",
  },
  cicd: {
    shortLabel: "CI/CD",
    accentHex: "#FF9900",
    glowRgba: "rgba(255, 153, 0, 0.34)",
    coreBg: "#fff6eb",
  },
};

export function getSkillTokenTheme(id: string): SkillTokenTheme {
  return SKILL_TOKEN_THEMES[id] ?? DEFAULT_THEME;
}

interface SkillBrandLogoProps {
  id: string;
  className?: string;
}

export function SkillBrandLogo({
  id,
  className = "h-[64%] w-[64%]",
}: SkillBrandLogoProps) {
  switch (id) {
    case "python":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M15.8 4.2c-5.4 0-5.1 2.35-5.1 2.35v2.45h5.2v.75H8.6S5 9.35 5 14.95c0 5.6 3.1 5.4 3.1 5.4h1.85v-2.6s-.1-3.1 3.05-3.1h5.25s2.95.05 2.95-2.85V7.05S21.65 4.2 15.8 4.2Zm-2.9 1.7a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9Z"
            fill="#3776AB"
          />
          <path
            d="M16.2 27.8c5.4 0 5.1-2.35 5.1-2.35V23h-5.2v-.75h7.3s3.6.4 3.6-5.2c0-5.6-3.1-5.4-3.1-5.4h-1.85v2.6s.1 3.1-3.05 3.1h-5.25s-2.95-.05-2.95 2.85v4.75S10.35 27.8 16.2 27.8Zm2.9-1.7a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "java":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          {/* Buhar çizgileri */}
          <path
            d="M15.2 14.8c-1.8-1.6-.6-3.5 1.2-5 1.4-1.2 1.8-2.6.6-4.2"
            stroke="#EA2D2E"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M19.2 14.2c-1.1-1.3-.3-2.5.9-3.6 1-.9 1.2-1.8.4-3"
            stroke="#EA2D2E"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Fincan ve kulp */}
          <path
            d="M8.5 16.8h12.2v4.1c0 2.7-2.2 4.6-6.1 4.6s-6.1-1.9-6.1-4.6v-4.1Z"
            fill="#5382A1"
          />
          <path
            d="M20.7 17.8h2.2a2.1 2.1 0 0 1 0 4.2h-2.2"
            stroke="#5382A1"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M7.5 27.2c4.4 1.3 12.6 1.3 17 0"
            stroke="#EA2D2E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "sql":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <ellipse cx="16" cy="8.5" rx="10" ry="3.6" fill="#00758F" />
          <path
            d="M6 8.5v15c0 2 4.48 3.6 10 3.6s10-1.6 10-3.6v-15"
            fill="#00758F"
            fillOpacity="0.16"
            stroke="#00758F"
            strokeWidth="1.8"
          />
          <path
            d="M6 13.8c0 1.9 4.48 3.3 10 3.3s10-1.4 10-3.3"
            stroke="#00758F"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <text
            x="16"
            y="23.2"
            textAnchor="middle"
            fill="#005B70"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SQL
          </text>
        </svg>
      );

    case "plsql":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="4.5" width="26" height="23" rx="5.5" fill="#D91C1C" />
          <text
            x="16"
            y="14.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.6"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            PL
          </text>
          <path
            d="M8.5 17.4h15"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <text
            x="16"
            y="24.2"
            textAnchor="middle"
            fill="#FFE2E2"
            fontSize="6.6"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SQL
          </text>
        </svg>
      );

    case "javascript":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
          <text
            x="17.2"
            y="24.2"
            textAnchor="middle"
            fill="#1A1A1A"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "typescript":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <text
            x="16.8"
            y="24.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.2"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case "php":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <ellipse cx="16" cy="16" rx="14" ry="8.8" fill="#777BB4" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.6"
            ry="7.4"
            stroke="#FFFFFF"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <text
            x="16"
            y="19.1"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.4"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case "csharp":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <polygon
            points="16,2.5 27.8,9.2 27.8,22.8 16,29.5 4.2,22.8 4.2,9.2"
            fill="#68217A"
          />
          <polygon
            points="16,2.5 27.8,9.2 16,16 4.2,9.2"
            fill="#9B4F96"
            fillOpacity="0.45"
          />
          <text
            x="16"
            y="20.4"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12.2"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            C#
          </text>
        </svg>
      );

    case "cpp":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <polygon
            points="16,2.5 27.8,9.2 27.8,22.8 16,29.5 4.2,22.8 4.2,9.2"
            fill="#00599C"
          />
          <polygon
            points="16,2.5 27.8,9.2 16,16 4.2,9.2"
            fill="#659AD2"
            fillOpacity="0.42"
          />
          <text
            x="16"
            y="20.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.4"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            C++
          </text>
        </svg>
      );

    case "nextjs":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="16" cy="16" r="14" fill="#111111" />
          <path
            d="M11.6 22V10.6h1.9l7.7 11.1c-.48.35-1.02.66-1.58.92L13.2 13.4V22h-1.6Z"
            fill="#FFFFFF"
          />
          <rect x="19.4" y="10.6" width="1.7" height="7.6" fill="#FFFFFF" />
        </svg>
      );

    case "tailwind":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 9.6c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.56.89 2.28 1.62C17.66 15.42 19.02 16.8 22 16.8c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.56-.89-2.28-1.62C20.34 10.98 18.98 9.6 16 9.6ZM10 16.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.56.89 2.28 1.62 1.18 1.2 2.54 2.58 5.52 2.58 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.56-.89-2.28-1.62C14.34 18.18 12.98 16.8 10 16.8Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "motion":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#18181B" />
          <path
            d="M8.5 22.5L13.4 9.5h3.5l-4.9 13h-3.5Zm6.6 0L20 9.5h3.5l-4.9 13h-3.5Z"
            fill="#FFF312"
          />
          <circle cx="22.2" cy="20.7" r="2.2" fill="#FFF312" />
        </svg>
      );

    case "playwright":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M4.5 11.2c3.2-1.5 6.8-1.9 10.2-1.1l-.8 9.2c-.3 3.4-2.8 5.8-5.9 5.5-3.1-.3-5.1-3.1-4.8-6.5l1.3-7.1Z"
            fill="#2EAD33"
          />
          <circle cx="8.1" cy="14.9" r="1.15" fill="#FFFFFF" />
          <circle cx="11.5" cy="15.2" r="1.15" fill="#FFFFFF" />
          <path
            d="M7.6 18.7c1.1 1.1 2.9 1.3 4.2.4"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M14.2 8.2c4.4-1.4 9.2-1 13.3 1.2l-1.9 10.8c-.7 4-4.2 6.7-8.1 6-3.9-.7-6.3-4.4-5.6-8.4l2.3-9.6Z"
            fill="#E2574C"
          />
          <circle cx="17.8" cy="14.5" r="1.35" fill="#FFFFFF" />
          <circle cx="22.4" cy="15.4" r="1.35" fill="#FFFFFF" />
          <path
            d="M16.8 19.2c1.5 1.8 4.2 2.2 6.1.9"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "cicd":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M11.4 22.8L16.2 9.4h2.5l4.8 13.4h-2.5l-1-3h-5.1l-1 3h-2.5Zm4.2-5h3.7l-1.85-5.5-1.85 5.5Z"
            fill="#FF9900"
          />
          <path
            d="M7.2 23.6c3.8 2.4 13.8 2.4 17.6 0"
            stroke="#2088FF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M22.8 21.8l2.5 1.7-1.6 2.4"
            stroke="#2088FF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "spring":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          {/* Spring Boot altıgen kalkan ve yaprak vektörü */}
          <path
            d="M16 3.2L27.1 9.6v12.8L16 28.8 4.9 22.4V9.6L16 3.2Z"
            fill="#6DB33F"
          />
          <path
            d="M22.4 10.6c-.7 4.7-3.9 8.7-9.6 9.8-.7.1-1.3-.1-1.5-.6 3.4-.5 6.4-2.5 8.1-5.6-3.9.9-7.9 2.9-9.1 5.9-.5-.9-.7-1.9-.6-3.1.4-4 4.4-6.9 10.4-6.8.9 0 1.7.1 2.3.4Z"
            fill="#FFFFFF"
          />
          <circle cx="11.2" cy="21.9" r="1.25" fill="#FFFFFF" />
        </svg>
      );

    case "ai":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          {/* LLM / RAG yapay zekâ kıvılcım ve sinir ağı düğümleri */}
          <path
            d="M16 4.2c.9 5.3 3.5 7.9 8.8 8.8-5.3.9-7.9 3.5-8.8 8.8-.9-5.3-3.5-7.9-8.8-8.8 5.3-.9 7.9-3.5 8.8-8.8Z"
            fill="#7C3AED"
          />
          <path
            d="M24.2 19.8c.4 2.3 1.5 3.4 3.8 3.8-2.3.4-3.4 1.5-3.8 3.8-.4-2.3-1.5-3.4-3.8-3.8 2.3-.4 3.4-1.5 3.8-3.8Z"
            fill="#A855F7"
          />
          <circle cx="8.2" cy="23.2" r="2" fill="#6D28D9" />
          <path
            d="M9.8 21.8l3.5-3.2"
            stroke="#7C3AED"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "react":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          {/* React atom yörüngeleri ve çekirdek */}
          <circle cx="16" cy="16" r="2.4" fill="#087EA4" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.7"
            stroke="#087EA4"
            strokeWidth="1.75"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.7"
            transform="rotate(60 16 16)"
            stroke="#087EA4"
            strokeWidth="1.75"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.7"
            transform="rotate(120 16 16)"
            stroke="#087EA4"
            strokeWidth="1.75"
          />
        </svg>
      );

    case "docker":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
          {/* Docker konteyner blokları ve balina silüeti */}
          <rect x="7.5" y="12.2" width="3.1" height="2.8" rx="0.5" fill="#1D63ED" />
          <rect x="11.2" y="12.2" width="3.1" height="2.8" rx="0.5" fill="#1D63ED" />
          <rect x="14.9" y="12.2" width="3.1" height="2.8" rx="0.5" fill="#1D63ED" />
          <rect x="18.6" y="12.2" width="3.1" height="2.8" rx="0.5" fill="#1D63ED" />
          <rect x="11.2" y="8.8" width="3.1" height="2.8" rx="0.5" fill="#1D63ED" />
          <rect x="14.9" y="8.8" width="3.1" height="2.8" rx="0.5" fill="#1D63ED" />
          <rect x="14.9" y="5.4" width="3.1" height="2.8" rx="0.5" fill="#1D63ED" />
          <path
            d="M27.6 14.3c-.9-.6-2.2-.7-3.3-.3-.2-1.2-.9-2.2-1.9-2.8l-.5-.3-.3.5c-.6 1-.7 2.3-.2 3.3-.5.3-1.4.6-2.5.6H4.8c-.3 2.4.2 5.3 2.1 7.2 1.8 1.8 4.5 2.7 8 2.7 6.5 0 11.4-3 13.7-8.6 1 .1 2.1-.1 2.7-1.1l.2-.4-.9-.8Z"
            fill="#1D63ED"
          />
          <circle cx="10.4" cy="19.6" r="1" fill="#FFFFFF" />
        </svg>
      );

    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="currentColor">
          <circle cx="16" cy="16" r="10" />
        </svg>
      );
  }
}
