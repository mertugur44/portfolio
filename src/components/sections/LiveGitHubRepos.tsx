import { PROJECTS, SITE_INFO } from "@/lib/data";
import {
  GITHUB_USERNAME,
  getProjectsPayload,
  type ProjectSummary,
} from "@/lib/github";
import {
  SpectrumProjectsCanvas,
  type SpectrumProjectItem,
} from "@/components/sections/SpectrumProjectsCanvas";

const ARCHIVE_SLOT: SpectrumProjectItem = {
  id: "all-github-repos",
  title: "Tüm Projelerim",
  description:
    "Diğer projelerim ve güncel çalışmalarım GitHub profilimde.",
  githubUrl: SITE_INFO.githubProfileUrl,
  stack: [`github.com/${GITHUB_USERNAME}`, "Açık Kaynak"],
  isArchiveLink: true,
};

function getCuratedFallbackSlots(): SpectrumProjectItem[] {
  const curated: SpectrumProjectItem[] = PROJECTS.slice(0, 5).map(
    (project) => ({
      id: project.id,
      title: project.title,
      description: project.summary,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl ?? null,
      stack: project.technologies,
    }),
  );

  return [...curated, ARCHIVE_SLOT];
}

function buildLiveSpectrumSlots(
  liveRepos: ProjectSummary[],
): SpectrumProjectItem[] {
  const repoByName = new Map<string, ProjectSummary>();
  for (const repo of liveRepos) {
    repoByName.set(repo.name.toLowerCase(), repo);
  }

  // Metinler data.ts'ten, yıldız sayısı canlı GitHub verisinden gelir.
  const resolved: SpectrumProjectItem[] = PROJECTS.slice(0, 5).map(
    (project) => ({
      id: project.id,
      title: project.title,
      description: project.summary,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl ?? null,
      stack: project.technologies,
      stars: project.repoName
        ? repoByName.get(project.repoName.toLowerCase())?.stars
        : undefined,
    }),
  );

  return [...resolved, ARCHIVE_SLOT];
}

export async function LiveGitHubRepos() {
  const { projects, source } = await getProjectsPayload();
  const slots =
    source === "github"
      ? buildLiveSpectrumSlots(projects)
      : getCuratedFallbackSlots();

  return <SpectrumProjectsCanvas slots={slots} />;
}

export function LiveGitHubReposSkeleton() {
  return <SpectrumProjectsCanvas slots={getCuratedFallbackSlots()} />;
}
