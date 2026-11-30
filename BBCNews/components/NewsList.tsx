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
import { fetchFeed } from "@/helpers/feed";
import type { Feed } from "@/types/feed";

type Props = {
  feedUrl: string;
};

export default function NewsList({ feedUrl }: Props) {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadFeed = useCallback(async () => {
    try {
      setFeed(await fetchFeed(feedUrl));
      setFailed(false);
    } catch (error) {
      console.warn(error);
      setFailed(true);
    }
  }, [feedUrl]);

  useEffect(() => {
    let cancelled = false;
    fetchFeed(feedUrl).then(
      (data) => {
        if (cancelled) return;
        setFeed(data);
        setFailed(false);
      },
      (error) => {
        console.warn(error);
        if (!cancelled) setFailed(true);
      }
    );
    // ignore a slow response if the screen changes feed or unmounts
    return () => {
      cancelled = true;
    };
  }, [feedUrl]);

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
            <Text>The news couldn’t be loaded.</Text>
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
