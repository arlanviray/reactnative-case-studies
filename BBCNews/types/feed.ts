/** An article in a feed, as returned by the rss2json API */
export type FeedItem = {
  guid: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  thumbnail: string;
};

/** rss2json response: status is "ok", or "error" with a message */
export type Feed = {
  status: "ok" | "error";
  message?: string;
  feed: { description: string };
  items: FeedItem[];
};
