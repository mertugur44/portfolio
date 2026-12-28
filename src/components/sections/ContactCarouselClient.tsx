"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { ContactContent, SocialLink } from "@/lib/data";

interface ContactCarouselClientProps {
  content: ContactContent;
  links: SocialLink[];
}

interface CardBrandBanner {
  ctaLabel: string;
  badgeLabel: string;
  bannerBg: string;
  sheenBg: string;
}

const CARD_BRAND_BANNERS: Readonly<Record<string, CardBrandBanner>> = {
  github: {
    ctaLabel: "Depoları İncele",
    badgeLabel: "Açık Kaynak",
    bannerBg:
      "linear-gradient(135deg, #272c33 0%, #181717 56%, #0d1117 100%)",
    sheenBg:
      "radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.14), transparent 58%)",
  },
  linkedin: {
    ctaLabel: "Bağlantı Kur",
    badgeLabel: "Profesyonel Ağ",
    bannerBg:
      "linear-gradient(135deg, #0d74d9 0%, #0A66C2 55%, #06417c 100%)",
    sheenBg:
      "radial-gradient(circle at 28% 22%, rgba(255, 255, 255, 0.2), transparent 58%)",
  },
  email: {
    ctaLabel: "E-posta Gönder",
    badgeLabel: "Doğrudan İletişim",
    bannerBg:
      "linear-gradient(135deg, #ef4d3f 0%, #d9382b 55%, #992117 100%)",
    sheenBg:
      "radial-gradient(circle at 28% 24%, rgba(255, 232, 224, 0.22), transparent 58%)",
  },
};

const DEFAULT_BANNER: CardBrandBanner = {
  ctaLabel: "Bağlantıyı Aç",
  badgeLabel: "İletişim",
  bannerBg: "linear-gradient(135deg, #2c1e15 0%, #1a110b 100%)",
  sheenBg:
    "radial-gradient(circle at 30% 25%, rgba(212, 163, 89, 0.2), transparent 58%)",
};

const AUTO_ADVANCE_MS = 5000;
const SWIPE_THRESHOLD_PX = 42;

function BrandBannerMark({ id }: { id: string }) {
  if (id === "github") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-24 w-24 text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)] sm:h-28 sm:w-28"
        fill="currentColor"
      >
        <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }

  if (id === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-24 w-24 text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.28)] sm:h-28 sm:w-28"
        fill="currentColor"
      >
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.04-1.62-4.78-4.14-4.78-1.91 0-2.77 1.05-3.25 1.79V8.5H9.69c.04.96 0 11 0 11h3.36v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.48V19.5h3.55v-6.48Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-24 w-24 text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.28)] sm:h-28 sm:w-28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.75" />
      <path d="m3.5 6.8 8.5 6.7 8.5-6.7" />
    </svg>
  );
}

function getCircularOffset(index: number, activeIndex: number, count: number) {
  let diff = (index - activeIndex) % count;
  if (diff > Math.floor(count / 2)) {
    diff -= count;
  } else if (diff < -Math.floor(count / 2)) {
    diff += count;
  }
  return diff;
}

export function ContactCarouselClient({
  content,
  links,
}: ContactCarouselClientProps) {
  const count = links.length;
  // Varsayılan ortalanmış kart: LinkedIn
  const defaultIndex = Math.max(
    0,
    links.findIndex((item) => item.id === "linkedin"),
  );

  const [carouselState, setCarouselState] = useState<{
    active: number;
    previous: number;
  }>({ active: defaultIndex, previous: defaultIndex });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const swipeStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(
    null,
  );
  const pointerInteractingRef = useRef<boolean>(false);

  const activeIndex = carouselState.active;
  const previousIndex = carouselState.previous;
  const isPaused = isHovered || isKeyboardFocused || isDragging;

  const selectIndex = useCallback((nextIndex: number) => {
    setCarouselState((prev) =>
      prev.active === nextIndex
        ? prev
        : { active: nextIndex, previous: prev.active },
    );
  }, []);

  const goNext = useCallback(() => {
    setCarouselState((prev) => ({
      active: (prev.active + 1) % count,
      previous: prev.active,
    }));
  }, [count]);

  const goPrev = useCallback(() => {
    setCarouselState((prev) => ({
      active: (prev.active - 1 + count) % count,
      previous: prev.active,
    }));
  }, [count]);

  // 5 saniyede bir otomatik ilerleme (hover, klavye odağı ve sürüklemede duraklar; etkileşim sonrası sayacı sıfırlar)
  useEffect(() => {
    if (count <= 1 || isPaused) {
      return;
    }

    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [count, isPaused, activeIndex, goNext]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") {
      return;
    }
    pointerInteractingRef.current = true;
    setIsDragging(true);
    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    setIsDragging(false);
    pointerInteractingRef.current = false;

    if (!start || start.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
    pointerInteractingRef.current = false;
    setIsDragging(false);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="iletisim"
      className="relative scroll-mt-16 overflow-x-clip border-t border-[#c8a97e]/15 bg-[#120e0b] py-20 text-[#f5efe4] md:py-28"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 52% at 50% 0%, rgba(212, 163, 89, 0.09), transparent 68%)",
      }}
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 md:space-y-14 lg:px-8">
        {/* Üst başlık */}
        <header className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="font-canvas-title text-[11px] font-medium uppercase tracking-[0.26em] text-[#c8a97e]">
            04 — İLETİŞİM
          </p>
          <h2 className="font-canvas-title text-3xl font-semibold tracking-[0.04em] text-[#f5efe4] sm:text-4xl lg:text-5xl">
            {content.heading}
          </h2>
          <p className="font-canvas-body text-base leading-relaxed text-[#d8ccb8] sm:text-lg">
            {content.description}
          </p>
          <p className="font-canvas-body text-sm italic text-[#a89882]">
            {content.availability}
          </p>
        </header>

        {/* 3 kartlı ortalanmış derinlikli, yumuşak yatay kaymalı karusel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="İletişim kanalları karuseli"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setIsKeyboardFocused(false);
          }}
          onFocusCapture={() => {
            if (!pointerInteractingRef.current) {
              setIsKeyboardFocused(true);
            }
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsKeyboardFocused(false);
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className="relative flex flex-col items-center focus-visible:outline-none"
        >
          {/* Sahne: aktif kart önde ve net, iki yan kart geri çekilmiş ve yumuşatılmış */}
          <div className="relative mx-auto flex h-[456px] w-full max-w-[1040px] touch-pan-y items-center justify-center sm:h-[496px]">
            {links.map((social, index) => {
              const offset = getCircularOffset(index, activeIndex, count);
              const isActive = offset === 0;
              const wasActive = index === previousIndex && !isActive;
              const isExternal = social.href.startsWith("http");
              const banner = CARD_BRAND_BANNERS[social.id] ?? DEFAULT_BANNER;

              const translateX =
                offset === 0 ? "0%" : offset < 0 ? "-64%" : "64%";
              const scale = isActive ? 1 : 0.84;
              const opacity = isActive ? 1 : 0.56;
              // Aktif kart en önde (z-30), merkezden yeni ayrılan kart ortada (z-20), arkadan dolanan kart en arkada (z-10)
              const zIndexClass = isActive
                ? "z-30"
                : wasActive
                  ? "z-20 cursor-pointer"
                  : "z-10 cursor-pointer";

              return (
                <div
                  key={social.id}
                  onClick={() => {
                    if (!isActive) {
                      selectIndex(index);
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}, 0, 0) scale(${scale})`,
                    opacity,
                    transition:
                      "transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease",
                  }}
                  className={`absolute w-[84%] max-w-[390px] transform-gpu will-change-[transform,opacity] sm:w-[410px] sm:max-w-none md:w-[436px] ${zIndexClass}`}
                >
                  <article
                    aria-current={isActive ? "true" : undefined}
                    className={`overflow-hidden rounded-[22px] border bg-gradient-to-b from-[#f8f1e2] via-[#f2e8d5] to-[#ead9b8] text-[#1f140d] transition-shadow duration-500 ${
                      isActive
                        ? "border-[#e0cfa9] shadow-[0_28px_64px_rgba(0,0,0,0.62)]"
                        : "border-[#c8b694]/50 shadow-[0_14px_30px_rgba(0,0,0,0.38)] hover:brightness-105"
                    }`}
                  >
                    {/* Tam genişlikte (full-bleed) özgün marka renkli üst afiş ve büyük ortalı logo */}
                    <div
                      className="relative flex h-52 w-full items-center justify-center overflow-hidden sm:h-60"
                      style={{ background: banner.bannerBg }}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{ background: banner.sheenBg }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/15 to-transparent"
                      />
                      <div className="relative z-10 flex items-center justify-center">
                        <BrandBannerMark id={social.id} />
                      </div>
                    </div>

                    {/* Alt parşömen bilgi alanı: başlık, kullanıcı adı, açıklama ve bağlantı düğmesi */}
                    <div className="space-y-4 p-6 sm:p-7">
                      <div className="space-y-1">
                        <h3 className="font-canvas-body text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1009] sm:text-[1.95rem]">
                          {social.label}
                        </h3>
                        <p className="truncate font-canvas-body text-sm font-medium tracking-[0.02em] text-[#6b4b32]">
                          {social.handle}
                        </p>
                      </div>

                      <p className="line-clamp-2 font-canvas-body text-[15.5px] leading-relaxed text-[#38271b] sm:text-base">
                        {social.description}
                      </p>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <span className="inline-flex items-center rounded-full border border-[#1f140d]/15 bg-[#fbf6ec]/80 px-3 py-1 font-canvas-body text-xs font-semibold tracking-[0.02em] text-[#4c3422]">
                          {banner.badgeLabel}
                        </span>

                        {isActive ? (
                          <a
                            href={social.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            onClick={(event) => event.stopPropagation()}
                            className="group/cta inline-flex items-center gap-2.5 rounded-full bg-[#1f140d] py-1.5 pr-1.5 pl-4 text-xs font-medium text-[#f6eedf] transition-colors duration-200 hover:bg-[#322015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f140d] sm:text-sm"
                          >
                            <span>{banner.ctaLabel}</span>
                            <span
                              aria-hidden="true"
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d4a359] text-[#1f140d] transition-transform duration-200 group-hover/cta:translate-x-0.5"
                            >
                              <svg
                                viewBox="0 0 16 16"
                                className="h-3.5 w-3.5"
                                fill="none"
                              >
                                <path
                                  d="M4.5 11.5 11.5 4.5m0 0H6m5.5 0V10"
                                  stroke="currentColor"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </a>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d4a359]/80 text-[#1f140d]"
                          >
                            <svg
                              viewBox="0 0 16 16"
                              className="h-3.5 w-3.5"
                              fill="none"
                            >
                              <path
                                d="M4.5 11.5 11.5 4.5m0 0H6m5.5 0V10"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Alt sayfalama noktaları */}
          <div
            role="tablist"
            aria-label="İletişim kartı seçici"
            className="mt-5 flex items-center justify-center gap-2.5"
          >
            {links.map((social, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={social.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`${social.label} kartını göster`}
                  onClick={() => selectIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4a359] ${
                    selected
                      ? "w-8 bg-[#d4a359]"
                      : "w-2 bg-[#c8a97e]/35 hover:bg-[#c8a97e]/65"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
