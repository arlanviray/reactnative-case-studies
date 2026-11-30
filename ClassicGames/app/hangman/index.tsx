import { useCallback, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useFocusEffect } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import DATA from "@/data/dataHangman";
import { randomItem } from "@/helpers/random";
import ProgressParts from "@/components/hangman/ProgressParts";
import Keyboard from "@/components/hangman/Keyboard";
import ModalHint from "@/components/hangman/ModalHint";

const maxFails = 6;

export default function Hangman() {
  const [word, setWord] = useState("");
  const [hint, setHint] = useState("");
  const [corrects, setCorrects] = useState<string[]>([]);
  const [fails, setFails] = useState<string[]>([]);
  const [modalHintVisible, setModalHintVisible] = useState(false);

  const won = word !== "" && [...word].every((l) => corrects.includes(l));
  const lost = fails.length >= maxFails;
  const status = won ? "won" : lost ? "lose" : "";

  const onClickGuess = (letter: string) => {
    if (status) return;

    if (word.includes(letter)) {
      setCorrects((prev) => [...prev, letter]);
    } else {
      setFails((prev) => [...prev, letter]);
    }
  };

  const newGame = useCallback(() => {
    const { word, hint } = randomItem(DATA);
    setWord(word.toUpperCase());
    setHint(hint);
    setCorrects([]);
    setFails([]);
  }, []);

  // start a new game whenever the screen is opened from the drawer
  useFocusEffect(newGame);

  return (
    <View style={styles.container}>
      <ProgressParts fails={fails} />

      <View style={styles.wordContainer}>
        {word.split("").map((letter, index) => {
          const failed = lost ? (
            <Text style={styles.failedLetters}>{letter}</Text>
          ) : (
            "_"
          );

          return (
            <Text key={index} style={styles.wordLetters}>
              {corrects.includes(letter) ? letter : failed}
            </Text>
          );
        })}
      </View>

      {status ? (
        <View>
          <View style={styles.gameEnd}>
            {status === "won" ? (
              <>
                <Text style={[styles.gameEndText, { color: "#54b754" }]}>
                  You won!
                </Text>
                <Entypo
                  name="emoji-happy"
                  size={40}
                  color="#54b754"
                  style={styles.gameEndIcon}
                />
              </>
            ) : (
              <>
                <Text style={[styles.gameEndText, { color: "#2a3b90" }]}>
                  You failed!
                </Text>
                <Entypo
                  name="emoji-sad"
                  size={40}
                  color="#2a3b90"
                  style={styles.gameEndIcon}
                />
              </>
            )}
          </View>
          <Pressable onPress={newGame} style={styles.button}>
            <Text style={styles.buttonText}>Play again?</Text>
          </Pressable>
        </View>
      ) : (
        <>
          {fails.length > 3 && (
            <Pressable
              onPress={() => setModalHintVisible(true)}
              style={styles.button}
            >
              <Text
                style={[
                  styles.buttonText,
                  { backgroundColor: "#A9A9A9", marginBottom: 20 },
                ]}
              >
                Take a hint?
              </Text>
            </Pressable>
          )}

          <Keyboard corrects={corrects} fails={fails} onClick={onClickGuess} />

          <ModalHint
            isVisible={modalHintVisible}
            closeModal={() => setModalHintVisible(false)}
          >
            {hint}
          </ModalHint>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    maxWidth: 500,
    marginHorizontal: "auto",
  },

  wordContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 50,
  },
  wordLetters: {
    fontSize: 26,
    fontWeight: "700",
  },
  failedLetters: {
    color: "#E0E0E0",
  },
  gameEnd: {
    marginHorizontal: 20,
  },
  gameEndText: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  gameEndIcon: {
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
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
