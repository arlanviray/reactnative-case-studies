import SubNavigations from "@/components/SubNavigations";
import SubStackScreen from "@/components/SubStackScreen";

const sections = [
  "Home",
  "Athletics",
  "Boxing",
  "Football",
  "Rugby",
  "Swimming",
  "Tennis",
];

export default function SportLayout() {
  return (
    <>
      <SubNavigations sections={sections} backgroundColor="#FFD230" />
      <SubStackScreen sections={sections} />
    </>
  );
}
