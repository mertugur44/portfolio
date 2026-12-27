import { ABOUT_CONTENT } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SceneLabel } from "@/components/ui/SceneLabel";
import { GravityLine } from "@/components/ui/GravityLine";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="hakkimda"
      className="relative bg-void pb-24 md:pb-32"
    >
      {/* Düşen elma hattı / "Fikir düştü" dikey geçiş çizgisi */}
      <GravityLine dropLabel={ABOUT_CONTENT.dropLabel} />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sol: Isaac Newton portresi için müze tarzı çerçeve (public/images/newton.png için hazır) */}
          <Reveal className="lg:col-span-5" y={28}>
            <figure>
            <div className="relative mx-auto max-w-sm border border-gold/25 bg-surface p-3 lg:mx-0">
              {/* Köşe kayıt işaretleri */}
              <span
                aria-hidden="true"
                className="absolute -left-px -top-px h-3 w-3 border-l border-t border-gold/70"
              />
              <span
                aria-hidden="true"
                className="absolute -right-px -top-px h-3 w-3 border-r border-t border-gold/70"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-gold/70"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-gold/70"
              />

              {/*
                Görsel hazır olduğunda aşağıdaki placeholder div'i şu satırla değiştirin:
                import Image from "next/image";
                <Image
                  src="/images/newton.png"
                  alt="Isaac Newton portresi"
                  fill
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover object-top"
                />
              */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-parchment/10 bg-[#0d0f15]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 400"
                  className="h-full w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <radialGradient id="portraitBacklight" cx="50%" cy="38%" r="55%">
                      <stop offset="0%" stopColor="#d4a359" stopOpacity="0.16" />
                      <stop offset="65%" stopColor="#141722" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#0d0f15" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="320" height="400" fill="url(#portraitBacklight)" />
                  {/* Archival gravür halkaları */}
                  <circle
                    cx="160"
                    cy="158"
                    r="112"
                    stroke="#d4a359"
                    strokeOpacity="0.14"
                    strokeDasharray="3 6"
                  />
                  <circle
                    cx="160"
                    cy="158"
                    r="84"
                    stroke="#f2ede2"
                    strokeOpacity="0.08"
                  />
                  {/* Klasik peruk ve omuz büstü silüeti */}
                  <path
                    d="M52 400C64 318 98 272 160 272C222 272 256 318 268 400H52Z"
                    fill="#171b26"
                    stroke="#d4a359"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <path
                    d="M112 222C104 206 100 182 104 154C108 112 128 84 160 84C192 84 212 112 216 154C220 182 216 206 208 222C216 236 222 258 214 274C198 282 178 270 160 266C142 270 122 282 106 274C98 258 104 236 112 222Z"
                    fill="#1d2230"
                    stroke="#f2ede2"
                    strokeOpacity="0.15"
                    strokeWidth="1"
                  />
                  {/* Yüz ovali vurgusu */}
                  <ellipse
                    cx="160"
                    cy="166"
                    rx="36"
                    ry="46"
                    fill="#12151e"
                    stroke="#d4a359"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                  {/* İnce kırmızı elma referansı */}
                  <circle cx="160" cy="316" r="5" fill="#c93b2b" />
                  <line
                    x1="160"
                    y1="26"
                    x2="160"
                    y2="306"
                    stroke="#d4a359"
                    strokeOpacity="0.18"
                    strokeDasharray="2 6"
                  />
                </svg>

                <div className="absolute inset-x-4 bottom-4 border border-parchment/15 bg-void/85 px-3 py-2 text-center backdrop-blur-sm">
                  <p className="font-mono text-[10px] tracking-wider text-parchment-muted">
                    {ABOUT_CONTENT.portraitPathHint}
                  </p>
                </div>
              </div>
            </div>

            <figcaption className="mx-auto mt-4 flex max-w-sm items-baseline justify-between gap-4 border-t border-parchment/10 pt-3 lg:mx-0">
              <span className="font-serif text-sm text-parchment">
                {ABOUT_CONTENT.portraitCaption}
              </span>
              <span className="text-xs text-parchment-subtle">
                {ABOUT_CONTENT.portraitSubcaption}
              </span>
            </figcaption>
            </figure>
          </Reveal>

          {/* Sağ: Biyografi ve temel bilgiler */}
          <Reveal className="space-y-8 lg:col-span-7" delay={0.12} y={24}>
            <SceneLabel text={ABOUT_CONTENT.sceneLabel} accent="apple" />

            <div className="space-y-5">
              <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-parchment sm:text-4xl lg:text-[2.75rem]">
                {ABOUT_CONTENT.heading}
              </h2>
              <p className="border-l-2 border-gold/50 pl-5 font-serif text-lg italic leading-relaxed text-parchment/90">
                {ABOUT_CONTENT.lead}
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-parchment-muted">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-parchment/10 pt-7 sm:grid-cols-4">
              {ABOUT_CONTENT.facts.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-parchment-subtle">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-parchment">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
