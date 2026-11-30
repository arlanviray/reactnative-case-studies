import type { ImageSourcePropType } from "react-native";

export const AsyncStorageKey = "MemoryGame_BestRecordedMoves";

export const GameLevels = [
  { level: "Easy", tiles: 10 },
  { level: "Normal", tiles: 14 },
  { level: "Hard", tiles: 20 },
];

export type MemoryItem = { name: string; image: ImageSourcePropType };

/** A card on the board: each item is dealt twice */
export type MemoryCard = MemoryItem & { id: number; matched: boolean };

/** Best moves per level, as saved in AsyncStorage */
export type BestMoves = { level: string; moves: number }[];

const DATA: MemoryItem[] = [
  {
    name: "avocado",
    image: require("@/assets/images/memory-items/avocado.png"),
  },
  {
    name: "baby-bottle",
    image: require("@/assets/images/memory-items/baby-bottle.png"),
  },
  {
    name: "bacon",
    image: require("@/assets/images/memory-items/bacon.png"),
  },
  {
    name: "baguette-bread",
    image: require("@/assets/images/memory-items/baguette-bread.png"),
  },
  {
    name: "banana",
    image: require("@/assets/images/memory-items/banana.png"),
  },
  {
    name: "beer-mug",
    image: require("@/assets/images/memory-items/beer-mug.png"),
  },
  {
    name: "bento-box",
    image: require("@/assets/images/memory-items/bento-box.png"),
  },
  {
    name: "birthday-cake",
    image: require("@/assets/images/memory-items/birthday-cake.png"),
  },
  {
    name: "bottle-with-popping-cork",
    image: require("@/assets/images/memory-items/bottle-with-popping-cork.png"),
  },
  {
    name: "bowl-with-spoon",
    image: require("@/assets/images/memory-items/bowl-with-spoon.png"),
  },
  {
    name: "bread",
    image: require("@/assets/images/memory-items/bread.png"),
  },
  {
    name: "broccoli",
    image: require("@/assets/images/memory-items/broccoli.png"),
  },
  {
    name: "burrito",
    image: require("@/assets/images/memory-items/burrito.png"),
  },
  {
    name: "candy",
    image: require("@/assets/images/memory-items/candy.png"),
  },
  {
    name: "canned-food",
    image: require("@/assets/images/memory-items/canned-food.png"),
  },
  {
    name: "carrot",
    image: require("@/assets/images/memory-items/carrot.png"),
  },
  {
    name: "cheese-wedge",
    image: require("@/assets/images/memory-items/cheese-wedge.png"),
  },
  {
    name: "cherries",
    image: require("@/assets/images/memory-items/cherries.png"),
  },
  {
    name: "chestnut",
    image: require("@/assets/images/memory-items/chestnut.png"),
  },
  {
    name: "chocolate-bar",
    image: require("@/assets/images/memory-items/chocolate-bar.png"),
  },
  {
    name: "chopsticks",
    image: require("@/assets/images/memory-items/chopsticks.png"),
  },
  {
    name: "clinking-beer-mugs",
    image: require("@/assets/images/memory-items/clinking-beer-mugs.png"),
  },
  {
    name: "clinking-glasses",
    image: require("@/assets/images/memory-items/clinking-glasses.png"),
  },
  {
    name: "cocktail-glass",
    image: require("@/assets/images/memory-items/cocktail-glass.png"),
  },
  {
    name: "coconut",
    image: require("@/assets/images/memory-items/coconut.png"),
  },
  {
    name: "cooked-rice",
    image: require("@/assets/images/memory-items/cooked-rice.png"),
  },
  {
    name: "cookie",
    image: require("@/assets/images/memory-items/cookie.png"),
  },
  {
    name: "cooking",
    image: require("@/assets/images/memory-items/cooking.png"),
  },
  {
    name: "croissant",
    image: require("@/assets/images/memory-items/croissant.png"),
  },
  {
    name: "cucumber",
    image: require("@/assets/images/memory-items/cucumber.png"),
  },
  {
    name: "cup-with-straw",
    image: require("@/assets/images/memory-items/cup-with-straw.png"),
  },
  {
    name: "curry-rice",
    image: require("@/assets/images/memory-items/curry-rice.png"),
  },
  {
    name: "custard",
    image: require("@/assets/images/memory-items/custard.png"),
  },
  {
    name: "cut-of-meat",
    image: require("@/assets/images/memory-items/cut-of-meat.png"),
  },
  {
    name: "dango",
    image: require("@/assets/images/memory-items/dango.png"),
  },
  {
    name: "doughnut",
    image: require("@/assets/images/memory-items/doughnut.png"),
  },
  {
    name: "dumpling",
    image: require("@/assets/images/memory-items/dumpling.png"),
  },
  {
    name: "ear-of-corn",
    image: require("@/assets/images/memory-items/ear-of-corn.png"),
  },
  {
    name: "egg",
    image: require("@/assets/images/memory-items/egg.png"),
  },
  {
    name: "eggplant",
    image: require("@/assets/images/memory-items/eggplant.png"),
  },
  {
    name: "fish-cake-with-swirl",
    image: require("@/assets/images/memory-items/fish-cake-with-swirl.png"),
  },
  {
    name: "fork-and-knife-with-plate",
    image: require("@/assets/images/memory-items/fork-and-knife-with-plate.png"),
  },
  {
    name: "fork-and-knife",
    image: require("@/assets/images/memory-items/fork-and-knife.png"),
  },
  {
    name: "fortune-cookie",
    image: require("@/assets/images/memory-items/fortune-cookie.png"),
  },
  {
    name: "french-fries",
    image: require("@/assets/images/memory-items/french-fries.png"),
  },
  {
    name: "fried-shrimp",
    image: require("@/assets/images/memory-items/fried-shrimp.png"),
  },
  {
    name: "glass-of-milk",
    image: require("@/assets/images/memory-items/glass-of-milk.png"),
  },
  {
    name: "grapes",
    image: require("@/assets/images/memory-items/grapes.png"),
  },
  {
    name: "green-apple",
    image: require("@/assets/images/memory-items/green-apple.png"),
  },
  {
    name: "green-salad",
    image: require("@/assets/images/memory-items/green-salad.png"),
  },
];

export default DATA;
