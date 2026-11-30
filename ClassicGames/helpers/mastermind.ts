import ColorVariations, {
  ColorCorrectPos,
  ColorWrongPos,
  MaxPins,
} from "@/data/dataMastermind";
import { randomItem } from "./random";

/** A secret code of MaxPins colours; a colour can appear more than once */
export const randomCode = () =>
  Array.from({ length: MaxPins }, () => randomItem(ColorVariations));

/**
 * Feedback pins for a guess: a black pin for each right colour in the right
 * place, then a white pin for each right colour in the wrong place. Each pin
 * in the code is only counted once.
 */
export const scoreGuess = (code: string[], guess: string[]) => {
  const codeLeft: string[] = [];
  const guessLeft: string[] = [];
  let black = 0;

  code.forEach((color, index) => {
    if (color === guess[index]) {
      black++;
    } else {
      codeLeft.push(color);
      guessLeft.push(guess[index]);
    }
  });

  let white = 0;
  guessLeft.forEach((color) => {
    const index = codeLeft.indexOf(color);
    if (index !== -1) {
      white++;
      codeLeft.splice(index, 1);
    }
  });

  return [
    ...Array<string>(black).fill(ColorCorrectPos),
    ...Array<string>(white).fill(ColorWrongPos),
  ];
};
