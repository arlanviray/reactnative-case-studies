import SubNavigations from "@/components/SubNavigations";
import SubStackScreen from "@/components/SubStackScreen";

const sections = [
  "Home",
  "UK",
  "Africa",
  "Asia",
  "Australia",
  "Latin America",
  "Middle East",
  "US & Canada",
];

export default function NewsLayout() {
  return (
    <>
      <SubNavigations sections={sections} backgroundColor="#EB0101" />
      <SubStackScreen sections={sections} />
    </>
  );
}
