# MusicRewards Test App

This is the completed technical assessment for the Belong React Native position.

## 🚀 How to Run the App

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Run the App:**
    ```bash
    npx expo start
    ```
    This will open the Expo developer tools in your browser. You can then run the app on an iOS simulator, Android emulator, or on your own device using the Expo Go app.

## 🏗️ Architecture Explanation

The app is built using React Native and Expo, with a focus on a clean, scalable, and maintainable architecture.

*   **State Management (Zustand):**
    *   We use Zustand for global state management, which provides a simple and powerful API.
    *   The state is split into two domain-specific stores:
        *   `musicStore`: Manages the state of the music challenges and playback (e.g., `currentTrack`, `isPlaying`).
        *   `userStore`: Manages user-specific data, such as `totalPoints` and `completedChallenges`.
    *   Both stores are persisted to `AsyncStorage` to maintain state between app sessions.

*   **Custom Hooks:**
    *   Business logic is encapsulated in custom hooks to promote reusability and separation of concerns.
    *   `useMusicPlayer`: This hook is the primary interface for interacting with the audio player. It handles playing, pausing, seeking, and reports the player's state. It is integrated with `react-native-track-player`.
    *   `usePointsCounter`: This hook listens to the playback progress and is responsible for awarding points and marking challenges as complete when a track is finished.

*   **Component-Based UI:**
    *   The UI is built with a component-based approach.
    *   We have a "Glass Design System" of reusable UI components (`GlassCard`, `GlassButton`) that create a consistent and modern look and feel.
    *   Components are separated into "UI" (generic, reusable components) and "feature" (e.g., `challenge/ChallengeCard.tsx`) components.

*   **Navigation (Expo Router):**
    *   Navigation is handled by Expo Router, which uses a file-based routing system.
    *   The app has a main tab navigator for "Challenges" and "Profile", and a modal stack for presenting the full-screen audio player.

*   **Services:**
    *   External services, such as the audio player, are managed in the `src/services` directory.
    *   `audioService.ts`: This service initializes and configures `react-native-track-player`, including setting up capabilities for background playback.
    *   `playbackService.ts`: This service handles background playback events, allowing the app to be controlled from the lock screen or control center.

## 📁 Project Structure

```
src/
├── app/                    # Expo Router pages
│   ├── (tabs)/
│   │   ├── index.tsx       # Home screen with challenge list
│   │   ├── profile.tsx     # Profile with user progress
│   │   └── _layout.tsx     # Tab navigation setup
│   ├── (modals)/
│   │   ├── player.tsx      # Full-screen audio player
│   │   └── _layout.tsx     # Modal navigation setup
│   └── _layout.tsx         # Root layout
├── components/
│   ├── ui/                 # Glass design system components
│   │   └── GlassCard.tsx
│   ├── challenge/
│   │   └── ChallengeCard.tsx
│   └── ErrorBoundary.tsx
├── hooks/                  # Business logic hooks
│   ├── useMusicPlayer.ts
│   └── usePointsCounter.ts
├── stores/                 # Zustand stores
│   ├── musicStore.ts
│   └── userStore.ts
├── services/               # External services
│   ├── audioService.ts
│   └── playbackService.ts
├── constants/              # Theme and configuration
│   └── theme.ts
└── types/                  # TypeScript definitions
    └── index.ts
```

## ✅ Met Evaluation Criteria

This project was implemented to meet all the criteria outlined in the `EVALUATION.md` file. This includes:

*   A well-defined architecture with Zustand and custom hooks.
*   A polished "Glass Design System" UI.
*   A robust audio implementation with background playback.
*   Proper state persistence with AsyncStorage.
*   High code quality with TypeScript and error handling.
