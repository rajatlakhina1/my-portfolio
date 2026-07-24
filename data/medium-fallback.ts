import type { MediumArticle } from "@/lib/medium";

export const MEDIUM_FALLBACK: readonly MediumArticle[] = [
  {
    slug: "your-prompt-eval-score-is-lying-to-you-f54fb0697348",
    title: "Your Prompt Eval Score Is Lying to You",
    mediumUrl:
      "https://medium.com/@er.rajatlakhina/your-prompt-eval-score-is-lying-to-you-f54fb0697348",
    publishedAt: "2026-07-23T08:47:41.000Z",
    excerpt:
      "A prompt rewrite doubled the suite’s pass rate—and still broke the case users hit when they are angriest. The fix is a per-case regression gate.",
    contentHtml:
      "<p>A prompt rewrite doubled the suite’s pass rate—and still broke the case users hit when they are angriest. Read the complete field note on Medium.</p>",
    tags: ["software engineering", "swift", "llm"],
    readingMinutes: 8,
  },
  {
    slug: "swift-6-4-isnt-a-feature-release-it-s-apple-telling-you-to-migrate-now-af131e93ba26",
    title: "Swift 6.4 Isn’t a Feature Release. It’s Apple Telling You to Migrate Now.",
    mediumUrl:
      "https://medium.com/@er.rajatlakhina/swift-6-4-isnt-a-feature-release-it-s-apple-telling-you-to-migrate-now-af131e93ba26",
    publishedAt: "2026-07-22T10:50:10.000Z",
    excerpt:
      "Warning suppression, safer standard-library types, and simpler availability form one coordinated signal: strict-concurrency adoption just got cheaper.",
    contentHtml:
      "<p>Swift 6.4’s ergonomics refresh is a coordinated signal for teams delaying strict-concurrency adoption. Read the complete field note on Medium.</p>",
    tags: ["concurrency", "swift", "ios development"],
    readingMinutes: 7,
  },
  {
    slug: "your-liquid-glass-opt-out-just-expired-heres-the-audit-i-d-run-this-week-067c2e4d30e7",
    title: "Your Liquid Glass Opt-Out Just Expired. Here’s the Audit I’d Run This Week",
    mediumUrl:
      "https://medium.com/@er.rajatlakhina/your-liquid-glass-opt-out-just-expired-heres-the-audit-i-d-run-this-week-067c2e4d30e7",
    publishedAt: "2026-07-21T08:32:19.000Z",
    excerpt:
      "A practical Liquid Glass migration playbook for dual UIKit and SwiftUI codebases, expressed as runnable audit code.",
    contentHtml:
      "<p>A practical Liquid Glass migration playbook for dual UIKit and SwiftUI codebases. Read the complete field note on Medium.</p>",
    tags: ["swiftui", "swift", "ios development"],
    readingMinutes: 8,
  },
  {
    slug: "the-spec-is-the-new-unit-of-work-spec-driven-development-for-teams-running-ai-agents-015f15f9bf0e",
    title: "The Spec Is the New Unit of Work",
    mediumUrl:
      "https://medium.com/@er.rajatlakhina/the-spec-is-the-new-unit-of-work-spec-driven-development-for-teams-running-ai-agents-015f15f9bf0e",
    publishedAt: "2026-07-20T08:31:36.000Z",
    excerpt:
      "Chat prompts evaporate. Specs accumulate. This is the exact structure I write before an agent touches the code.",
    contentHtml:
      "<p>Chat prompts evaporate. Specs accumulate. This field note defines a durable, executable way to work with coding agents.</p>",
    tags: ["ai", "software engineering", "swift"],
    readingMinutes: 9,
  },
  {
    slug: "your-next-ios-system-design-interview-wont-ask-about-image-caches-it-ll-ask-about-semantic-ones-cc477c3fdfc5",
    title: "Your Next iOS System Design Interview Will Ask About Semantic Caches",
    mediumUrl:
      "https://medium.com/@er.rajatlakhina/your-next-ios-system-design-interview-wont-ask-about-image-caches-it-ll-ask-about-semantic-ones-cc477c3fdfc5",
    publishedAt: "2026-07-18T09:54:20.000Z",
    excerpt:
      "Vector search, embeddings, and semantic caching are now general-loop interview material. Here are the sharp edges from a working on-device cache.",
    contentHtml:
      "<p>Vector search, embeddings, and semantic caching are now general-loop interview material. Read the complete field note on Medium.</p>",
    tags: ["system design", "swift", "ai"],
    readingMinutes: 10,
  },
  {
    slug: "ai-made-code-cheap-code-review-just-became-the-most-expensive-thing-you-own-2f72cb8d8abd",
    title: "AI Made Code Cheap. Code Review Just Became the Most Expensive Thing You Own.",
    mediumUrl:
      "https://medium.com/@er.rajatlakhina/ai-made-code-cheap-code-review-just-became-the-most-expensive-thing-you-own-2f72cb8d8abd",
    publishedAt: "2026-07-16T08:55:10.000Z",
    excerpt:
      "Reading faster will not fix exploding code churn. Review capacity has to be budgeted and routed like every other scarce engineering resource.",
    contentHtml:
      "<p>Review capacity has become a scarce engineering resource. This field note describes how to budget and route it deliberately.</p>",
    tags: ["ai", "code review", "leadership"],
    readingMinutes: 8,
  },
] as const;
