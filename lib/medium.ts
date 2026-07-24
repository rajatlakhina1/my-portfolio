import { XMLParser } from "fast-xml-parser";
import sanitizeHtml from "sanitize-html";
import { MEDIUM_FALLBACK } from "@/data/medium-fallback";

const MEDIUM_FEED_URL = "https://medium.com/feed/@er.rajatlakhina";

export interface MediumArticle {
  slug: string;
  title: string;
  mediumUrl: string;
  publishedAt: string;
  excerpt: string;
  contentHtml: string;
  tags: string[];
  readingMinutes: number;
}

interface MediumFeedItem {
  title?: string;
  link?: string;
  pubDate?: string;
  category?: string | string[];
  "content:encoded"?: string;
}

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    "p",
    "h2",
    "h3",
    "h4",
    "ul",
    "ol",
    "li",
    "blockquote",
    "strong",
    "em",
    "code",
    "pre",
    "figure",
    "figcaption",
    "img",
    "a",
    "br",
    "hr",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading"],
  },
  allowedSchemes: ["http", "https"],
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", {
      target: "_blank",
      rel: "noopener noreferrer",
    }),
    img: sanitizeHtml.simpleTransform("img", { loading: "lazy" }),
  },
};

function asArray<T>(value: T | T[] | undefined): T[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

function textFromHtml(html: string): string {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
}

function normalizePublishedAt(value?: string): string {
  const date = new Date(value ?? 0);
  return Number.isNaN(date.getTime())
    ? new Date(0).toISOString()
    : date.toISOString();
}

export function articleSlugFromLink(link: string): string {
  try {
    const path = new URL(link).pathname;
    return path.split("/").filter(Boolean).at(-1) ?? "";
  } catch {
    return link.split("?")[0].split("/").filter(Boolean).at(-1) ?? "";
  }
}

export function parseMediumFeed(xml: string): MediumArticle[] {
  const parser = new XMLParser({
    ignoreAttributes: false,
    processEntities: false,
    trimValues: true,
  });
  const parsed = parser.parse(xml) as {
    rss?: { channel?: { item?: MediumFeedItem | MediumFeedItem[] } };
  };

  return asArray(parsed.rss?.channel?.item)
    .map((item) => {
      const mediumUrl = item.link?.split("?")[0] ?? "";
      const contentHtml = sanitizeHtml(
        item["content:encoded"] ?? "",
        sanitizerOptions,
      );
      const plainText = textFromHtml(contentHtml);

      return {
        slug: articleSlugFromLink(mediumUrl),
        title: item.title?.trim() ?? "Untitled field note",
        mediumUrl,
        publishedAt: normalizePublishedAt(item.pubDate),
        excerpt:
          plainText.length > 190
            ? `${plainText.slice(0, 187).trimEnd()}…`
            : plainText,
        contentHtml,
        tags: asArray(item.category)
          .filter(Boolean)
          .map((tag) => tag.replace(/-/g, " ")),
        readingMinutes: Math.max(
          1,
          Math.ceil(plainText.split(/\s+/).filter(Boolean).length / 220),
        ),
      } satisfies MediumArticle;
    })
    .filter(
      (article) =>
        article.slug.length > 0 &&
        article.mediumUrl.length > 0 &&
        article.contentHtml.length > 0,
    )
    .sort(
      (left, right) =>
        Date.parse(right.publishedAt) - Date.parse(left.publishedAt),
    );
}

export async function getMediumArticles(
  fetcher: typeof fetch = fetch,
): Promise<MediumArticle[]> {
  try {
    const response = await fetcher(MEDIUM_FEED_URL, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/rss+xml, application/xml;q=0.9" },
      signal: AbortSignal.timeout(3_500),
    });

    if (!response.ok) {
      return [...MEDIUM_FALLBACK];
    }

    const articles = parseMediumFeed(await response.text());
    return articles.length > 0 ? articles : [...MEDIUM_FALLBACK];
  } catch {
    return [...MEDIUM_FALLBACK];
  }
}

export async function getMediumArticle(
  slug: string,
  fetcher: typeof fetch = fetch,
): Promise<MediumArticle | undefined> {
  const articles = await getMediumArticles(fetcher);
  return articles.find((article) => article.slug === slug);
}
