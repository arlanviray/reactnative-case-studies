import { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, TextInput, Pressable } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { useFocusEffect } from "expo-router";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { setItem, getItem } from "@/helpers/storage";
import { randomItem, shuffle } from "@/helpers/random";
import DATA, { AsyncStorageKey } from "@/data/dataWordScramble";

const colorRed = "#FF0100";
const colorBlue = "#155CA3";
const colorLightBlue = "#E4EFFF";
const colorGreen = "#3FA128";

const timeLimit = 60;

/** Shuffles the letters, making sure the result isn't the word itself */
const scrambleWordLetters = (word: string) => {
  if (new Set(word).size < 2) return word;
  let scrambled = word;
  while (scrambled === word) scrambled = shuffle([...word]).join("");
  return scrambled;
};

export default function WordScramble() {
  const isFocused = useIsFocused();

  const [scrambleWord, setScrambleWord] = useState("");
  const [dataValue, setDataValue] = useState(DATA[0]);
  const [inputValue, setInputValue] = useState("");
  const [countdownTimer, setCountdownTimer] = useState(timeLimit);
  const [showHint, setShowHint] = useState(false);
  const [scores, setScores] = useState(0);
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [hasBestScores, setHasBestScores] = useState(false);
  const [bestScoresValue, setBestScoresValue] = useState(0);

  const nextWord = useCallback(() => {
    const data = randomItem(DATA);
    setScrambleWord(scrambleWordLetters(data.word));
    setDataValue(data);
    setShowHint(false);
  }, []);

  const newGame = useCallback(() => {
    nextWord();
    setInputValue("");
    setCountdownTimer(timeLimit);
    setMessage("");
    setScores(0);
    setGameOver(false);
    setHasBestScores(false);
  }, [nextWord]);

  const onReshuffle = () => {
    setScrambleWord(scrambleWordLetters(dataValue.word));
  };

  const onCheckAnswer = () => {
    const answer = inputValue.toLowerCase().trim();
    if (answer === "") {
      setMessage("Field cannot be empty.");
    } else if (answer === dataValue.word) {
      nextWord();
      setScores((prev) => prev + 1);
      setMessage("Correct!");
    } else {
      setMessage("Incorrect!");
    }
    setInputValue("");
  };

  // start a new game whenever the screen is opened from the drawer
  useFocusEffect(newGame);

  // load the best score
  useEffect(() => {
    getItem<number>(AsyncStorageKey).then((best) =>
      setBestScoresValue(best ?? 0)
    );
  }, []);

  // count down while the game is on screen
  useEffect(() => {
    if (!isFocused || gameOver) return;
    const interval = setInterval(() => {
      setCountdownTimer((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isFocused, gameOver]);

  useEffect(() => {
    if (countdownTimer === 0) setGameOver(true);
  }, [countdownTimer]);

  // when time runs out, save the score if it beats the best
  useEffect(() => {
    if (!gameOver) return;

    const saveBestScore = async () => {
      const best = (await getItem<number>(AsyncStorageKey)) ?? 0;
      if (scores > best) {
        await setItem(AsyncStorageKey, scores);
        setBestScoresValue(scores);
        setHasBestScores(true);
      }
    };
    saveBestScore();
  }, [gameOver, scores]);

  // hide the message after 2 seconds
  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(""), 2000);
    return () => clearTimeout(timeout);
  }, [message]);

  return (
    <View style={styles.container}>
      <View style={styles.circlesContainer}>
        <View style={styles.circle}>
          <Text style={styles.circleTextSmall}>SCORES</Text>
          <Text style={styles.circleText}>{scores}</Text>
        </View>
        <View
          style={[
            styles.circle,
            {
              borderColor:
                countdownTimer > 10
                  ? "rgba(63, 161, 40, 1)"
                  : "rgba(255, 0, 0, 0.2)",
              backgroundColor:
                countdownTimer > 10
                  ? "rgba(63, 161, 40, 0.2)"
                  : "rgba(255, 0, 0, 0.2)",
            },
          ]}
        >
          <Text style={[styles.circleTextSmall, { fontWeight: "700" }]}>
            TIMER
          </Text>
          <Text style={styles.circleText}>
            {countdownTimer < 10 ? `0${countdownTimer}` : countdownTimer}
          </Text>
        </View>
        <View style={styles.circle}>
          <Text style={styles.circleTextSmall}>YOUR BEST</Text>
          <Text style={styles.circleText}>{bestScoresValue}</Text>
        </View>
      </View>

      <View style={styles.boxContainer}>
        <Text
          style={[
            styles.fontLarge,
            styles.center,
            { fontSize: scrambleWord.length > 9 ? 22 : 34 },
          ]}
        >
          {scrambleWord}
        </Text>

        {gameOver ? (
          <View style={styles.gameOver}>
            <Text style={[styles.center, styles.gameOverHeader]}>
              Game Over!!!
            </Text>
            <Text style={[styles.center, styles.gameOverText]}>
              The correct word is{" "}
              <Text style={styles.gameOverTextChild}>
                {dataValue.word.toUpperCase()}
              </Text>
            </Text>
            <Pressable onPress={newGame} style={styles.button}>
              <Text
                style={[styles.center, styles.buttonText, styles.buttonSmall]}
              >
                Play again?
              </Text>
            </Pressable>
            {hasBestScores && (
              <View style={{ marginTop: 30 }}>
                <FontAwesome5
                  name="award"
                  size={50}
                  color="black"
                  style={{ marginHorizontal: "auto" }}
                />
                <Text style={[styles.center, styles.gameOverBestScores]}>
                  You have new best scores.
                </Text>
              </View>
            )}
          </View>
        ) : (
          <>
            <View style={styles.hint}>
              {showHint ? (
                <Text style={[styles.center, styles.hintText]}>
                  {dataValue.hint}
                </Text>
              ) : (
                <Pressable
                  onPress={() => setShowHint(true)}
                  style={styles.button}
                >
                  <Text
                    style={[
                      styles.center,
                      styles.buttonText,
                      styles.buttonSmall,
                    ]}
                  >
                    Take a hint?
                  </Text>
                </Pressable>
              )}
            </View>

            <TextInput
              value={inputValue}
              onChangeText={setInputValue}
              onSubmitEditing={onCheckAnswer}
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect={false}
              clearTextOnFocus={true}
              enterKeyHint="done"
              inputMode="text"
              style={[styles.fontLarge, styles.center, styles.input]}
            />

            <View style={styles.buttonContainer}>
              <Pressable onPress={onReshuffle} style={styles.button}>
                <Text style={[styles.center, styles.buttonText]}>
                  Reshuffle
                </Text>
              </Pressable>

              <Pressable onPress={onCheckAnswer} style={styles.button}>
                <Text style={[styles.center, styles.buttonText]}>
                  Check Answer
                </Text>
              </Pressable>
            </View>

            <Text style={[styles.center, styles.message]}>{message}</Text>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    marginTop: 30,
  },
  circlesContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 30,
  },
  circle: {
    justifyContent: "center",
    alignItems: "center",
    width: 108,
    height: 108,
    backgroundColor: colorLightBlue,
    borderColor: colorBlue,
    borderWidth: 5,
    borderRadius: "50%",
  },
  circleTextSmall: {
    fontSize: 10,
    marginTop: 4,
  },
  circleText: {
    fontSize: 30,
  },

  boxContainer: {
    width: 350,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },
  fontLarge: {
    fontSize: 20,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 4,
  },
  center: {
    textAlign: "center",
  },
  hint: {
    marginTop: 14,
    marginBottom: 20,
  },
  hintText: {
    color: colorGreen,
  },
  input: {
    width: "100%",
    backgroundColor: colorLightBlue,
    borderWidth: 2,
    borderRadius: 8,
    padding: 10,
    marginVertical: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFF",
    borderRadius: 8,
    backgroundColor: colorBlue,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  buttonSmall: {
    fontSize: 12,
    backgroundColor: colorGreen,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  message: {
    color: colorRed,
    height: 40,
    paddingTop: 20,
  },

  gameOver: {
    marginTop: 20,
  },
  gameOverHeader: {
    fontSize: 24,
    fontWeight: "700",
    color: colorGreen,
  },
  gameOverText: {
    marginVertical: 10,
  },
  gameOverTextChild: {
    fontWeight: "500",
    color: colorGreen,
  },
  gameOverBestScores: {
    fontSize: 20,
    fontWeight: "500",
    marginTop: 6,
  },
});
