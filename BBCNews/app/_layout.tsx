import { StatusBar } from "react-native";
import { Stack } from "expo-router";
import { LandscapeMessage, useIsPortrait } from "@/helpers/orientation";

export default function RootLayout() {
  const isPortrait = useIsPortrait();

  if (!isPortrait) return <LandscapeMessage />;

  return (
    <>
      <StatusBar barStyle="light-content" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </>
  );
}
