import { feedRequestUrl, fetchFeed } from "@/helpers/feed";

const feedUrl = "https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml";

const mockFetch = (body: unknown) => {
  global.fetch = jest.fn().mockResolvedValue({ json: async () => body });
};

describe("feedRequestUrl", () => {
  it("encodes the feed URL", () => {
    const url = new URL(feedRequestUrl(feedUrl));
    expect(url.origin + url.pathname).toBe(
      "https://api.rss2json.com/v1/api.json"
    );
    expect(url.searchParams.get("rss_url")).toBe(feedUrl);
    expect(url.search).toContain(encodeURIComponent("https://"));
  });

  it("leaves the API key out when there isn't one", () => {
    expect(feedRequestUrl(feedUrl)).not.toContain("api_key");
    expect(feedRequestUrl(feedUrl, "")).not.toContain("api_key");
  });

  it("adds the API key when there is one", () => {
    const url = new URL(feedRequestUrl(feedUrl, "abc123"));
    expect(url.searchParams.get("api_key")).toBe("abc123");
  });
});

describe("fetchFeed", () => {
  it("returns the feed when rss2json reports ok", async () => {
    const feed = {
      status: "ok",
      feed: { description: "BBC News - US & Canada" },
      items: [],
    };
    mockFetch(feed);
    await expect(fetchFeed(feedUrl, "")).resolves.toEqual(feed);
  });

  it("throws rss2json's message when it reports an error", async () => {
    mockFetch({ status: "error", message: "Feed not found" });
    await expect(fetchFeed(feedUrl, "")).rejects.toThrow("Feed not found");
  });

  it("throws when the request fails", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("Network error"));
    await expect(fetchFeed(feedUrl, "")).rejects.toThrow("Network error");
  });
});
