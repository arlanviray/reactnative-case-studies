import type { ColorValue } from "react-native";
import { Tabs } from "expo-router";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type IconName = keyof typeof MaterialIcons.glyphMap;

const tabIcon = (name: IconName) =>
  function TabIcon({ color }: { color: ColorValue }) {
    return <MaterialIcons name={name} size={24} color={color as string} />;
  };

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FFF",
        tabBarInactiveTintColor: "#FF6347",
        headerStyle: {
          backgroundColor: "#B80200",
        },
        headerShadowVisible: false,
        headerTintColor: "#FFF",
        tabBarStyle: {
          backgroundColor: "#B80200",
        },
      }}
    >
      {/* "/" only redirects to /news, so it has no tab */}
      <Tabs.Screen name="index" options={{ href: null }} />

      <Tabs.Screen
        name="news"
        options={{
          href: "/news", // the tab always opens the section home
          title: "News",
          headerTitle: "BBC News",
          headerShown: true,
          tabBarIcon: tabIcon("newspaper"),
        }}
      />
      <Tabs.Screen
        name="business"
        options={{
          title: "Business",
          headerShown: true,
          tabBarIcon: tabIcon("business"),
        }}
      />
      <Tabs.Screen
        name="technology"
        options={{
          title: "Tech",
          headerShown: true,
          tabBarIcon: tabIcon("biotech"),
        }}
      />
      <Tabs.Screen
        name="health"
        options={{
          title: "Health",
          headerShown: true,
          tabBarIcon: tabIcon("health-and-safety"),
        }}
      />
      <Tabs.Screen
        name="science"
        options={{
          title: "Science",
          headerShown: true,
          tabBarIcon: tabIcon("science"),
        }}
      />
      <Tabs.Screen
        name="sport"
        options={{
          href: "/sport", // the tab always opens the section home
          title: "Sport",
          headerTitle: "BBC Sport",
          headerShown: true,
          tabBarIcon: tabIcon("sports-football"),
        }}
      />
    </Tabs>
  );
}
