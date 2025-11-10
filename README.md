# Music Rewards Test App

This is a React Native application that rewards users for listening to music.

## Setup

1.  Navigate to the `react-native/test-app` directory:
    ```bash
    cd react-native/test-app
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```

## Running the app

### For iOS

```bash
npm run ios
```

### For Android

```bash
npm run android
```

### For Web

```bash
npm run web
```

## Architecture

### Core Technologies

The application is built with React Native and Expo, providing a solid foundation for cross-platform development.

-   **Expo Router:** The app uses Expo Router for file-based routing, which simplifies navigation and deep linking.
-   **TypeScript:** The entire codebase is written in TypeScript, ensuring type safety and improving code quality.

### State Management

State management is handled by **Zustand**, a small, fast, and scalable state-management solution.

-   **`userStore`:** Manages user-specific data, such as total points and completed challenges. It persists the user's progress using `AsyncStorage`.
-   **`musicStore`:** Manages the state of the music player, including the current track, playback status, and challenges.

### Audio Playback

Audio playback is powered by **React Native Track Player**, a fully-fledged audio module for React Native.

-   It handles audio playback, background audio, and notifications.
-   The `useMusicPlayer` hook abstracts the complexity of the track player, providing a simple API for playing, pausing, and resuming tracks.

### UI and Design

The UI is built with custom components that have a glassmorphism effect, creating a modern and visually appealing interface.

-   **`expo-blur` and `expo-linear-gradient`:** These libraries are used to create the glassmorphism effect.
-   **`GlassCard`:** A reusable component that serves as the base for most UI elements.

### Limitations and Challenges

-   **Mock Data:** The leaderboard is currently based on mock data. In a real-world application, this would be replaced with data from a backend service.
-   **Audio Handling:** The app has not been extensively tested for background playback and audio interruptions (e.g., incoming calls).
-   **Performance:** The app has not been tested for performance on a wide range of devices.
-   **Testing:** The app does not have any unit or integration tests.
-   **Error Handling:** While there are some basic error handling mechanisms in place, the app could benefit from a more robust error handling strategy.