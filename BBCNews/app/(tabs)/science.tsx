import NewsList from "@/components/NewsList";

export default function Science() {
  return (
    <NewsList feedUrl="https://feeds.bbci.co.uk/news/science_and_environment/rss.xml" />
  );
}
