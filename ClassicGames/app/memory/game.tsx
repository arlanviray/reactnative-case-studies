import { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import { setItem, getItem } from "@/helpers/storage";
import { shuffle } from "@/helpers/random";
import DATA, {
  AsyncStorageKey,
  GameLevels,
  type BestMoves,
  type MemoryCard,
} from "@/data/dataMemory";
import Card from "@/components/memory/Card";

export default function MemoryGame() {
  const { level = "" } = useLocalSearchParams<{ level?: string }>();
  // tiles is the number of pairs on the board
  const tiles = (
    GameLevels.find((item) => item.level.toLowerCase() === level) ??
    GameLevels[0]
  ).tiles;

  const [cardsArray, setCardsArray] = useState<MemoryCard[]>([]);
  const [firstCard, setFirstCard] = useState<MemoryCard | null>(null);
  const [secondCard, setSecondCard] = useState<MemoryCard | null>(null);
  const [stopFlip, setStopFlip] = useState(false);
  const [moveWon, setMoveWon] = useState(0);
  const [moves, setMoves] = useState(0);
  const [newRecord, setNewRecord] = useState(false);
  const dealTimer = useRef<ReturnType<typeof setTimeout>>();

  // only let the board scroll when it's taller than the screen
  const { height } = useWindowDimensions();
  const [contentHeight, setContentHeight] = useState(0);
  const scrollEnabled = contentHeight > height;

  const newGame = useCallback(() => {
    // clear the board first, so every card is dealt face down
    setCardsArray([]);
    clearTimeout(dealTimer.current);
    dealTimer.current = setTimeout(() => {
      const picked = shuffle(DATA).slice(0, tiles);
      const cards = shuffle([...picked, ...picked]).map((item, index) => ({
        ...item,
        id: index + 1,
        matched: false,
      }));
      setCardsArray(cards);
      setFirstCard(null);
      setSecondCard(null);
      setStopFlip(false);
      setMoveWon(0);
      setMoves(0);
      setNewRecord(false);
    }, 1000);
  }, [tiles]);

  useEffect(() => {
    newGame();
    return () => clearTimeout(dealTimer.current);
  }, [newGame]);

  const onSelectedCards = (card: MemoryCard) => {
    // ignore cards that are already face up
    if (card.matched || card.id === firstCard?.id) return;

    if (firstCard) {
      setSecondCard(card);
    } else {
      setFirstCard(card);
    }
  };

  const removeSelection = useCallback(() => {
    setFirstCard(null);
    setSecondCard(null);
    setStopFlip(false);
    setMoves((prev) => prev + 1);
  }, []);

  // with two cards face up, keep them if they match, otherwise turn them back
  useEffect(() => {
    if (!firstCard || !secondCard) return;
    setStopFlip(true);

    if (firstCard.name === secondCard.name) {
      setCardsArray((cards) =>
        cards.map((card) =>
          card.name === firstCard.name ? { ...card, matched: true } : card
        )
      );
      setMoveWon((prev) => prev + 1);
      removeSelection();
    } else {
      const timer = setTimeout(removeSelection, 1000);
      return () => clearTimeout(timer);
    }
  }, [firstCard, secondCard, removeSelection]);

  // when the board is cleared, save the moves if they beat the level's best
  useEffect(() => {
    if (moveWon === 0 || moveWon !== tiles) return;

    const saveBestMoves = async () => {
      const records =
        (await getItem<BestMoves>(AsyncStorageKey)) ??
        GameLevels.map((item) => ({ level: item.level, moves: 0 }));
      const current = records.find(
        (record) => record.level.toLowerCase() === level
      );
      if (!current || (current.moves > 0 && moves >= current.moves)) return;

      await setItem(
        AsyncStorageKey,
        records.map((record) =>
          record === current ? { ...record, moves } : record
        )
      );
      // the first finish of a level sets the record without the fanfare
      if (current.moves > 0) setNewRecord(true);
    };

    saveBestMoves();
  }, [moveWon, tiles, level, moves]);

  return (
    <>
      {cardsArray.length ? (
        <>
          {moveWon === tiles ? (
            <View style={styles.container}>
              <Text style={[styles.center, styles.fontLarge]}>
                You Won in{" "}
                <Text style={[styles.moves, styles.wonColor]}>{moves}</Text>{" "}
                moves
              </Text>

              {newRecord && (
                <>
                  <View style={styles.newrecord}>
                    <Entypo
                      name="emoji-happy"
                      size={40}
                      style={[styles.newrecordIcon, styles.wonColor]}
                    />
                    <Text style={[styles.center, styles.wonColor]}>
                      You have set a new record!!!
                    </Text>
                  </View>
                </>
              )}

              <Pressable onPress={newGame} style={styles.button}>
                <Text style={styles.buttonText}>Play again?</Text>
              </Pressable>

              <Pressable
                onPress={() => router.navigate("/memory")}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Try different level</Text>
              </Pressable>
            </View>
          ) : (
            <ScrollView
              style={{ flex: 1 }}
              scrollEnabled={scrollEnabled}
              onContentSizeChange={(_, h) => setContentHeight(h)}
            >
              <View style={styles.marginVertical}>
                <Text style={styles.center}>
                  Number of moves: <Text style={styles.moves}>{moves}</Text>
                </Text>
              </View>
              <View style={styles.cardsContainer}>
                <View style={styles.cards}>
                  {cardsArray.map((item) => (
                    <Card
                      key={item.id}
                      item={item}
                      selectedCards={onSelectedCards}
                      toggled={
                        item.id === firstCard?.id ||
                        item.id === secondCard?.id ||
                        item.matched
                      }
                      stopFlip={stopFlip}
                      tiles={tiles}
                    />
                  ))}
                </View>
              </View>
            </ScrollView>
          )}
        </>
      ) : (
        <View style={styles.container}>
          <Text>Loading...</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  cardsContainer: {
    maxWidth: 500,
    marginHorizontal: "auto",
  },
  cards: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 40,
  },
  fontLarge: {
    fontSize: 28,
  },
  marginVertical: {
    marginTop: 30,
    marginBottom: 20,
  },
  moves: {
    fontWeight: "700",
    color: "red",
  },
  center: {
    textAlign: "center",
  },
  wonColor: {
    color: "#54b754",
  },
  newrecord: {
    marginTop: 10,
  },
  newrecordIcon: {
    marginHorizontal: "auto",
    marginBottom: 6,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#FFF",
    textAlign: "center",
    borderRadius: 8,
    backgroundColor: "black",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
