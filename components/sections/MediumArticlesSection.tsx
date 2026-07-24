import Link from "next/link";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import type { MediumArticle } from "@/lib/medium";
import Reveal from "@/components/story/Reveal";

interface MediumArticlesSectionProps {
  articles: readonly MediumArticle[];
}

const formatPublishedDate = (date: string) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));

export default function MediumArticlesSection({
  articles,
}: MediumArticlesSectionProps) {
  return (
    <section
      id="writing"
      aria-labelledby="writing-title"
      className="relative overflow-hidden bg-[#07152f] px-4 py-28 text-white sm:px-6 sm:py-36 lg:px-8"
    >
      <div
        className="absolute -right-40 top-16 h-[36rem] w-[36rem] rounded-full bg-cyan-400/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1360px]">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-cyan-300">
                Writing · Engineering notes
              </p>
              <h2
                id="writing-title"
                className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.92] tracking-[-0.06em] sm:text-7xl"
              >
                What I&apos;m thinking about{" "}
                <span className="text-cyan-300">lately.</span>
              </h2>
            </div>
            <div>
              <p className="max-w-xl text-pretty text-base leading-8 text-blue-50/75">
                Practical notes on Swift, mobile architecture, AI systems, and
                the leadership decisions underneath the code. Every article is
                readable here.
              </p>
              <Link
                href="/blog"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-cyan-300"
              >
                Browse all writing
                <BookOpen className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
          {articles.slice(0, 5).map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.05}>
              <article className="group grid gap-5 py-8 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:py-10">
                <span className="font-serif text-2xl italic text-cyan-300/55">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-blue-50/70">
                    <span>{formatPublishedDate(article.publishedAt)}</span>
                    <span className="flex items-center gap-1.5">
                      <Clock3 className="h-3 w-3" />
                      {article.readingMinutes} min read
                    </span>
                  </div>
                  <h3 className="mt-3 max-w-4xl text-balance text-2xl font-semibold leading-tight tracking-[-0.035em] transition-colors group-hover:text-cyan-300 sm:text-3xl">
                    {article.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-blue-50/72">
                    {article.excerpt}
                  </p>
                </div>
                <Link
                  href={`/articles/${article.slug}`}
                  aria-label={`Read ${article.title}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-cyan-100/15 text-cyan-200 transition-all group-hover:border-cyan-200/45 group-hover:bg-cyan-300 group-hover:text-[#07152f]"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
