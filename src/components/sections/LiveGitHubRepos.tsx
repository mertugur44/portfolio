import { GITHUB_USERNAME, getProjectsPayload } from "@/lib/github";
import { StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

const updatedDateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function formatUpdatedDate(isoDate: string): string {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) {
    return "—";
  }
  return updatedDateFormatter.format(new Date(parsed));
}

export async function LiveGitHubRepos() {
  const { projects, source } = await getProjectsPayload();
  const isLive = source === "github";

  return (
    <div className="space-y-10">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-parchment sm:text-4xl lg:text-5xl">
            Projeler
          </h2>
          <p className="inline-flex items-center gap-2 text-xs text-parchment-muted">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isLive ? "bg-apple" : "bg-gold"
              }`}
            />
            <span>
              {isLive
                ? "GitHub'dan canlı repolar"
                : "GitHub şu an erişilemiyor — yedek liste"}
            </span>
          </p>
        </div>

        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-parchment/20 bg-void/60 px-4 py-2 text-xs font-medium text-parchment-muted backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
        >
          <span>github.com/{GITHUB_USERNAME}</span>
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

      <StaggerGroup
        as="ul"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((repo) => (
          <StaggerItem
            as="li"
            key={repo.id}
            className="group flex h-full flex-col justify-between rounded-sm border border-parchment/12 bg-void/65 p-5 backdrop-blur-md transition-colors hover:border-gold/40 hover:bg-surface/80"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <a
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-lg font-medium leading-snug text-parchment transition-colors group-hover:text-gold"
                >
                  {repo.name}
                </a>
                {repo.liveUrl ? (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-full border border-parchment/20 px-2.5 py-0.5 text-[10px] font-medium text-parchment-muted transition-colors hover:border-gold hover:text-gold"
                  >
                    Canlı
                  </a>
                ) : null}
              </div>

              <p className="line-clamp-2 text-sm leading-relaxed text-parchment-muted">
                {repo.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-parchment/10 pt-3.5 text-xs text-parchment-subtle">
              <div className="flex items-center gap-3">
                {repo.language ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-surface/80 px-2.5 py-0.5 text-[11px] text-parchment/90">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold"
                    />
                    {repo.language}
                  </span>
                ) : null}

                <span className="inline-flex items-center gap-1">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5 text-gold/80"
                    fill="currentColor"
                  >
                    <path d="M8 1.6 9.85 5.35l4.14.6-3 2.92.71 4.13L8 11.05 4.3 13l.71-4.13-3-2.92 4.14-.6L8 1.6Z" />
                  </svg>
                  {repo.stars}
                </span>
              </div>

              <time dateTime={repo.updatedAt}>
                {formatUpdatedDate(repo.updatedAt)}
              </time>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}

export function LiveGitHubReposSkeleton() {
  return (
    <div className="space-y-10" aria-busy="true">
      <div className="space-y-2">
        <div className="h-10 w-40 rounded-sm bg-surface-elevated" />
        <div className="h-4 w-48 rounded-full bg-surface-elevated" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-40 rounded-sm border border-parchment/10 bg-surface/60 p-5"
          />
        ))}
      </div>
    </div>
  );
}
