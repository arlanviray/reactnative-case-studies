import type { Feed } from "@/types/feed";

// BBC feeds are XML; rss2json returns them as JSON and works around CORS on web
const RSS2JSON = "https://api.rss2json.com/v1/api.json";

/** rss2json URL for a feed; the API key is optional */
export const feedRequestUrl = (feedUrl: string, apiKey?: string) => {
  const params = new URLSearchParams({ rss_url: feedUrl });
  if (apiKey) params.set("api_key", apiKey);
  return `${RSS2JSON}?${params}`;
};

/** Loads a feed through rss2json, throwing if it reports an error */
export const fetchFeed = async (
  feedUrl: string,
  apiKey = process.env.EXPO_PUBLIC_RSS2JSON_API_KEY
): Promise<Feed> => {
  const response = await fetch(feedRequestUrl(feedUrl, apiKey));
  const data: Feed = await response.json();
  if (data.status !== "ok") {
    throw new Error(data.message ?? "The feed couldn't be loaded");
  }
  return data;
};
