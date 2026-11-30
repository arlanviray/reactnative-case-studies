import { useCallback, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useFocusEffect } from "expo-router";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import ColorVariations, {
  ColorCorrectPos,
  MaxGames,
  MaxPins,
} from "@/data/dataMastermind";
import { randomCode, scoreGuess } from "@/helpers/mastermind";
import ColorPicker from "@/components/mastermind/ColorPicker";
import ModalDisplay from "@/components/mastermind/ModalDisplay";

const colorGray = "#A0A1A0";
const colorLightGray = "#DCDCDC";
const colorLightBlue = "#E4EFFF";

type Row = { guesses: (string | null)[]; feedback: string[] };

const emptyBoard = (): Row[] =>
  Array.from({ length: MaxGames }, () => ({
    guesses: Array(MaxPins).fill(null),
    feedback: [],
  }));

export default function Mastermind() {
  // the computer's secret code
  const [codeMaker, setCodeMaker] = useState<string[]>([]);
  // the player's guesses, one row per turn
  const [codeBreaker, setCodeBreaker] = useState<Row[]>([]);
  const [rowGuessId, setRowGuessId] = useState(0);
  const [colGuessId, setColGuessId] = useState<number | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [statusWon, setStatusWon] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  // show the Check button once every pin in the current row has a colour
  const currentRow = codeBreaker[rowGuessId];
  const canCheck =
    !gameOver && currentRow !== undefined && !currentRow.guesses.includes(null);

  const onPinPress = (colIndex: number) => {
    setShowColorPicker(!(showColorPicker && colGuessId === colIndex));
    setColGuessId(colIndex);
  };

  const onColorPicked = (color: string) => {
    setCodeBreaker((rows) =>
      rows.map((row, rowIndex) =>
        rowIndex === rowGuessId
          ? {
              ...row,
              guesses: row.guesses.map((guess, colIndex) =>
                colIndex === colGuessId ? color : guess
              ),
            }
          : row
      )
    );
    setShowColorPicker(false);
  };

  const onClickCheck = () => {
    const feedback = scoreGuess(codeMaker, currentRow.guesses as string[]);
    setCodeBreaker((rows) =>
      rows.map((row, rowIndex) =>
        rowIndex === rowGuessId ? { ...row, feedback } : row
      )
    );

    const won =
      feedback.length === MaxPins &&
      feedback.every((pin) => pin === ColorCorrectPos);
    // rows are numbered from 0, so the last turn is MaxGames - 1
    if (won || rowGuessId === MaxGames - 1) {
      setStatusWon(won);
      setGameOver(true);
      setModalVisible(true);
    } else {
      setRowGuessId((row) => row + 1);
    }
    setColGuessId(null);
  };

  const newGame = useCallback(() => {
    setCodeMaker(randomCode());
    setCodeBreaker(emptyBoard());
    setRowGuessId(0);
    setColGuessId(null);
    setShowColorPicker(false);
    setGameOver(false);
    setStatusWon(false);
  }, []);

  const onModalClose = () => {
    setModalVisible(false);
    if (gameOver) newGame();
  };

  // start a new game whenever the screen is opened from the drawer
  useFocusEffect(newGame);

  return (
    <View style={styles.container}>
      <View style={styles.gameContainer}>
        <View style={[styles.gameRows, { borderTopWidth: 0 }]}>
          <Text style={styles.gameCounter}></Text>
          <View style={styles.guessesContainer}>
            <View style={styles.guessesWrapper}>
              {codeMaker.map((color, index) =>
                gameOver ? (
                  <View
                    key={index}
                    style={[styles.guessesPin, { backgroundColor: color }]}
                  ></View>
                ) : (
                  <View
                    key={index}
                    style={[
                      styles.guessesPin,
                      {
                        justifyContent: "center",
                        alignItems: "center",
                        shadowColor: "#000000",
                        shadowOffset: {
                          width: 0,
                          height: 3,
                        },
                        shadowOpacity: 0.18,
                        shadowRadius: 4.59,
                        elevation: 5,
                      },
                    ]}
                  >
                    <FontAwesome6 name="question" size={14} color="black" />
                  </View>
                )
              )}
            </View>
          </View>
          <View style={styles.feedbackContainer}>
            <View style={styles.feedbackWrapper}></View>
            <Pressable
              onPress={() => setModalVisible(true)}
              style={[
                button.default,
                button.rules,
                { opacity: !statusWon && modalVisible ? 0 : 1 },
              ]}
            >
              <Text style={button.text}>Rules</Text>
            </Pressable>
          </View>
        </View>

        <View style={{ flexDirection: "column-reverse" }}>
          {codeBreaker.map((item, itemRowIndex) => {
            const rowCounter = itemRowIndex + 1;
            const disabled = gameOver || itemRowIndex !== rowGuessId;
            const activeOpacity = {
              opacity: rowGuessId >= itemRowIndex ? 1 : 0.2,
            };
            const itemRowDone = {
              backgroundColor:
                rowGuessId > itemRowIndex ? colorLightBlue : "none",
            };

            return (
              <View style={[styles.gameRows, itemRowDone]} key={itemRowIndex}>
                <Text style={[styles.gameCounter, activeOpacity]}>
                  {rowCounter < 10 && "0"}
                  {rowCounter}
                </Text>

                <View style={styles.guessesContainer}>
                  <View style={[styles.guessesWrapper, activeOpacity]}>
                    {item.guesses.map((guessColor, guessColIndex) => (
                      <View key={guessColIndex}>
                        <Pressable
                          disabled={disabled}
                          onPress={() => onPinPress(guessColIndex)}
                        >
                          <View
                            style={[
                              styles.guessesPin,
                              guessColor
                                ? { backgroundColor: guessColor }
                                : null,
                            ]}
                          ></View>
                        </Pressable>

                        {showColorPicker &&
                          rowGuessId === itemRowIndex &&
                          colGuessId === guessColIndex && (
                            <ColorPicker
                              colorVariations={ColorVariations}
                              onColorPicked={onColorPicked}
                            />
                          )}
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.feedbackContainer}>
                  <View style={styles.feedbackWrapper}>
                    {Array.from({ length: MaxPins }, (_, index) => (
                      <View
                        key={index}
                        style={[
                          styles.feedbackPin,
                          item.feedback[index] && {
                            backgroundColor: item.feedback[index],
                          },
                        ]}
                      ></View>
                    ))}
                  </View>

                  {canCheck && rowGuessId === itemRowIndex && (
                    <Pressable onPress={onClickCheck} style={button.default}>
                      <Text style={button.text}>Check</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <ModalDisplay
        isVisible={modalVisible}
        gameOver={gameOver}
        statusWon={statusWon}
        closeModal={onModalClose}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    marginTop: 30,
  },

  gameContainer: {
    width: 320,
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: colorGray,
    marginTop: 10,
  },

  gameRows: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: colorLightGray,
  },

  gameCounter: {
    fontSize: 11,
    width: 30,
    paddingLeft: 10,
    alignSelf: "center",
  },

  guessesContainer: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: colorLightGray,
    borderStyle: "solid",
  },
  guessesWrapper: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    gap: 10,
    padding: 10,
  },
  guessesPin: {
    width: 26,
    height: 26,
    backgroundColor: colorLightBlue,
    borderRadius: "50%",
    borderWidth: 2,
  },

  feedbackContainer: {
    justifyContent: "center",
    width: 72,
  },
  feedbackWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    rowGap: 8,
    columnGap: 12,
    paddingHorizontal: 10,
  },
  feedbackPin: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    borderWidth: 0.5,
  },
});

const button = StyleSheet.create({
  default: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "red",
  },
  rules: {
    backgroundColor: "black",
  },
  text: {
    color: "white",
  },
  textSmall: {
    fontSize: 10,
  },
});
