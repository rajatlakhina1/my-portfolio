import type { GithubProject } from "@/lib/github-projects";

export const GITHUB_FALLBACK: readonly GithubProject[] = [
  {
    name: "output-repair-kit",
    title: "Output Repair Kit",
    url: "https://github.com/rajatslakhina/output-repair-kit",
    description:
      "A bounded, self-healing repair loop for structured LLM output in Swift 6, with 35 tests and complete package coverage.",
    language: "Swift",
    createdAt: "2026-07-23T09:56:56.000Z",
    updatedAt: "2026-07-23T09:57:14.000Z",
    stars: 0,
    tags: ["llm", "structured output", "swift concurrency"],
  },
  {
    name: "deadline-budget-kit",
    title: "Deadline Budget Kit",
    url: "https://github.com/rajatslakhina/deadline-budget-kit",
    description:
      "Deadline propagation and time-budget management for Swift structured concurrency, including budget-aware retries and admission control.",
    language: "Swift",
    createdAt: "2026-07-23T09:05:56.000Z",
    updatedAt: "2026-07-23T09:33:04.000Z",
    stars: 0,
    tags: ["concurrency", "resilience", "ios"],
  },
  {
    name: "intent-surface-kit",
    title: "Intent Surface Kit",
    url: "https://github.com/rajatslakhina/intent-surface-kit",
    description:
      "Semantic-contract architecture for App Intents 2.0 with reference resolution, clarification, and streaming execution.",
    language: "Swift",
    createdAt: "2026-07-23T07:58:59.000Z",
    updatedAt: "2026-07-23T08:20:49.000Z",
    stars: 0,
    tags: ["app intents", "semantic interfaces", "swift"],
  },
  {
    name: "semantic-router-kit",
    title: "Semantic Router Kit",
    url: "https://github.com/rajatslakhina/semantic-router-kit",
    description:
      "Actor-based semantic routing for Swift LLM apps with confidence thresholds, pluggable scorers, and a deterministic offline embedder.",
    language: "Swift",
    createdAt: "2026-07-22T13:28:36.000Z",
    updatedAt: "2026-07-22T13:28:52.000Z",
    stars: 0,
    tags: ["embeddings", "routing", "llm"],
  },
  {
    name: "request-coalescer-kit",
    title: "Request Coalescer Kit",
    url: "https://github.com/rajatslakhina/request-coalescer-kit",
    description:
      "A single-flight request coalescer for high-traffic iOS clients with actor isolation and reference-counted cancellation.",
    language: "Swift",
    createdAt: "2026-07-22T09:04:57.000Z",
    updatedAt: "2026-07-22T09:12:48.000Z",
    stars: 0,
    tags: ["networking", "performance", "swift 6"],
  },
  {
    name: "agent-memory-kit",
    title: "Agent Memory Kit",
    url: "https://github.com/rajatslakhina/agent-memory-kit",
    description:
      "Long-term write and recall memory for Swift LLM agents using semantic, recency, importance, and frequency ranking.",
    language: "Swift",
    createdAt: "2026-07-21T09:40:43.000Z",
    updatedAt: "2026-07-21T09:41:43.000Z",
    stars: 0,
    tags: ["agents", "memory", "on device"],
  },
] as const;
