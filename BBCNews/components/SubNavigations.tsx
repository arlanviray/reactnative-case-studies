import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router, useNavigation, useSegments, type Href } from "expo-router";
import { toSlug } from "@/helpers/slug";

type Props = {
  /** Section labels; the first one is the section's home page */
  sections: string[];
  backgroundColor: string;
};

export default function SubNavigations({ sections, backgroundColor }: Props) {
  const navigation = useNavigation();
  // e.g. ["(tabs)", "news", "africa"]; there is no child on the home page
  const [, parent = "", child] = useSegments() as string[];
  const active = sections.find((label) => toSlug(label) === child);

  const title = `BBC ${parent.charAt(0).toUpperCase()}${parent.slice(1)}`;
  useEffect(() => {
    navigation.setOptions({
      headerTitle: active ? `${title} - ${active}` : title,
    });
  }, [navigation, title, active]);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {sections.map((label, index) => {
        const isHome = index === 0;
        const href = (
          isHome ? `/${parent}` : `/${parent}/${toSlug(label)}`
        ) as Href;
        const isActive = isHome ? child === undefined : label === active;

        return (
          <Pressable
            key={label}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => router.push(href)}
            style={[styles.button, isActive && styles.activeButton]}
          >
            <Text style={[styles.text, isActive && styles.activeText]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "white",
  },
  button: {
    backgroundColor: "white",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  activeButton: {
    backgroundColor: "black",
  },
  text: {
    fontSize: 11,
  },
  activeText: {
    color: "white",
  },
});
