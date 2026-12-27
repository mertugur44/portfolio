import { CONTACT_CONTENT, SOCIAL_LINKS } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SceneLabel } from "@/components/ui/SceneLabel";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function ContactSection() {
  return (
    <section
      id="iletisim"
      className="border-t border-parchment/10 bg-surface py-24 md:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="space-y-6 lg:col-span-6">
            <SceneLabel text={CONTACT_CONTENT.sceneLabel} accent="apple" />

            <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-parchment sm:text-5xl">
              {CONTACT_CONTENT.heading}
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-parchment-muted">
              {CONTACT_CONTENT.description}
            </p>

            <div className="space-y-2 pt-2">
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className="inline-flex items-center gap-3 font-serif text-2xl text-gold underline decoration-gold/30 underline-offset-8 transition-colors hover:text-parchment hover:decoration-parchment/40 sm:text-3xl"
              >
                <span>{CONTACT_CONTENT.email}</span>
              </a>
              <p className="text-xs text-parchment-subtle">
                {CONTACT_CONTENT.availability}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <StaggerGroup
              as="ul"
              className="divide-y divide-parchment/10 border-y border-parchment/10"
            >
              {SOCIAL_LINKS.map((social) => {
                const isExternal = social.href.startsWith("http");

                return (
                  <StaggerItem as="li" key={social.id}>
                    <a
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-gold"
                    >
                      <div className="space-y-1">
                        <div className="flex items-baseline gap-3">
                          <span className="font-serif text-2xl text-parchment transition-colors group-hover:text-gold">
                            {social.label}
                          </span>
                          <span className="text-xs tracking-wide text-parchment-subtle">
                            {social.handle}
                          </span>
                        </div>
                        <p className="text-sm text-parchment-muted">
                          {social.description}
                        </p>
                      </div>

                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        className="h-5 w-5 shrink-0 text-parchment-subtle transition-colors group-hover:text-gold"
                        fill="none"
                      >
                        <path
                          d="M6 14 14 6m0 0H7.5M14 6v6.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
