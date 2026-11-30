import SubNavigations from "@/components/SubNavigations";
import SubStackScreen from "@/components/SubStackScreen";
import { newsSections as sections } from "@/data/sections";

export default function NewsLayout() {
  return (
    <>
      <SubNavigations sections={sections} backgroundColor="#EB0101" />
      <SubStackScreen sections={sections} />
    </>
  );
}
