import { describe, expect, it, vi } from "vitest";
import { MEDIUM_FALLBACK } from "@/data/medium-fallback";
import {
  articleSlugFromLink,
  getMediumArticle,
  getMediumArticles,
  parseMediumFeed,
} from "@/lib/medium";

const longText = Array.from(
  { length: 70 },
  (_, index) => `word-${index}`,
).join(" ");

const feed = `<?xml version="1.0"?>
<rss>
  <channel>
    <item>
      <title>Older signal</title>
      <link>https://medium.com/@er.rajatlakhina/older-signal-bbb?source=rss</link>
      <pubDate>Wed, 22 Jul 2026 10:50:10 GMT</pubDate>
      <category>swift</category>
      <content:encoded><![CDATA[
        <p>Short readable signal.</p>
        <script>alert("no")</script>
        <a href="https://example.com">source</a>
      ]]></content:encoded>
    </item>
    <item>
      <title> Newer signal </title>
      <link>https://medium.com/@er.rajatlakhina/newer-signal-aaa?source=rss</link>
      <pubDate>Thu, 23 Jul 2026 08:47:41 GMT</pubDate>
      <category>software-engineering</category>
      <category>ios-development</category>
      <content:encoded><![CDATA[<p>${longText}</p>]]></content:encoded>
    </item>
    <item>
      <content:encoded><![CDATA[]]></content:encoded>
    </item>
  </channel>
</rss>`;

describe("articleSlugFromLink", () => {
  it("extracts slugs from absolute and malformed links", () => {
    expect(
      articleSlugFromLink(
        "https://medium.com/@er.rajatlakhina/a-great-story-123?source=rss",
      ),
    ).toBe("a-great-story-123");
    expect(articleSlugFromLink("not a url/path-story?source=rss")).toBe(
      "path-story",
    );
    expect(articleSlugFromLink("https://medium.com")).toBe("");
  });
});

describe("parseMediumFeed", () => {
  it("sanitizes, sorts, summarizes, and normalizes Medium RSS items", () => {
    const articles = parseMediumFeed(feed);

    expect(articles).toHaveLength(2);
    expect(articles[0]).toMatchObject({
      slug: "newer-signal-aaa",
      title: "Newer signal",
      tags: ["software engineering", "ios development"],
    });
    expect(articles[0].excerpt.endsWith("…")).toBe(true);
    expect(articles[1].excerpt).toContain("Short readable signal");
    expect(articles[1].contentHtml).not.toContain("<script");
    expect(articles[1].contentHtml).toContain('rel="noopener noreferrer"');
    expect(articles[1].readingMinutes).toBe(1);
  });

  it("returns an empty collection when the feed has no items", () => {
    expect(parseMediumFeed("<rss><channel /></rss>")).toEqual([]);
  });

  it("filters linked feed items that have no readable body", () => {
    expect(
      parseMediumFeed(
        "<rss><channel><item><link>https://medium.com/@author/no-body</link></item></channel></rss>",
      ),
    ).toEqual([]);
  });

  it("uses safe defaults for incomplete items before filtering them", () => {
    const incomplete = `<rss><channel><item>
      <link>relative-story</link>
      <content:encoded><![CDATA[<p>Readable</p>]]></content:encoded>
    </item></channel></rss>`;

    expect(parseMediumFeed(incomplete)[0]).toMatchObject({
      title: "Untitled field note",
      publishedAt: "1970-01-01T00:00:00.000Z",
      tags: [],
    });
  });

  it("normalizes malformed publication dates without dropping readable content", () => {
    const malformed = `<rss><channel><item>
      <title>Time anomaly</title>
      <link>https://medium.com/@author/time-anomaly</link>
      <pubDate>not-a-date</pubDate>
      <content:encoded><![CDATA[<p>Still readable.</p>]]></content:encoded>
    </item></channel></rss>`;

    expect(parseMediumFeed(malformed)[0].publishedAt).toBe(
      "1970-01-01T00:00:00.000Z",
    );
  });
});

describe("Medium fetch helpers", () => {
  it("returns parsed live articles and finds a specific article", async () => {
    const fetcher = vi.fn(async () => new Response(feed, { status: 200 })) as unknown as typeof fetch;

    const articles = await getMediumArticles(fetcher);
    const article = await getMediumArticle("newer-signal-aaa", fetcher);

    expect(articles[0].slug).toBe("newer-signal-aaa");
    expect(article?.title).toBe("Newer signal");
    expect(fetcher).toHaveBeenCalledWith(
      expect.stringContaining("medium.com/feed"),
      expect.objectContaining({
        headers: expect.objectContaining({ Accept: expect.any(String) }),
      }),
    );
  });

  it("returns undefined for a missing article", async () => {
    const fetcher = vi.fn(async () => new Response(feed, { status: 200 })) as unknown as typeof fetch;
    await expect(getMediumArticle("missing", fetcher)).resolves.toBeUndefined();
  });

  it("uses fallback content for HTTP failures, empty feeds, and exceptions", async () => {
    const rejected = vi.fn(async () => new Response("", { status: 500 })) as unknown as typeof fetch;
    const empty = vi.fn(async () =>
      new Response("<rss><channel /></rss>", { status: 200 }),
    ) as unknown as typeof fetch;
    const broken = vi.fn(async () => {
      throw new Error("offline");
    }) as unknown as typeof fetch;

    await expect(getMediumArticles(rejected)).resolves.toEqual(MEDIUM_FALLBACK);
    await expect(getMediumArticles(empty)).resolves.toEqual(MEDIUM_FALLBACK);
    await expect(getMediumArticles(broken)).resolves.toEqual(MEDIUM_FALLBACK);
  });
});
