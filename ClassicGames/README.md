# ClassicGames

A React Native app with four classic games, built with Expo. A custom drawer switches between the games, and best scores are saved on the device with AsyncStorage.

Demo: [reactnative.creativewiz.uk/?app=classicgames](https://reactnative.creativewiz.uk/?app=classicgames)

## Games

- **Hangman**: guess the word one letter at a time, with a hint after four misses
- **Mastermind**: crack a four-colour code in ten turns, using black and white feedback pins
- **Memory Game**: match pairs on Easy, Normal or Hard boards, with the best moves saved per level
- **Word Scramble**: unscramble as many words as you can in 60 seconds, with your best score saved

The app is portrait only: it shows a message in landscape.

## Run it

```bash
npm install
npx expo start
```

Then open it in [Expo Go](https://expo.dev/go), an emulator or the browser.

## Scripts

| Command             | What it does                             |
| ------------------- | ---------------------------------------- |
| `npm start`         | Starts the Expo dev server               |
| `npm test`          | Runs the Jest tests (Mastermind scoring) |
| `npm run lint`      | Lints with Expo's ESLint config          |
| `npm run typecheck` | Type-checks with TypeScript              |
| `npm run format`    | Formats with Prettier                    |

## Project layout

- `app/`: one folder per game, using Expo Router's file-based routing, plus the drawer layout
- `components/`: each game's pieces (keyboard, colour picker, cards, modals) and the drawer
- `data/`: words, hints, colours, memory cards and levels
- `helpers/`: Mastermind scoring, shuffling, storage and the portrait-mode check
- `__tests__/`: tests for the Mastermind scoring

Built with Expo SDK 58, Expo Router, React 19, React Native Reanimated, React Native SVG and TypeScript.
