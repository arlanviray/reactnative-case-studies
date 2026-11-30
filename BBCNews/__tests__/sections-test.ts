import { existsSync } from "fs";
import { join } from "path";
import { toSlug } from "@/helpers/slug";
import { newsSections, sportSections } from "@/data/sections";

describe("toSlug", () => {
  it.each([
    ["UK", "uk"],
    ["Latin America", "latin-america"],
    ["US & Canada", "us-and-canada"],
  ])("turns %s into %s", (label, slug) => {
    expect(toSlug(label)).toBe(slug);
  });
});

// a label without a route file would link to "page not found"
describe.each([
  ["news", newsSections],
  ["sport", sportSections],
])("%s sections", (tab, sections) => {
  it("starts with Home", () => {
    expect(sections[0]).toBe("Home");
  });

  it.each(sections.slice(1))("has a route file for %s", (label) => {
    const file = join(
      __dirname,
      "..",
      "app",
      "(tabs)",
      tab,
      `${toSlug(label)}.tsx`
    );
    expect(existsSync(file)).toBe(true);
  });
});
