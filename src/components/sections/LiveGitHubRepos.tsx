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
  title: "Tüm GitHub Kayıtları",
  description:
    "Tüm açık kaynak depolarım, denemelerim ve güncel kod katkılarım GitHub profilimde.",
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

  const usedIds = new Set<string>();
  const resolved: SpectrumProjectItem[] = [];

  // Önce doğrulanan projeleri gerçek GitHub verisiyle zenginleştir
  for (const curated of PROJECTS) {
    const match = repoByName.get(curated.title.toLowerCase());
    if (match) {
      usedIds.add(match.id);
      const hasLiveDescription =
        match.description.trim().length > 0 &&
        match.description !== "Açıklama henüz eklenmemiş.";

      const stack =
        match.topics.length > 0
          ? match.topics.slice(0, 3)
          : match.language
            ? [
                match.language,
                ...curated.technologies.filter(
                  (tech) => tech.toLowerCase() !== match.language?.toLowerCase(),
                ),
              ].slice(0, 3)
            : curated.technologies;

      resolved.push({
        id: match.id,
        title: match.name,
        description: hasLiveDescription ? match.description : curated.summary,
        githubUrl: match.githubUrl,
        liveUrl: match.liveUrl,
        stack,
        stars: match.stars,
      });
    } else {
      resolved.push({
        id: curated.id,
        title: curated.title,
        description: curated.summary,
        githubUrl: curated.githubUrl,
        liveUrl: curated.liveUrl ?? null,
        stack: curated.technologies,
      });
    }
  }

  // 6. yuva için varsa ek bir canlı depo ekle, yoksa "Tüm GitHub Kayıtları" kartını kullan
  for (const repo of liveRepos) {
    if (resolved.length >= 6) {
      break;
    }
    if (usedIds.has(repo.id)) {
      continue;
    }

    resolved.push({
      id: repo.id,
      title: repo.name,
      description: repo.description,
      githubUrl: repo.githubUrl,
      liveUrl: repo.liveUrl,
      stack:
        repo.topics.length > 0
          ? repo.topics.slice(0, 3)
          : repo.language
            ? [repo.language, "GitHub"]
            : ["GitHub"],
      stars: repo.stars,
    });
  }

  if (resolved.length < 6) {
    resolved.push(ARCHIVE_SLOT);
  }

  return resolved.slice(0, 6);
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
