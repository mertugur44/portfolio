import { Suspense } from "react";
import { PROJECTS, PROJECTS_HEADER } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SceneLabel } from "@/components/ui/SceneLabel";
import { PrismBackdrop } from "@/components/ui/PrismBackdrop";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import {
  LiveGitHubRepos,
  LiveGitHubReposSkeleton,
} from "@/components/sections/LiveGitHubRepos";

export function ProjectsSection() {
  return (
    <section
      id="projeler"
      className="relative overflow-x-clip border-t border-parchment/10 bg-surface/40 py-24 md:py-32"
    >
      {/* Scroll ile hafif kayan/dönen prizma ışığı ve yörünge dokusu */}
      <PrismBackdrop />

      <Container className="relative z-10">
        {/* Sahne 3 başlığı */}
        <Reveal>
          <header className="max-w-2xl space-y-5 pb-16 md:pb-24">
            <SceneLabel text={PROJECTS_HEADER.sceneLabel} accent="gold" />
            <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-parchment sm:text-5xl">
              {PROJECTS_HEADER.heading}
            </h2>
            <p className="text-base leading-relaxed text-parchment-muted sm:text-lg">
              {PROJECTS_HEADER.description}
            </p>
          </header>
        </Reveal>

        {/* Her proje için solda sticky özet, sağda teknik detaylar */}
        <div className="divide-y divide-parchment/10 border-y border-parchment/10">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              id={`proje-${project.id}`}
              className="grid scroll-mt-24 gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20"
            >
              {/* Sol sticky sütun */}
              <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase">
                  <span className="font-serif text-sm font-medium text-gold">
                    {project.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-parchment/20"
                  />
                  <span className="text-parchment-subtle">{project.year}</span>
                  <span
                    aria-hidden="true"
                    className="text-parchment-subtle/60"
                  >
                    ·
                  </span>
                  <span className="text-parchment-subtle">
                    {project.category}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif text-3xl font-medium leading-tight text-parchment sm:text-[2.1rem]">
                    {project.title}
                  </h3>
                  <p className="text-base leading-relaxed text-parchment-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-parchment/20 px-4 py-2 text-xs font-medium text-parchment transition-colors hover:border-gold hover:text-gold"
                  >
                    <span>GitHub</span>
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

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-parchment px-4 py-2 text-xs font-medium text-void transition-colors hover:bg-gold"
                    >
                      <span>Canlı Görünüm</span>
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
                  ) : null}
                </div>
              </div>

              {/* Sağ teknik detay sütunu (stagger animasyonlu) */}
              <div className="lg:col-span-7">
                <StaggerGroup className="space-y-8 border border-parchment/10 bg-surface/85 p-6 sm:p-8">
                  <StaggerItem className="space-y-2">
                    <h4 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                      Çözülen Problem
                    </h4>
                    <p className="text-sm leading-relaxed text-parchment/90 sm:text-base">
                      {project.problem}
                    </p>
                  </StaggerItem>

                  <StaggerItem className="space-y-3 border-t border-parchment/10 pt-6">
                    <h4 className="text-[11px] font-medium uppercase tracking-[0.2em] text-parchment-subtle">
                      Öne Çıkan Teknik Detaylar
                    </h4>
                    <ul className="space-y-3">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-relaxed text-parchment-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-apple"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </StaggerItem>

                  <StaggerItem className="border-t border-parchment/10 pt-6">
                    <dl className="grid grid-cols-3 gap-4">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="space-y-1">
                          <dt className="text-[10px] uppercase tracking-[0.16em] text-parchment-subtle">
                            {metric.label}
                          </dt>
                          <dd className="font-serif text-base text-parchment sm:text-lg">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </StaggerItem>

                  <StaggerItem className="space-y-2.5 border-t border-parchment/10 pt-6">
                    <h4 className="text-[11px] font-medium uppercase tracking-[0.2em] text-parchment-subtle">
                      Kullanılan Teknolojiler
                    </h4>
                    <ul className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-gold/25 bg-void/70 px-3 py-1 text-xs font-medium text-parchment/90"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </StaggerItem>
                </StaggerGroup>
              </div>
            </article>
          ))}
        </div>

        <Suspense fallback={<LiveGitHubReposSkeleton />}>
          <LiveGitHubRepos />
        </Suspense>
      </Container>
    </section>
  );
}
