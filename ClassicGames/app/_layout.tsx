import { StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useGlobalSearchParams } from "expo-router";
import { Drawer } from "expo-router/drawer";
import dataDrawerItems from "@/data/dataDrawerItems";
import { LandscapeMessage, useIsPortrait } from "@/helpers/orientation";
import CustomDrawerContent from "@/components/CustomDrawerContent";

export default function RootLayout() {
  const isPortrait = useIsPortrait();
  // the memory game adds its level to the title, e.g. "Memory Game: Hard"
  const { level } = useGlobalSearchParams<{ level?: string }>();
  const levelTitle = level
    ? `: ${level.charAt(0).toUpperCase()}${level.slice(1)}`
    : "";

  if (!isPortrait) return <LandscapeMessage />;

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <GestureHandlerRootView>
        <Drawer
          screenOptions={{
            drawerActiveBackgroundColor: "#E4EFFF",
          }}
          drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
          <Drawer.Screen
            name="index"
            options={{
              headerTitle: "Classic Games",
              headerTitleAlign: "center",
              drawerLabel: "Home",
              headerLeft: () => null,
            }}
          />

          {dataDrawerItems.map(({ label, url }) => (
            <Drawer.Screen
              key={url}
              name={url}
              options={{
                headerTitle: label + levelTitle,
                drawerItemStyle: { display: "none" },
              }}
            />
          ))}
        </Drawer>
      </GestureHandlerRootView>
    </>
  );
}
