import Link from "next/link";
import { SKILL_MAPPINGS, SKILLS_HEADER } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SceneLabel } from "@/components/ui/SceneLabel";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function SkillsSection() {
  return (
    <section
      id="yetenekler"
      className="border-t border-parchment/10 bg-void py-24 md:py-32"
    >
      <Container>
        <Reveal>
          <header className="max-w-2xl space-y-5 pb-14 md:pb-16">
            <SceneLabel text={SKILLS_HEADER.sceneLabel} accent="gold" />
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-parchment sm:text-4xl lg:text-5xl">
              {SKILLS_HEADER.heading}
            </h2>
            <p className="text-base leading-relaxed text-parchment-muted">
              {SKILLS_HEADER.description}
            </p>
          </header>
        </Reveal>

        {/* Sütun başlıkları (masaüstü) */}
        <div
          aria-hidden="true"
          className="hidden grid-cols-12 gap-6 border-b border-parchment/15 pb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-parchment-subtle md:grid"
        >
          <span className="col-span-3">Ne Kullanıyorum</span>
          <span className="col-span-5">Neden / Nasıl Kullanıyorum</span>
          <span className="col-span-4">Nerede Kullandım</span>
        </div>

        <StaggerGroup
          as="ul"
          className="divide-y divide-parchment/10 border-b border-parchment/10"
        >
          {SKILL_MAPPINGS.map((skill) => (
            <StaggerItem
              as="li"
              key={skill.id}
              className="grid gap-4 py-6 transition-colors hover:bg-surface/45 md:grid-cols-12 md:items-start md:gap-6 md:px-2"
            >
              <div className="space-y-1 md:col-span-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                  {skill.category}
                </span>
                <h3 className="font-serif text-xl font-medium text-parchment">
                  {skill.technology}
                </h3>
                <p className="text-xs text-parchment-subtle">{skill.role}</p>
              </div>

              <p className="text-sm leading-relaxed text-parchment-muted md:col-span-5 md:pt-4">
                {skill.usage}
              </p>

              <div className="flex flex-wrap gap-2 md:col-span-4 md:pt-4">
                {skill.projects.map((projectRef) => (
                  <Link
                    key={projectRef.projectId}
                    href={`#proje-${projectRef.projectId}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-parchment/15 bg-surface px-3 py-1 text-xs text-parchment/90 transition-colors hover:border-apple hover:text-parchment"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-apple"
                    />
                    <span>{projectRef.projectTitle}</span>
                  </Link>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
