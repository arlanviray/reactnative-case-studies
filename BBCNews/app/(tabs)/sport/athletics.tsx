import NewsList from "@/components/NewsList";

export default function Athletics() {
  return (
    <NewsList feedUrl="https://feeds.bbci.co.uk/sport/athletics/rss.xml" />
  );
}
