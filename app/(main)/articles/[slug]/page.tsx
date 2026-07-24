import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import { getMediumArticle, getMediumArticles } from "@/lib/medium";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const articles = await getMediumArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getMediumArticle(slug);

  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getMediumArticle(slug);

  if (!article) notFound();

  return (
    <article className="relative min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[900px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Writing
        </Link>

        <header className="mt-12 border-b border-white/[0.08] pb-10">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            <BookOpen className="h-4 w-4" />
            Published on Medium
          </p>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
            {article.title}
          </h1>
          <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">
            {article.excerpt}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/70">
            <time dateTime={article.publishedAt}>
              {new Intl.DateTimeFormat("en", {
                month: "long",
                day: "numeric",
                year: "numeric",
              }).format(new Date(article.publishedAt))}
            </time>
            <span className="h-1 w-1 bg-primary" />
            <span className="flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5 text-primary" />
              {article.readingMinutes} min read
            </span>
          </div>
        </header>

        <div
          className="medium-content mt-12"
          dangerouslySetInnerHTML={{ __html: article.contentHtml }}
        />

        <footer className="story-panel mt-16 p-7 sm:p-9">
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary">
            Continue reading
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-foreground">
            Continue the conversation on Medium.
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Clap, comment, and follow for the next article.
          </p>
          <a
            href={article.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="story-button story-button-primary mt-6"
          >
            Open original article
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </footer>
      </div>
    </article>
  );
}
