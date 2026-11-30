import { useCallback, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { getItem } from "@/helpers/storage";
import { AsyncStorageKey, GameLevels, type BestMoves } from "@/data/dataMemory";

export default function MemoryLevels() {
  const [bestRecordedMoves, setBestRecordedMoves] = useState<BestMoves | null>(
    null
  );

  // reload on focus, so a new record shows after returning from a game
  useFocusEffect(
    useCallback(() => {
      getItem<BestMoves>(AsyncStorageKey).then(setBestRecordedMoves);
    }, [])
  );

  return (
    <View style={styles.container}>
      {GameLevels.map(({ level }, index) => (
        <Pressable
          key={level}
          onPress={() =>
            router.push({
              pathname: "/memory/game",
              params: { level: level.toLowerCase() },
            })
          }
          style={styles.buttonContainer}
        >
          <Text style={[styles.center, styles.bigText]}>{level}</Text>

          {(bestRecordedMoves?.[index]?.moves ?? 0) > 0 && (
            <Text style={[styles.center, styles.smallText]}>
              BEST RECORDED MOVES: {bestRecordedMoves?.[index].moves}
            </Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonContainer: {
    width: 260,
    backgroundColor: "#E4EFFF",
    borderRadius: 10,
    borderWidth: 2,
    marginVertical: 10,
    paddingVertical: 20,
  },
  bigText: {
    fontSize: 30,
    fontWeight: "700",
  },
  smallText: {
    fontSize: 12,
    marginTop: 4,
  },
  center: {
    textAlign: "center",
  },
});
