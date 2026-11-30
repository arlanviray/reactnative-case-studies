import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Tabs } from "expo-router";
import NewsCard from "./NewsCard";
import type { Feed } from "@/types/feed";

// BBC feeds are XML; rss2json returns them as JSON and works around CORS on web
const RSS2JSON = "https://api.rss2json.com/v1/api.json";

type Props = {
  feedUrl: string;
};

export default function NewsList({ feedUrl }: Props) {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadFeed = useCallback(async () => {
    const params = new URLSearchParams({ rss_url: feedUrl });
    const apiKey = process.env.EXPO_PUBLIC_RSS2JSON_API_KEY;
    if (apiKey) params.set("api_key", apiKey);

    try {
      const response = await fetch(`${RSS2JSON}?${params}`);
      const data: Feed = await response.json();
      if (data.status !== "ok") throw new Error(data.message);
      setFeed(data);
      setFailed(false);
    } catch (error) {
      console.warn(error);
      setFailed(true);
    }
  }, [feedUrl]);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFeed();
    setRefreshing(false);
  };

  if (!feed) {
    return (
      <View style={styles.loadContainer}>
        {failed ? (
          <>
            <Text>The news couldn't be loaded.</Text>
            <Pressable onPress={loadFeed} style={styles.retryButton}>
              <Text style={styles.retryText}>Try again</Text>
            </Pressable>
          </>
        ) : (
          <>
            <ActivityIndicator />
            <Text style={styles.loadText}>Loading news...</Text>
          </>
        )}
      </View>
    );
  }

  return (
    <>
      <Tabs.Screen options={{ headerTitle: feed.feed.description }} />
      <FlatList
        data={feed.items}
        keyExtractor={(item) => item.guid || item.link}
        renderItem={({ item }) => <NewsCard item={item} />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={styles.flatList}
      />
    </>
  );
}

const styles = StyleSheet.create({
  flatList: {
    backgroundColor: "white",
  },
  loadContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadText: {
    marginTop: 10,
  },
  retryButton: {
    backgroundColor: "#B80200",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 10,
  },
  retryText: {
    color: "white",
  },
});
