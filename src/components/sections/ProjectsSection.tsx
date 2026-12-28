import { Suspense } from "react";
import {
  LiveGitHubRepos,
  LiveGitHubReposSkeleton,
} from "@/components/sections/LiveGitHubRepos";

export function ProjectsSection() {
  return (
    <Suspense fallback={<LiveGitHubReposSkeleton />}>
      <LiveGitHubRepos />
    </Suspense>
  );
}
