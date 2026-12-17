# Notely

A simple, calm space to write down the things that matter. Notely is a notes app built with Expo and React Native. Your notes are saved on your device, so there is no account and no sign-up.

## Features

- **Welcome and name setup:** a one-time introduction that asks what to call you
- **Home dashboard:** a greeting, your total note count and your latest notes in a two-column layout
- **Create and edit notes:** a quick modal screen for writing or changing a note
- **All Notes:** browse every note and search by title or text
- **Books:** a notebook view that groups your notes in one place
- **Deleted Notes bin:** restore a note, delete it forever, or empty the bin
- **About screen:** app version and developer info
- **Offline storage:** notes, deleted notes and your name are saved with AsyncStorage

## Tech stack

- [Expo](https://expo.dev) and React Native
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation
- TypeScript
- `@react-native-async-storage/async-storage` for local data

## Getting started

Make sure you have [Node.js](https://nodejs.org) installed, then run:

```bash
git clone https://github.com/dhananjayshrama/notely.git
cd notely
npm install
npx expo start
```

Scan the QR code with the Expo Go app on your phone, or press `a` for an Android emulator or `i` for an iOS simulator.

If something looks wrong after changing files, clear the cache with:

```bash
npx expo start -c
```

## Project structure

```
notely/
├── app/                 # Screens (Expo Router)
│   ├── index.tsx        # Home
│   ├── welcome.tsx      # Intro screen
│   ├── setup-name.tsx   # One-time name setup
│   ├── all-notes.tsx    # All notes with search
│   ├── books.tsx        # Notebook view
│   ├── bin.tsx          # Deleted notes
│   ├── about.tsx        # About
│   └── note/[id].tsx    # Add / edit note
└── src/
    ├── components/      # NoteCard, GlassTabBar
    ├── notes-context.tsx    # Notes state and storage
    ├── profile-context.tsx  # User name state and storage
    └── types.ts         # Note type
```

## How your data is stored

Everything stays on your device. Notes, the Bin and your name are saved locally with AsyncStorage, and nothing is sent to a server.

## Author

Developed by Dhananjay Sharma.