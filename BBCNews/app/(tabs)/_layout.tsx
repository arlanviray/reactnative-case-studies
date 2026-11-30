import { Tabs } from "expo-router";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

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
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="newspaper" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="business"
        options={{
          title: "Business",
          headerShown: true,
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="business" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="technology"
        options={{
          title: "Tech",
          headerShown: true,
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="biotech" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="health"
        options={{
          title: "Health",
          headerShown: true,
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="health-and-safety" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="science"
        options={{
          title: "Science",
          headerShown: true,
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="science" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="sport"
        options={{
          href: "/sport", // the tab always opens the section home
          title: "Sport",
          headerTitle: "BBC Sport",
          headerShown: true,
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="sports-football" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
