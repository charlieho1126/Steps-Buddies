# Step Buddies

A friends-only, step-tracking blind box pet collector & playful PvP ("pet-napping") mobile game built to get friends moving together.

**Language:** English-only (V1 MVP)

## Run the app

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npx expo start
```

- **On an iPhone:** install Expo Go from the App Store, sign in to the same Expo account in Expo Go and in the terminal (`npx expo login`), then scan the QR code with the camera. The app asks to count your real steps.
- **In a browser:** press `w`. Real steps don't work there, so use the "+1,000 Steps" button.

To sign in and save progress online, copy `.env.example` to `.env`, fill in both Supabase values, and restart `npx expo start`. Without a `.env` file, the app skips sign-in and keeps the game on that device only.

## Check your changes

```bash
npm test
npm run typecheck
```

## What's where

| Path | What it holds |
| --- | --- |
| `BUILD_PLAN.md` | Stages, and who does what |
| `PRD_MVP.md`, `TECH_SPEC.md` | Game design and technical design |
| `game_config.json` | Every game number. The app reads this file directly. |
| `ART_STYLE_GUIDE.md`, `DESIGN.md` | How the pets look, and how the app looks |
| `CLAUDE.md`, `AGENTS.md` | Rules for AI coding tools |
| `assets/pets/<pet>/<look>.png` | Pet pictures used in the app. Replace a file to change the picture. |
| `assets/app/` | App icon and splash picture |
| `assets/game_art/`, `assets/reference/` | Original art and the style reference |
| `src/app/` | The four tabs |
| `src/game/` | Game rules and saved progress |
| `src/backend/` | Sign-in and online saves, through Supabase |
| `supabase/migrations/` | Every database change, in order |
| `src/steps/` | Where real steps come from |
| `src/ui/`, `src/data/` | Shared visual pieces, pet list and sample content |

New pet pictures should be square PNGs with a transparent background and the feet touching the bottom edge.
