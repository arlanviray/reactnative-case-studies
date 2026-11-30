import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
  type DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { router, useSegments, type Href } from "expo-router";
import dataDrawerItems from "@/data/dataDrawerItems";

export default function CustomDrawerContent(
  props: DrawerContentComponentProps
) {
  const [currentGame] = useSegments() as string[];

  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />
      {dataDrawerItems.map(({ label, url }) => (
        <DrawerItem
          key={url}
          label={label}
          focused={currentGame === url}
          activeBackgroundColor="#E4EFFF"
          onPress={() => router.push(`/${url}` as Href)}
        />
      ))}
    </DrawerContentScrollView>
  );
}
