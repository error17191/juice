# Juice

Expo React Native playground focused on **game feel** experiments (cards, motion, Skia). The app is **landscape** and uses the **New Architecture** with **Reanimated**, **Gesture Handler**, and **@shopify/react-native-skia**.

- What each screen is for: [`EXPERIMENTS.md`](./EXPERIMENTS.md)

## Prerequisites

- **Node.js** (LTS, e.g. 20.x) and **npm**
- An **Expo account** (free) if you will build installable apps for a real device—see below
- **Android**: [Android Studio](https://developer.android.com/studio) (SDK + emulator) if you use an emulator; for a **physical phone**, you only need USB debugging or a way to install an APK
- **iOS**: Xcode on a Mac for simulator; for a **physical iPhone**, an Apple Developer account is required for device installs (EAS can produce a build you install via internal distribution)

## Clone and install

```bash
git clone <repository-url> juice
cd juice
npm install
```

## Why you need a development build (not Expo Go)

This project depends on **native modules** (Reanimated worklets, Skia, dev client) that do not match **Expo Go** on the store. To run on a **real phone**, install a **development build** once, then connect it to your machine’s Metro bundler.

## Run on your phone (recommended path)

### 1. Log in to EAS

```bash
npx eas-cli login
```

(Or install globally: `npm install -g eas-cli` and run `eas login`.)

### 2. Build a development client

From the project root:

```bash
npx eas-cli build --profile development --platform android
```

For iOS (Mac + Apple account / certificates as EAS prompts):

```bash
npx eas-cli build --profile development --platform ios
```

Wait for the build to finish, then **download and install** the artifact on your device (APK for Android; iOS install flow depends on your EAS / device setup).

### 3. Start Metro with the dev client

On the same machine (same Wi‑Fi as the phone, or use tunnel—see below):

```bash
npx expo start --dev-client
```

### 4. Open the app on the phone

- Launch the **Juice** dev client you installed (not Expo Go).
- Scan the QR code from the terminal, or enter the URL shown if your workflow uses that.

If the phone cannot reach your computer on the local network, start with a tunnel:

```bash
npx expo start --dev-client --tunnel
```

(Tunnel can be slower but works across restrictive networks.)

## Run without a physical device

- **Android emulator**: after you have a **development build** installed on that emulator (same EAS `development` profile targeting emulator / device), use `npx expo start --dev-client` and open the app in the emulator.
- **iOS Simulator**: same idea—install a dev build built for simulator, then `--dev-client`.

Plain `npm run start` works for starting Metro, but you still need the **dev client app** installed to load this project reliably.

## Useful scripts

| Command | Purpose |
|--------|---------|
| `npm run start` | `expo start` (use `--dev-client` as above for this repo) |
| `npm run android` | Start and try to open Android |
| `npm run ios` | Start and try to open iOS simulator |

## Troubleshooting

- **`CI` in the environment**: Some CI setups set `CI=true`, which changes Expo CLI behavior. For local dev, run with a clean env if commands act oddly, e.g. `env -u CI npx expo start --dev-client`.
- **Native version mismatches**: If you change native dependencies, rebuild the development client with EAS.
- **EAS project**: `app.json` includes an `extra.eas.projectId` for this Expo project; clones used with another Expo account may need to run `eas init` / link as prompted by EAS.
