# BBC News reader

A React Native news reader built with Expo. It loads the BBC's RSS feeds, converts the XML to JSON with the [rss2json](https://rss2json.com/) API, and shows the stories as cards that open the full article in the browser.

Demo: [reactnative.creativewiz.uk/?app=bbcnews](https://reactnative.creativewiz.uk/?app=bbcnews)

## Features

- Tabs for News, Business, Tech, Health, Science and Sport
- News and Sport have their own sections (UK, Africa, Football, Tennis and so on)
- Pull to refresh, and a retry button if a feed can't be loaded
- Portrait only: the app shows a message in landscape

## Run it

```bash
npm install
npx expo start
```

Then open it in [Expo Go](https://expo.dev/go), an emulator or the browser.

The app works without an API key, using rss2json's free tier. To use your own key, add it to `.env.local`:

```bash
EXPO_PUBLIC_RSS2JSON_API_KEY=your-key
```

## Scripts

| Command             | What it does                                          |
| ------------------- | ----------------------------------------------------- |
| `npm start`         | Starts the Expo dev server                            |
| `npm test`          | Runs the Jest tests (feed loading and section routes) |
| `npm run lint`      | Lints with Expo's ESLint config                       |
| `npm run typecheck` | Type-checks with TypeScript                           |
| `npm run format`    | Formats with Prettier                                 |

## Project layout

- `app/`: screens, using Expo Router's file-based routing. Each section is a small file that passes its feed URL to `NewsList`.
- `components/`: the news list and card, and the section navigation for News and Sport
- `data/`: the section names for the News and Sport tabs
- `helpers/`: feed loading, the portrait-mode check and route names
- `types/`: the shape of the rss2json response
- `__tests__/`: tests for feed loading and section routes

Built with Expo SDK 58, Expo Router, React 19, React Native and TypeScript.
