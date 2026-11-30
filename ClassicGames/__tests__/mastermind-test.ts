import { randomCode, scoreGuess } from "@/helpers/mastermind";
import ColorVariations, { MaxPins } from "@/data/dataMastermind";

const pins = (black: number, white: number) => [
  ...Array(black).fill("black"),
  ...Array(white).fill("white"),
];

describe("scoreGuess", () => {
  it("gives four black pins for the right code", () => {
    const code = ["red", "blue", "green", "pink"];
    expect(scoreGuess(code, [...code])).toEqual(pins(4, 0));
  });

  it("gives white pins for right colours in the wrong place", () => {
    expect(
      scoreGuess(
        ["red", "blue", "green", "pink"],
        ["blue", "red", "pink", "green"]
      )
    ).toEqual(pins(0, 4));
  });

  it("gives no pins when no colours match", () => {
    expect(
      scoreGuess(
        ["red", "red", "blue", "blue"],
        ["green", "pink", "yellow", "purple"]
      )
    ).toEqual([]);
  });

  it("counts a repeated colour in the guess only as often as it's in the code", () => {
    // one red in the code, two in the guess: one white pin, not two
    expect(
      scoreGuess(
        ["red", "blue", "green", "pink"],
        ["yellow", "red", "red", "purple"]
      )
    ).toEqual(pins(0, 1));
  });

  it("counts a repeated colour in the code only as often as it's in the guess", () => {
    // two reds in the code, one red in the wrong place in the guess
    expect(
      scoreGuess(
        ["red", "red", "green", "pink"],
        ["blue", "yellow", "red", "purple"]
      )
    ).toEqual(pins(0, 1));
  });

  it("doesn't count a colour as white once it has scored black", () => {
    expect(
      scoreGuess(
        ["red", "blue", "green", "pink"],
        ["red", "red", "yellow", "purple"]
      )
    ).toEqual(pins(1, 0));
  });
});

describe("randomCode", () => {
  it("picks MaxPins colours from the palette", () => {
    const code = randomCode();
    expect(code).toHaveLength(MaxPins);
    code.forEach((color) => expect(ColorVariations).toContain(color));
  });
});
