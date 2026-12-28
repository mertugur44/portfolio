import { PROJECTS, type Project } from "@/lib/data";

export const GITHUB_USERNAME = "mertugur44";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`;

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  topics?: string[];
  updated_at: string;
}

export interface ProjectSummary {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
  liveUrl: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
  topics: string[];
}

export type ProjectsSource = "github" | "fallback";

export interface ProjectsApiResponse {
  projects: ProjectSummary[];
  source: ProjectsSource;
}

function isGitHubRepo(value: unknown): value is GitHubRepo {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "number" &&
    typeof candidate.name === "string" &&
    typeof candidate.full_name === "string" &&
    (typeof candidate.description === "string" || candidate.description === null) &&
    typeof candidate.html_url === "string" &&
    (typeof candidate.homepage === "string" || candidate.homepage === null) &&
    (typeof candidate.language === "string" || candidate.language === null) &&
    typeof candidate.stargazers_count === "number" &&
    typeof candidate.fork === "boolean" &&
    typeof candidate.updated_at === "string"
  );
}

function mapRepoToSummary(repo: GitHubRepo): ProjectSummary {
  const trimmedHomepage = repo.homepage?.trim() ?? "";

  return {
    id: String(repo.id),
    name: repo.name,
    description: repo.description?.trim() || "Açıklama henüz eklenmemiş.",
    githubUrl: repo.html_url,
    liveUrl: trimmedHomepage.length > 0 ? trimmedHomepage : null,
    language: repo.language,
    stars: repo.stargazers_count,
    updatedAt: repo.updated_at,
    topics: Array.isArray(repo.topics)
      ? repo.topics.filter((topic): topic is string => typeof topic === "string")
      : [],
  };
}

function mapFallbackProjects(projects: Project[]): ProjectSummary[] {
  return projects.map((project) => ({
    id: project.id,
    name: project.title,
    description: project.summary,
    githubUrl:
      project.githubUrl ??
      project.liveUrl ??
      `https://github.com/${GITHUB_USERNAME}`,
    liveUrl: project.liveUrl ?? null,
    language: project.technologies[0] ?? null,
    stars: 0,
    updatedAt: `${project.year}-01-01T00:00:00Z`,
    topics: project.technologies,
  }));
}

export async function fetchGitHubRepos(): Promise<ProjectSummary[]> {
  const response = await fetch(GITHUB_REPOS_URL, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "mertugur-portfolio",
    },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`GitHub API isteği başarısız oldu (${response.status}).`);
  }

  const rawData: unknown = await response.json();
  if (!Array.isArray(rawData)) {
    throw new Error("GitHub API beklenmeyen bir yanıt döndürdü.");
  }

  return rawData
    .filter(isGitHubRepo)
    .filter((repo) => !repo.fork)
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return Date.parse(b.updated_at) - Date.parse(a.updated_at);
    })
    .map(mapRepoToSummary);
}

export async function getProjectsPayload(): Promise<ProjectsApiResponse> {
  try {
    const projects = await fetchGitHubRepos();
    if (projects.length === 0) {
      return {
        projects: mapFallbackProjects(PROJECTS),
        source: "fallback",
      };
    }

    return {
      projects,
      source: "github",
    };
  } catch {
    return {
      projects: mapFallbackProjects(PROJECTS),
      source: "fallback",
    };
  }
}
