import NewsList from "@/components/NewsList";

export default function Index() {
  return <NewsList feedUrl="https://feeds.bbci.co.uk/sport/rss.xml" />;
}
