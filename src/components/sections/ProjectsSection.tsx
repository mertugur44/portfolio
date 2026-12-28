import { Suspense } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import {
  LiveGitHubRepos,
  LiveGitHubReposSkeleton,
} from "@/components/sections/LiveGitHubRepos";

export function ProjectsSection() {
  return (
    <section
      id="projeler"
      className="relative scroll-mt-16 overflow-x-clip bg-void py-20 md:py-28"
    >
      {/* Atölye sahnesinin altından devam eden hafif atmosferik doku */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="relative h-full w-full opacity-18">
          <Image
            src="/images/newton-scene-3.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #090a0d 0%, rgba(9, 10, 13, 0.72) 25%, rgba(9, 10, 13, 0.88) 75%, #090a0d 100%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        <Suspense fallback={<LiveGitHubReposSkeleton />}>
          <LiveGitHubRepos />
        </Suspense>
      </Container>
    </section>
  );
}
