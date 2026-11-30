import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

/** True while the window is taller than it is wide */
export const useIsPortrait = () => {
  const { width, height } = useWindowDimensions();
  return width < height;
};

export function LandscapeMessage() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.text}>This app only works in portrait mode.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  text: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
  },
});
