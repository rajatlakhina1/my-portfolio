import { afterEach, describe, expect, it, vi } from "vitest";
import { GITHUB_FALLBACK } from "@/data/github-fallback";
import {
  getLatestGithubProjects,
  normalizeGithubProjects,
  titleFromRepository,
} from "@/lib/github-projects";

const repository = {
  name: "semantic-router-kit",
  html_url: "https://github.com/rajatslakhina/semantic-router-kit",
  description: "Routes semantic intents.",
  language: "Swift",
  created_at: "2026-07-22T13:28:36.000Z",
  pushed_at: "2026-07-22T13:29:00.000Z",
  stargazers_count: 4,
  topics: ["swift", "llm"],
  fork: false,
  archived: false,
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("titleFromRepository", () => {
  it("turns repository slugs into readable titles", () => {
    expect(titleFromRepository("semantic__router-kit")).toBe(
      "Semantic Router Kit",
    );
  });
});

describe("normalizeGithubProjects", () => {
  it("filters, sorts, limits, and normalizes current-year source repositories", () => {
    const projects = normalizeGithubProjects(
      [
        { ...repository, name: "forked", fork: true },
        { ...repository, name: "archived", archived: true },
        { ...repository, name: "old", created_at: "2025-12-01T00:00:00.000Z" },
        {
          ...repository,
          name: "newest_project",
          description: null,
          language: null,
          topics: undefined,
          created_at: "2026-07-23T13:28:36.000Z",
        },
        repository,
        ...Array.from({ length: 14 }, (_, index) => ({
          ...repository,
          name: `project-${index}`,
          created_at: `2026-06-${String(index + 1).padStart(2, "0")}T00:00:00.000Z`,
        })),
      ],
      2026,
    );

    expect(projects).toHaveLength(12);
    expect(projects[0]).toMatchObject({
      name: "newest_project",
      title: "Newest Project",
      language: "Source",
      tags: [],
    });
    expect(projects[0].description).toContain("open-source experiment");
    expect(projects.some((project) => project.name === "forked")).toBe(false);
  });
});

describe("getLatestGithubProjects", () => {
  it("returns normalized live projects and sends authentication when configured", async () => {
    vi.stubEnv("GITHUB_TOKEN", "test-token");
    const fetcher = vi.fn(async () =>
      new Response(JSON.stringify([repository]), { status: 200 }),
    ) as unknown as typeof fetch;

    const result = await getLatestGithubProjects(fetcher, 2026);

    expect(result[0].name).toBe(repository.name);
    expect(fetcher).toHaveBeenCalledWith(
      expect.stringContaining("rajatslakhina"),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: "Bearer test-token",
        }),
      }),
    );
  });

  it("works without a token", async () => {
    vi.stubEnv("GITHUB_TOKEN", "");
    const fetcher = vi.fn(async (
      _input: RequestInfo | URL,
      _init?: RequestInit,
    ) => {
      void _input;
      void _init;
      return new Response(JSON.stringify([repository]), { status: 200 });
    });

    await getLatestGithubProjects(fetcher as unknown as typeof fetch, 2026);

    const options = fetcher.mock.calls[0][1];
    expect(options).toBeDefined();
    expect(new Headers(options?.headers).has("Authorization")).toBe(false);
  });

  it("uses fallback content for HTTP failures, empty years, and exceptions", async () => {
    const rejected = vi.fn(async () => new Response("", { status: 503 })) as unknown as typeof fetch;
    const empty = vi.fn(async () =>
      new Response(JSON.stringify([{ ...repository, created_at: "2025-01-01" }]), {
        status: 200,
      }),
    ) as unknown as typeof fetch;
    const broken = vi.fn(async () => {
      throw new Error("offline");
    }) as unknown as typeof fetch;

    await expect(getLatestGithubProjects(rejected, 2026)).resolves.toEqual(
      GITHUB_FALLBACK,
    );
    await expect(getLatestGithubProjects(empty, 2026)).resolves.toEqual(
      GITHUB_FALLBACK,
    );
    await expect(getLatestGithubProjects(broken, 2026)).resolves.toEqual(
      GITHUB_FALLBACK,
    );
  });
});
