import Link from "next/link";
import { HERO_CONTENT } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SceneLabel } from "@/components/ui/SceneLabel";
import { HeroScrollScene } from "@/components/ui/HeroScrollScene";
import { FadeInItem } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <HeroScrollScene>
      <Container className="relative z-10 flex flex-1 flex-col justify-center py-20 lg:py-24">
        <div className="max-w-xl space-y-8">
          <FadeInItem delay={0.05} y={14}>
            <SceneLabel text={HERO_CONTENT.sceneLabel} accent="gold" />
          </FadeInItem>

          <div className="space-y-5">
            <FadeInItem delay={0.14} y={22}>
              <h1 className="font-serif text-5xl font-medium leading-[1.06] tracking-tight text-parchment sm:text-6xl lg:text-7xl">
                {HERO_CONTENT.title}
              </h1>
            </FadeInItem>
            <FadeInItem delay={0.26} y={18}>
              <p className="max-w-lg text-base leading-relaxed text-parchment-muted sm:text-lg">
                {HERO_CONTENT.subtitle}
              </p>
            </FadeInItem>
          </div>

          <FadeInItem delay={0.38} y={16}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-full bg-apple px-6 py-3 text-sm font-medium text-parchment transition-colors hover:bg-apple-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-apple"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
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
                href={HERO_CONTENT.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-parchment/25 bg-void/40 px-6 py-3 text-sm font-medium text-parchment transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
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
          </FadeInItem>
        </div>
      </Container>

      {/* Sahne 2 yerçekimi çizgisine bağlanan alt ipucu */}
      <Container className="relative z-10 pb-8">
        <FadeInItem delay={0.5} y={10}>
          <a
            href="#hakkimda"
            className="inline-flex items-center gap-3 text-xs tracking-[0.16em] text-parchment-subtle uppercase transition-colors hover:text-parchment-muted"
          >
            <span
              aria-hidden="true"
              className="h-px w-10 bg-parchment/25"
            />
            <span>{HERO_CONTENT.scrollHint}</span>
          </a>
        </FadeInItem>
      </Container>
    </HeroScrollScene>
  );
}
