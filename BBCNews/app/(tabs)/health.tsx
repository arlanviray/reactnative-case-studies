import NewsList from "@/components/NewsList";

export default function Health() {
  return <NewsList feedUrl="https://feeds.bbci.co.uk/news/health/rss.xml" />;
}
