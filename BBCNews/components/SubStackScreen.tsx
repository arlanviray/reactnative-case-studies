import { Stack } from "expo-router";
import { toSlug } from "@/helpers/slug";

type Props = {
  /** Section labels; the first one is the section's home page */
  sections: string[];
};

export default function SubStackScreen({ sections }: Props) {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {sections.map((label, index) => (
        <Stack.Screen
          key={label}
          name={index === 0 ? "index" : toSlug(label)}
        />
      ))}
    </Stack>
  );
}
