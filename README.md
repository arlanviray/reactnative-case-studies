# reactnative-case-studies

[![CI](https://github.com/arlanviray/reactnative-case-studies/actions/workflows/ci.yml/badge.svg)](https://github.com/arlanviray/reactnative-case-studies/actions/workflows/ci.yml)

React Native apps built with Expo. Each folder is a separate app with its own `package.json`.

| App                          | What it is                                                            | Demo                                                         |
| ---------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------ |
| [ClassicGames](ClassicGames) | Hangman, Mastermind, Memory and Word Scramble, with saved best scores | [Demo](https://reactnative.creativewiz.uk/?app=classicgames) |
| [BBCNews](BBCNews)           | A BBC News reader that loads the BBC's RSS feeds                      | [Demo](https://reactnative.creativewiz.uk/?app=bbcnews)      |
| [PokemonCard](PokemonCard)   | A list of Pokémon from local data; tap one to see its details         |                                                              |
| [StickerSmash](StickerSmash) | Expo's StickerSmash tutorial: pick a photo and add emoji stickers     |                                                              |

To run an app:

```bash
cd ClassicGames
npm install
npx expo start
```

CI runs lint, type-checking, formatting, tests and a web build for ClassicGames and BBCNews on every push and pull request.
