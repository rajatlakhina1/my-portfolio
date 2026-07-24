import { GITHUB_FALLBACK } from "@/data/github-fallback";

const GITHUB_USER = "rajatslakhina";
const PROJECT_LIMIT = 12;

export interface GithubProject {
  name: string;
  title: string;
  url: string;
  description: string;
  language: string;
  createdAt: string;
  updatedAt: string;
  stars: number;
  tags: string[];
}

interface GithubRepository {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  created_at: string;
  pushed_at: string;
  stargazers_count: number;
  topics?: string[];
  fork: boolean;
  archived: boolean;
}

export function titleFromRepository(name: string): string {
  return name
    .split(/[-_]/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function normalizeGithubProjects(
  repositories: readonly GithubRepository[],
  year: number,
): GithubProject[] {
  return repositories
    .filter(
      (repository) =>
        !repository.fork &&
        !repository.archived &&
        repository.created_at.startsWith(String(year)),
    )
    .sort(
      (left, right) =>
        Date.parse(right.created_at) - Date.parse(left.created_at),
    )
    .slice(0, PROJECT_LIMIT)
    .map((repository) => ({
      name: repository.name,
      title: titleFromRepository(repository.name),
      url: repository.html_url,
      description:
        repository.description ??
        "An open-source experiment from Rajat’s 2026 Swift and AI systems lab.",
      language: repository.language ?? "Source",
      createdAt: repository.created_at,
      updatedAt: repository.pushed_at,
      stars: repository.stargazers_count,
      tags: repository.topics ?? [],
    }));
}

export async function getLatestGithubProjects(
  fetcher: typeof fetch = fetch,
  year = new Date().getFullYear(),
): Promise<GithubProject[]> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetcher(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=created&direction=desc&per_page=100`,
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3_500),
      },
    );

    if (!response.ok) {
      return [...GITHUB_FALLBACK];
    }

    const repositories = (await response.json()) as GithubRepository[];
    const projects = normalizeGithubProjects(repositories, year);
    return projects.length > 0 ? projects : [...GITHUB_FALLBACK];
  } catch {
    return [...GITHUB_FALLBACK];
  }
}
