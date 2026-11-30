import SubNavigations from "@/components/SubNavigations";
import SubStackScreen from "@/components/SubStackScreen";
import { sportSections as sections } from "@/data/sections";

export default function SportLayout() {
  return (
    <>
      <SubNavigations sections={sections} backgroundColor="#FFD230" />
      <SubStackScreen sections={sections} />
    </>
  );
}
