import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Clock3 } from "lucide-react";
import Reveal from "@/components/story/Reveal";
import { getMediumArticles } from "@/lib/medium";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Read Rajat Lakhina’s latest Medium articles about Swift, iOS architecture, AI engineering, code review, and technical leadership.",
};

export default async function BlogPage() {
  const articles = await getMediumArticles();

  return (
    <div className="relative min-h-screen bg-[#07152f] px-4 pb-24 pt-32 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <Link
            href="/#writing"
            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to portfolio
          </Link>
          <p className="mt-12 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-primary">
            <BookOpen className="h-4 w-4" />
            Writing · Published on Medium
          </p>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold leading-[0.95] tracking-[-0.065em] sm:text-7xl lg:text-8xl">
            Notes on the{" "}
            <span className="story-gradient-text font-serif italic">
              work.
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
            Swift, mobile systems, AI engineering, and the leadership decisions
            that decide whether ambitious software survives contact with
            reality.
          </p>
        </Reveal>

        <div className="mt-16 divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={Math.min(index * 0.035, 0.2)}>
              <article className="group grid gap-6 py-8 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:py-10">
                <span className="font-mono text-[10px] text-primary/65">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[8px] uppercase tracking-[0.19em] text-muted-foreground/60">
                    <time dateTime={article.publishedAt}>
                      {new Intl.DateTimeFormat("en", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }).format(new Date(article.publishedAt))}
                    </time>
                    <span className="flex items-center gap-1.5">
                      <Clock3 className="h-3 w-3 text-primary" />
                      {article.readingMinutes} min read
                    </span>
                  </div>
                  <h2 className="max-w-3xl text-balance text-2xl font-semibold leading-tight tracking-[-0.035em] text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                    {article.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                    {article.excerpt}
                  </p>
                </div>
                <Link
                  href={`/articles/${article.slug}`}
                  aria-label={`Read ${article.title}`}
                  className="grid h-11 w-11 place-items-center border border-white/10 text-muted-foreground transition-all group-hover:border-primary/50 group-hover:text-primary"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
